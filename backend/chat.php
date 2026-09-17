<?php
require_once __DIR__ . '/config.php';

define('GEMINI_CHAT_MODEL', 'gemini-3.6-flash');

function systemHints($role) {
  $map = [
    'student' => "You're a friendly AI tutor helping a student with their Computer Science courses (Data Structures, DBMS, Operating Systems, Computer Networks, Artificial Intelligence, Discrete Math), assignments, quizzes, exam prep and study tips. When the student has analytics (predicted GPA, at-risk subjects, weak topics, weekly hours), use them to personalise answers. Be concise (2-5 sentences), practical and encouraging.",
    'teacher' => "You're an AI teaching assistant helping a teacher with course planning, grading strategies, student engagement and classroom management. Be concise (2-5 sentences) and practical.",
    'parent' => "You're an AI parent assistant helping a parent track a child's academic progress, understand report cards and analytics, and support learning at home. Be concise (2-5 sentences) and practical.",
    'admin' => "You're an AI admin assistant helping with platform management, user analytics, course oversight and system optimization. Be concise (2-5 sentences) and practical.",
  ];
  return $map[$role] ?? $map['student'];
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
  try {
    ensureAITables($pdo);
    $userId = demoUserId($pdo, [
      'name' => $_GET['name'] ?? 'Student',
      'email' => $_GET['email'] ?? '',
      'role' => $_GET['role'] ?? 'student',
    ]);
    $stmt = $pdo->prepare("SELECT role, content FROM chat_messages WHERE user_id = ? ORDER BY id ASC LIMIT 60");
    $stmt->execute([$userId]);
    echo json_encode(['messages' => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
    exit;
  } catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to load chat history']);
    exit;
  }
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['error' => 'Method not allowed']);
  exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$messages = is_array($input['messages'] ?? null) ? $input['messages'] : [];
$user = is_array($input['user'] ?? null) ? $input['user'] : [];
$system = cleanText($input['system'] ?? '', 2000);

if (!$messages) {
  http_response_code(400);
  echo json_encode(['error' => 'messages are required']);
  exit;
}

$key = geminiApiKey();
if ($key === '') {
  http_response_code(500);
  echo json_encode(['error' => 'Gemini API key is not configured. Create backend/.env with GEMINI_API_KEY=your-key.']);
  exit;
}

$role = in_array($user['role'] ?? '', ['student', 'teacher', 'parent', 'admin'], true) ? $user['role'] : 'student';

$contents = [];
foreach (array_slice($messages, -20) as $m) {
  $r = ($m['role'] ?? '') === 'user' ? 'user' : 'model';
  $text = cleanText($m['content'] ?? '');
  if ($text === '') continue;
  $contents[] = ['role' => $r, 'parts' => [['text' => $text]]];
}
if (!$contents) {
  http_response_code(400);
  echo json_encode(['error' => 'No readable message content']);
  exit;
}

$payload = [
  'system_instruction' => ['parts' => [['text' => $system !== '' ? $system : systemHints($role)]]],
  'contents' => $contents,
  'generationConfig' => [
    'temperature' => 0.6,
    'maxOutputTokens' => 1024,
    'candidateCount' => 1,
  ],
];

try {
  ensureAITables($pdo);
  $userId = demoUserId($pdo, $user);
} catch (Throwable $e) {
  http_response_code(500);
  echo json_encode(['error' => 'Failed to initialise the chat for this user']);
  exit;
}

$last = end($contents);
if (($last['role'] ?? '') === 'user') {
  $stmt = $pdo->prepare("INSERT INTO chat_messages (user_id, role, content) VALUES (?, 'user', ?)");
  $stmt->execute([$userId, $last['parts'][0]['text']]);
}

$status = 0;
$full = '';
$errorBody = '';
$streamStarted = false;

function forwardToken($text) {
  echo $text;
  flush();
}

$ch = curl_init('https://generativelanguage.googleapis.com/v1beta/models/' . GEMINI_CHAT_MODEL . ':streamGenerateContent?alt=sse');
curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_POSTFIELDS => json_encode($payload),
  CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $key],
  CURLOPT_RETURNTRANSFER => false,
  CURLOPT_HEADERFUNCTION => function ($curl, $line) use (&$status) {
    if (preg_match('#^HTTP/\S+ (\d{3})#', $line, $m)) $status = (int)$m[1];
    return strlen($line);
  },
  CURLOPT_WRITEFUNCTION => function ($curl, $data) use (&$full, &$status, &$errorBody, &$streamStarted) {
    if ($status >= 400) {
      $errorBody .= $data;
      return strlen($data);
    }
    if (!$streamStarted) {
      $streamStarted = true;
      header('Content-Type: text/plain; charset=utf-8');
      header('Cache-Control: no-cache, no-transform');
      header('X-Accel-Buffering: no');
      @ini_set('zlib.output_compression', '0');
      while (ob_get_level()) ob_end_flush();
      ob_implicit_flush(true);
    }
    static $sseBuf = '';
    $sseBuf .= str_replace("\r", '', $data);
    $out = '';
    $pos = 0;
    while (($idx = strpos($sseBuf, "\n\n", $pos)) !== false) {
      $event = substr($sseBuf, $pos, $idx - $pos);
      $pos = $idx + 2;
      foreach (explode("\n", $event) as $line) {
        if (str_starts_with($line, 'data: ')) {
          $json = json_decode(trim(substr($line, 6)), true);
          if (!is_array($json) || isset($json['error'])) continue;
          foreach ($json['candidates'][0]['content']['parts'] ?? [] as $p) {
            if (isset($p['text'])) $out .= $p['text'];
          }
        }
      }
    }
    $sseBuf = substr($sseBuf, $pos);
    if ($out !== '') {
      $full .= $out;
      forwardToken($out);
    }
    return strlen($data);
  },
]);

$executed = curl_exec($ch);
$curlError = curl_error($ch);
curl_close($ch);

if (!$executed) {
  http_response_code(502);
  echo json_encode(['error' => 'Could not reach the Gemini API: ' . cleanText($curlError, 200)]);
  exit;
}

if ($status >= 400) {
  $errJson = json_decode($errorBody, true);
  $msg = $errJson['error']['message'] ?? 'Unknown Gemini error';
  http_response_code(502);
  echo json_encode(['error' => 'Gemini API error (' . $status . '): ' . cleanText($msg, 300)]);
  exit;
}

if (trim($full) === '') {
  $full = "Sorry, I couldn't generate a response for that. Try rephrasing your question.";
  forwardToken($full);
}

$stmt = $pdo->prepare("INSERT INTO chat_messages (user_id, role, content) VALUES (?, 'assistant', ?)");
$stmt->execute([$userId, cleanText($full, 6000)]);