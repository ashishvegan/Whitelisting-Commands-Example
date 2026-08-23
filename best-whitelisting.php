<?php
$allowed = ['dir', 'date', 'whoami'];
$cmd = isset($_GET['cmd']) ? $_GET['cmd'] : '';

if (!in_array($cmd, $allowed, true)) {
    http_response_code(400);
    echo "Command not allowed!";
    exit;
}
$escaped = escapeshellcmd($cmd);
$output = shell_exec($escaped . ' 2>&1');
echo "<pre>" . htmlspecialchars($output) . "</pre>";
