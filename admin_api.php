<?php
// Secure Admin Panel API (Hostinger Compatible)
session_start([
    'cookie_httponly' => true,
    'cookie_secure' => isset($_SERVER['HTTPS']), // Secure cookies if running HTTPS
    'use_strict_mode' => true
]);

header('Content-Type: application/json');

// Configuration
$admin_password = 'admin123'; // CHANGE THIS PASSWORD FOR PRODUCTION SECURITY

// File paths
$videos_file = __DIR__ . '/data/videos.json';
$messages_file = __DIR__ . '/data/messages.json';
$featured_file = __DIR__ . '/data/featured.json';

// Helper: Check if logged in
function isLoggedIn() {
    return isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true;
}

// Helper: Response template
function sendResponse($success, $message, $data = null, $code = 200) {
    http_response_code($code);
    echo json_encode(['success' => $success, 'message' => $message, 'data' => $data]);
    exit;
}

// Request processing
$action = isset($_GET['action']) ? trim($_GET['action']) : '';

// 1. Unauthenticated Actions (Login & Status Check)
if ($action === 'login') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        sendResponse(false, 'Method Not Allowed', null, 405);
    }
    
    $password = isset($_POST['password']) ? $_POST['password'] : '';
    
    if ($password === $admin_password) {
        $_SESSION['admin_logged_in'] = true;
        $_SESSION['login_time'] = time();
        sendResponse(true, 'Login successful.');
    } else {
        sendResponse(false, 'Invalid credentials.', null, 401);
    }
}

if ($action === 'check_login') {
    if (isLoggedIn()) {
        sendResponse(true, 'Authenticated.');
    } else {
        sendResponse(false, 'Unauthorized.', null, 401);
    }
}

// 2. Authentication Shield for remaining actions
if (!isLoggedIn()) {
    sendResponse(false, 'Unauthorized access. Please log in.', null, 401);
}

// 3. Authenticated Actions
if ($action === 'logout') {
    $_SESSION = [];
    session_destroy();
    sendResponse(true, 'Logged out successfully.');
}

// --- Messages Operations ---
if ($action === 'get_messages') {
    $messages = [];
    if (file_exists($messages_file)) {
        $messages = json_decode(file_get_contents($messages_file), true);
        if (!is_array($messages)) $messages = [];
    }
    sendResponse(true, 'Messages loaded.', $messages);
}

if ($action === 'delete_message') {
    $id = isset($_GET['id']) ? trim($_GET['id']) : '';
    if (empty($id)) sendResponse(false, 'Message ID required.', null, 400);

    if (file_exists($messages_file)) {
        $messages = json_decode(file_get_contents($messages_file), true);
        if (is_array($messages)) {
            $initial_count = count($messages);
            $messages = array_values(array_filter($messages, function($msg) use ($id) {
                return $msg['id'] !== $id;
            }));
            
            if (count($messages) < $initial_count) {
                file_put_contents($messages_file, json_encode($messages, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX);
                sendResponse(true, 'Message deleted successfully.');
            }
        }
    }
    sendResponse(false, 'Message not found.', null, 404);
}

// --- Videos Operations ---
if ($action === 'add_video') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') sendResponse(false, 'Method Not Allowed', null, 405);

    $title = isset($_POST['title']) ? strip_tags(trim($_POST['title'])) : '';
    $desc = isset($_POST['desc']) ? strip_tags(trim($_POST['desc'])) : '';
    $category = isset($_POST['category']) ? strip_tags(trim($_POST['category'])) : '';
    $path = isset($_POST['path']) ? strip_tags(trim($_POST['path'])) : '';
    $filename = isset($_POST['filename']) ? strip_tags(trim($_POST['filename'])) : '';

    if (empty($title) || empty($category) || empty($path)) {
        sendResponse(false, 'Title, Category and File Path are required.', null, 400);
    }

    // Default filename to base name of path if omitted
    if (empty($filename)) {
        $filename = basename($path);
    }

    $videos = [];
    if (file_exists($videos_file)) {
        $videos = json_decode(file_get_contents($videos_file), true);
        if (!is_array($videos)) $videos = [];
    }

    $newVideo = [
        'category' => $category,
        'filename' => $filename,
        'title' => $title,
        'desc' => $desc,
        'path' => $path
    ];

    // Add to the front of the catalog
    array_unshift($videos, $newVideo);

    if (file_put_contents($videos_file, json_encode($videos, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX) !== false) {
        sendResponse(true, 'Video added successfully.', $videos);
    } else {
        sendResponse(false, 'Failed to save video data.', null, 500);
    }
}

if ($action === 'delete_video') {
    $path = isset($_GET['path']) ? trim($_GET['path']) : '';
    if (empty($path)) sendResponse(false, 'Video path required.', null, 400);

    if (file_exists($videos_file)) {
        $videos = json_decode(file_get_contents($videos_file), true);
        if (is_array($videos)) {
            $initial_count = count($videos);
            $videos = array_values(array_filter($videos, function($vid) use ($path) {
                return $vid['path'] !== $path;
            }));
            
            if (count($videos) < $initial_count) {
                file_put_contents($videos_file, json_encode($videos, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX);
                sendResponse(true, 'Video deleted successfully.', $videos);
            }
        }
    }
    sendResponse(false, 'Video not found.', null, 404);
}

if ($action === 'shift_video') {
    $index = isset($_GET['index']) ? intval($_GET['index']) : -1;
    $direction = isset($_GET['direction']) ? trim($_GET['direction']) : '';

    if ($index < 0 || !in_array($direction, ['up', 'down'])) {
        sendResponse(false, 'Invalid index or direction parameter.', null, 400);
    }

    if (file_exists($videos_file)) {
        $videos = json_decode(file_get_contents($videos_file), true);
        if (is_array($videos)) {
            $count = count($videos);
            
            if ($direction === 'up' && $index > 0) {
                // Swap with index - 1
                $temp = $videos[$index];
                $videos[$index] = $videos[$index - 1];
                $videos[$index - 1] = $temp;
            } elseif ($direction === 'down' && $index < $count - 1) {
                // Swap with index + 1
                $temp = $videos[$index];
                $videos[$index] = $videos[$index + 1];
                $videos[$index + 1] = $temp;
            } else {
                sendResponse(false, 'Index is at boundary; cannot shift further.', null, 400);
            }

            file_put_contents($videos_file, json_encode($videos, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX);
            sendResponse(true, 'Video order shifted successfully.', $videos);
        }
    }
    sendResponse(false, 'Video data file missing.', null, 500);
}

if ($action === 'update_featured') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') sendResponse(false, 'Method Not Allowed', null, 405);

    $title = isset($_POST['title']) ? strip_tags(trim($_POST['title'])) : '';
    $meta = isset($_POST['meta']) ? strip_tags(trim($_POST['meta'])) : '';
    $path = isset($_POST['path']) ? strip_tags(trim($_POST['path'])) : '';

    if (empty($title) || empty($path)) {
        sendResponse(false, 'Title and File Path are required for the Featured Reel.', null, 400);
    }

    $featuredData = [
        'title' => $title,
        'meta' => $meta,
        'path' => $path
    ];

    if (file_put_contents($featured_file, json_encode($featuredData, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES), LOCK_EX) !== false) {
        sendResponse(true, 'Featured reel updated successfully.', $featuredData);
    } else {
        sendResponse(false, 'Failed to save featured reel data.', null, 500);
    }
}

sendResponse(false, 'Action not recognized.', null, 400);
?>
