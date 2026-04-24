<?php
include(__DIR__ . "/conn.php");


function displayMsg($type, $message) {
    echo "<div class='msg {$type}'>{$message}</div>";
}

function maketable ($conn, $sql){
        if (mysqli_query($conn, $sql)) {
    echo " Tabell  skapades.<br>";
    } else {
    die(" Fel vid skapande av tabell: " . mysqli_error($conn));
    }
}


function handlePostRequest($conn){
    if($_POST){
        if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST["posttype"])) {

            switch ($_POST["posttype"]) {
            case "create-account":
                createAccount($conn);
                break;
                
            case "login":
                login($conn);
                break;



            default:
                echo "Okänd posttype";
            }

            


        }
    }
}

function createAccount($conn) {
    if (!isset($_POST["username"]) || !isset($_POST["password"])) {
        echo "Fel: saknar username eller password";
        return;
    }

    $username = $_POST["username"];
    $password = $_POST["password"];

    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $conn->prepare("INSERT INTO accounts (username, password) VALUES (?, ?)");
    $stmt->bind_param("ss", $username, $hashedPassword);

    if ($stmt->execute()) {
        displayMsg("bra", "skapandet av konto bra");
        header("Refresh: 2; url=./login.php");
        exit;
    } else {
        displayMsg("inte bra", "skapadet av konto inte bra");
    }

    $stmt->close();
}

function login($conn) {
    if (!isset($_POST["username"]) || !isset($_POST["password"])) {
        echo "Fel: saknar username eller password";
        return;
    }

    $username = $_POST["username"];
    $password = $_POST["password"];

    $stmt = $conn->prepare("SELECT password FROM accounts WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 0) {
        echo "Fel: användaren finns inte";
        return;
    }

    $row = $result->fetch_assoc();
    $hashedPassword = $row["password"];

    if (password_verify($password, $hashedPassword)) {
        displayMsg("bra", "Inloggning bra");

        header("Refresh: 2; url=../index.php");
        exit;

    } else {
        displayMsg("inte bra", "Inloggning lyckades inte bra");

    }

    $stmt->close();
}


 







handlePostRequest($conn);
?>


