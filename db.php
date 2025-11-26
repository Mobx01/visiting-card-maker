<?php
function getDB() {
    $dbPath = __DIR__ . '/visitingcard.db';

    // If database does not exist, show a helpful message
    if (!file_exists($dbPath)) {
        die("Database not found.  
        Create one using: sqlite3 visitingcard.db < schema.sql");
    }

    // Connect
    $db = new PDO('sqlite:' . $dbPath);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    return $db;
}
?>

