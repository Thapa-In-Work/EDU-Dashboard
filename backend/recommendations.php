<?php
require_once __DIR__ . '/config.php';

define('GEMINI_REC_MODEL', 'gemini-3.6-flash');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['error' => 'Method not allowed']);
  exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$user = is_array($input['user'] ?? null) ? $input['user'] : [];
$stats = is_array($input['stats'] ?? null) ? $input['stats'] : null;

if (!$stats) {
  http_response_code(400);
  echo json_encode(['error' => 'stats are required']);
  exit;
}

$ttlHours = max(1, min(168, (int)($input['ttlHours'] ?? 24)));

$key = geminiApiKey();
if ($key === '') {
  http_response_code(500);
  echo json_encode(['error' => 'Gemini API key is not configured. Create backend/.env with GEMINI_API_KEY=your-key.']);
  exit;
}

try {
  ensureAITables($pdo);
  $userId = demoUserId($pdo, $user);
} catch (Throwable $e) {
  http_response_code(500);
  echo json_encode(['error' => 'Failed to initialise recommendations for this user']);
  exit;
}

$stmt = $pdo->prepare("SELECT payload, created_at FROM recommendation_cache WHERE user_id = ?");
$stmt->execute([$userId]);
if ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
  $ageHours = (strtotime('now') - strtotime($row['created_at'])) / 3600;
  if ($ageHours < $ttlHours) {
    echo json_encode([
      'cached' => true,
      'cachedAt' => $row['created_at'],
      'recommendations' => json_decode($row['payload'], true) ?? [],
    ]);
    exit;
  }
}

$prompt = <<<TXT
You are a study recommendation engine for a Computer Science student. Here is the student's analytics snapshot:

{{STATS}}

Return an array of exactly 6 study recommendations as JSON with this shape:
[
  {
    "title": "short actionable resource/action title",
    "type": "video" | "notes" | "quiz" | "article",
    "subject": "e.g. CS302 — Operating Systems",
    "reason": "why this matters for THIS student (1 short sentence)",
    "description": "1 sentence explaining the resource",
    "duration": "e.g. 22 min, PDF, 15 questions",
    "tags": ["weak-area" | "at-risk" | "improvement" | "strength"],
    "priority": 0 | 1
  }
]
Rules:
- priority 0 (3 items): target the student's weakest topics and at-risk subjects first.
- priority 1 (3 items): actionable steps to keep improving or leverage strengths.
- Reference real subject codes/topics from the snapshot (e.g. "CS302 Memory Management").
- Return ONLY valid JSON. No markdown fences, no prose before or after.
TXT;

$prompt = str_replace('{{STATS}}', json_encode($stats), $prompt);

$payload = [
  'system_instruction' => ['parts' => [['text' => 'You output JSON only. No markdown, no prose.']]],
  'contents' => [['role' => 'user', 'parts' => [['text' => $prompt]]]],
  'generationConfig' => [
    'temperature' => 0.7,
    'maxOutputTokens' => 8192,
    'candidateCount' => 1,
  ],
];

$ch = curl_init('https://generativelanguage.googleapis.com/v1beta/models/' . GEMINI_REC_MODEL . ':generateContent');
curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_POSTFIELDS => json_encode($payload),
  CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $key],
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_TIMEOUT => 60,
]);
$body = curl_exec($ch);
$curlError = curl_error($ch);
$status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($body === false) {
  http_response_code(502);
  echo json_encode(['error' => 'Could not reach the Gemini API: ' . cleanText($curlError, 200)]);
  exit;
}

if ($status >= 400) {
  $errJson = json_decode($body, true);
  $msg = $errJson['error']['message'] ?? 'Unknown Gemini error';
  http_response_code(502);
  echo json_encode(['error' => 'Gemini API error (' . $status . '): ' . cleanText($msg, 300)]);
  exit;
}

$data = json_decode($body, true);
$raw = $data['candidates'][0]['content']['parts'][0]['text'] ?? '';

$recs = extractJsonArray($raw);
if ($recs === null) {
  http_response_code(502);
  echo json_encode(['error' => 'Gemini returned output that could not be parsed as recommendations']);
  exit;
}

$stmt = $pdo->prepare(
  "INSERT INTO recommendation_cache (user_id, payload, created_at) VALUES (?, ?, NOW())
   ON DUPLICATE KEY UPDATE payload = VALUES(payload), created_at = NOW()"
);
$stmt->execute([$userId, json_encode($recs)]);

echo json_encode([
  'cached' => false,
  'cachedAt' => date('c'),
  'recommendations' => $recs,
]);

function extractJsonArray($text) {
  $text = trim((string)$text);
  $text = preg_replace('/^```[a-zA-Z]*\s*/', '', $text);
  $text = preg_replace('/\s*```$/', '', $text);
  $start = strpos($text, '[');
  $end = strrpos($text, ']');
  if ($start === false || $end === false || $end <= $start) return null;
  $json = json_decode(substr($text, $start, $end - $start + 1), true);
  return is_array($json) ? $json : null;
}