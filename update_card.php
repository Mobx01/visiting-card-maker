<?php
session_start();
require_once 'db.php';
header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Not authenticated']);
    exit();
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $db = getDB();
    $stmt = $db->prepare("UPDATE cards SET full_name = ?, designation = ?, email = ?, mobile = ?, organization = ?, primary_color = ?, secondary_color = ?, text_color = ? WHERE id = ? AND user_id = ?");
    $stmt->execute([
        $data['full_name'],
        $data['designation'],
        $data['email'],
        $data['mobile'],
        $data['organization'],
        $data['primary_color'],
        $data['secondary_color'],
        $data['text_color'],
        $data['card_id'],
        $_SESSION['user_id']
    ]);
    echo json_encode(['success' => true, 'message' => 'Card updated successfully']);
}
?>

