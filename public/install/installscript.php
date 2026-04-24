<?php // include(__DIR__ . "/../../functions.php"); ?>


<?php

    $conn = mysqli_connect($_POST["host"], $_POST["dbuser"], $_POST["dbpass"]);
    if(!$conn) {
        displayMsg("error", "Wrong passowrd for database");
        exit();
    } else {
        displayMsg("success", "Connected");
    }


    $env = [
        'DB_HOST' => $_POST["host"],
        'DB_PORT' => '3306',
        'DB_DATABASE' => $_POST["dbname"],
        'DB_USER' => $_POST["dbuser"],
        'DB_PASSWORD' => $_POST["dbpass"],
    ];


    $server = $env["DB_HOST"];
    $user =$env["DB_USER"];
    $pass =$env["DB_PASSWORD"];
    $dbname =$env["DB_DATABASE"];
    $adminusername = $_POST["adminuser"];
    $adminpassword = $_POST["adminpass"];
    $hashedadminPassword = password_hash($adminpassword, PASSWORD_DEFAULT);


    $conn = mysqli_connect($server, $user, $pass);
    if(!$conn){


        die("connection failer:" . mysqli_connect_error() );
    } else {
        $dbCheckSql = "SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = '$dbname'";
        $dbCheckResult = mysqli_query($conn, $dbCheckSql);


        if (mysqli_num_rows($dbCheckResult) === 0) {
 
            $createDbSql = "CREATE DATABASE `$dbname` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci";
            if (mysqli_query($conn, $createDbSql)) {
               echo " Databasen '$dbname' skapades.<br>";
                   mysqli_select_db($conn, $dbname);


            } else {
                die(" Fel vid skapande av databas: " . mysqli_error($conn));
            }
            }   else {
            echo "Databasen '$dbname' finns redan.<br>";
            mysqli_select_db($conn, $dbname);
            }
        $content = "";
        foreach ($env as $key => $value) {
            $content .= "{$key}={$value}\n";
        }
        $file = $_SERVER['DOCUMENT_ROOT'] . '/../.env';
        if (file_put_contents($file, $content)) {
            echo ".env file created successfully at {$file}" ;
        } else {
                echo "Error creating .env file.";
        }
    }
   

    $accountstableSql = "CREATE TABLE IF NOT EXISTS accounts (
        _id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL,
        demobalence VARCHAR(255)
        
        
    )";
    maketable($conn, $accountstableSql);


    $insertSql = "INSERT INTO accounts (username, password) VALUES
    ('$adminusername', '$hashedadminPassword')";
    maketable($conn,  $insertSql);



    $StatisticstableSql = "CREATE TABLE IF NOT EXISTS statistics (
        user_id_relations INT AUTO_INCREMENT PRIMARY KEY,
        spent VARCHAR(255),
        loss VARCHAR(255),
        won VARCHAR(255),
        highest_win VARCHAR(255), 
        spins VARCHAR(255),
        leaderboard_place int

    )";
    maketable($conn,  $StatisticstableSql);

?>
