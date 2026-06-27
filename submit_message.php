<?php
// Contact Form Submission Handler (Hostinger Compatible)
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method Not Allowed']);
    exit;
}

// Extract and sanitize input data
$name = isset($_POST['name']) ? strip_tags(trim($_POST['name'])) : '';
$email = isset($_POST['email']) ? filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL) : '';
$projectType = isset($_POST['project-type']) ? strip_tags(trim($_POST['project-type'])) : '';
$message = isset($_POST['message']) ? strip_tags(trim($_POST['message'])) : '';

if (empty($name) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'All fields are required.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid email address.']);
    exit;
}

$messages_file = __DIR__ . '/data/messages.json';

// Create data directory if it doesn't exist
if (!is_dir(__DIR__ . '/data')) {
    mkdir(__DIR__ . '/data', 0755, true);
}

// Load existing messages
$messages = [];
if (file_exists($messages_file)) {
    $file_content = file_get_contents($messages_file);
    $decoded = json_decode($file_content, true);
    if (is_array($decoded)) {
        $messages = $decoded;
    }
}

// Build new message structure
$newMessage = [
    'id' => uniqid('msg_', true),
    'name' => $name,
    'email' => $email,
    'project_type' => $projectType,
    'message' => $message,
    'timestamp' => date('c'), // ISO 8601 format
    'ip' => $_SERVER['REMOTE_ADDR'] ?? 'Unknown'
];

// Prepend to array (newest first)
array_unshift($messages, $newMessage);

// Save back to JSON file (with locking to prevent concurrent write issues)
if (file_put_contents($messages_file, json_encode($messages, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX) !== false) {
    echo json_encode(['success' => true, 'message' => 'Thank you! Your project request was sent successfully.']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to save message on server.']);
}
?>
