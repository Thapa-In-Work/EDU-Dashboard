<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
}

function loadEnv() {
  static $loaded = false;
  if ($loaded) return;
  $loaded = true;
  $file = __DIR__ . '/.env';
  if (!is_file($file) || !is_readable($file)) return;
  $lines = file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
  foreach ($lines as $line) {
    $line = trim($line);
    if ($line === '' || str_starts_with($line, '#')) continue;
    $pos = strpos($line, '=');
    if ($pos === false) continue;
    $key = trim(substr($line, 0, $pos));
    $val = trim(substr($line, $pos + 1));
    if (strlen($val) >= 2 && $val[0] === '"' && substr($val, -1) === '"') {
      $val = substr($val, 1, -1);
    }
    putenv("$key=$val");
    $_ENV[$key] = $val;
  }
}
loadEnv();

function env($name, $default = '') {
  $v = getenv($name);
  if ($v !== false && $v !== '') return $v;
  return $_ENV[$name] ?? $default;
}

function cleanText($value, $maxLen = 5000) {
  $value = (string)$value;
  $value = str_replace(["\0", "\r"], '', $value);
  $value = trim($value);
  if (function_exists('mb_substr')) {
    return mb_substr($value, 0, $maxLen);
  }
  return substr($value, 0, $maxLen);
}

function geminiApiKey() {
  return env('GEMINI_API_KEY');
}

function ensureAITables($pdo) {
  $pdo->exec("CREATE TABLE IF NOT EXISTS chat_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    role ENUM('user','assistant') NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_chat_user (user_id, id),
    CONSTRAINT fk_chat_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

  $pdo->exec("CREATE TABLE IF NOT EXISTS recommendation_cache (
    user_id INT NOT NULL PRIMARY KEY,
    payload JSON NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_rec_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
}

function demoUserId($pdo, $user = []) {
  $name = cleanText($user['name'] ?? 'Student', 100);
  $email = cleanText($user['email'] ?? '', 100);
  $role = in_array($user['role'] ?? '', ['student', 'teacher', 'parent', 'admin'], true)
    ? $user['role']
    : 'student';
  if ($email === '') $email = $role . '@edusmart.local';

  $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ? LIMIT 1");
  $stmt->execute([$email]);
  $id = $stmt->fetchColumn();
  if ($id) return (int)$id;

  $password = password_hash(bin2hex(random_bytes(8)), PASSWORD_DEFAULT);
  $stmt = $pdo->prepare("INSERT INTO users (name, email, password, role, status) VALUES (?, ?, ?, ?, 'Active')");
  $stmt->execute([$name, $email, $password, $role]);
  return (int)$pdo->lastInsertId();
}

$DB_HOST = 'localhost';
$DB_NAME = 'edusmart';
$DB_USER = 'root';
$DB_PASS = '';

try {
  $pdo = new PDO("mysql:host=$DB_HOST;dbname=$DB_NAME;charset=utf8mb4", $DB_USER, $DB_PASS);
  $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
  http_response_code(500);
  echo json_encode(['error' => 'Database connection failed']);
  exit;
}

session_start();
