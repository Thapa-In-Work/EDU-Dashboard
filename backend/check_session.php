<?php
require_once __DIR__ . '/config.php';

if (isset($_SESSION['user_id'])) {
  echo json_encode([
    'authenticated' => true,
    'user' => [
      'id' => $_SESSION['user_id'],
      'name' => $_SESSION['user_name'],
      'email' => $_SESSION['user_email'],
      'role' => $_SESSION['user_role'],
    ]
  ]);
} else {
  echo json_encode(['authenticated' => false]);
}
