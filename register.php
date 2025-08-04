<<?php
$servername = "localhost";
$username = "root";
$password = "";
$database = "test2";

$conn = new mysqli($servername, $username, $password, $database);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$name = $_POST["name"];
$contact = $_POST["me"];        
$pass = $_POST["pass"];         


$sql = "INSERT INTO registration (name, contact, Pass) VALUES ('$name', '$contact', '$pass')";
if ($conn->query($sql) === TRUE) {
    echo "Registered Successfully";
} else {
    echo "Error: " . $conn->error;
}

$conn->close();
?>
