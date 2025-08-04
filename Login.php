<?php
$servername = "localhost";
$username = "root";
$password = "";
$database = "test2";

$conn = new mysqli($servername, $username, $password, $database);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$uid = $_POST["uid"];
$pass = $_POST["pass"];

$sql = "SELECT * FROM registration WHERE name='$uid' AND Pass='$pass'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    echo "success";
} else {
    echo "User not found";
}

$conn->close();
?>
