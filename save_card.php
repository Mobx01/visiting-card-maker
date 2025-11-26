<?php
session_start();
require_once 'db.php';
header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Not authenticated']);
    exit();
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $userId = $_SESSION['user_id'];
    $logoPath = null;
    if (isset($_FILES['logo']) && $_FILES['logo']['error'] === 0) {
        if (!file_exists('uploads')) {
            mkdir('uploads', 0777, true);
        }
        $fileExtension = pathinfo($_FILES['logo']['name'], PATHINFO_EXTENSION);
        $fileName = uniqid() . '.' . $fileExtension;
        $targetPath = 'uploads/' . $fileName;
        if (move_uploaded_file($_FILES['logo']['tmp_name'], $targetPath)) {
            $logoPath = $targetPath;
        }
    }
    $db = getDB();
    $stmt = $db->prepare("INSERT INTO cards (user_id, full_name, designation, email, mobile, organization, logo, format) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        $userId,
        $_POST['full_name'],
        $_POST['designation'],
        $_POST['email'],
        $_POST['mobile'],
        $_POST['organization'],
        $logoPath,
        $_POST['format']
    ]);
    $cardId = $db->lastInsertId();
    $_SESSION['card_data'] = [
        'id' => $cardId,
        'full_name' => $_POST['full_name'],
        'designation' => $_POST['designation'],
        'email' => $_POST['email'],
        'mobile' => $_POST['mobile'],
        'organization' => $_POST['organization'],
        'logo' => $logoPath,
        'format' => $_POST['format']
    ];
    echo json_encode(['success' => true, 'message' => 'Card created successfully']);
}
?>

