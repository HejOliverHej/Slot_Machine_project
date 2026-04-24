<?php include("../templates/header.php"); ?>
<main id="install">
    <?php
    if(isset($_POST["install"])){
        require_once("./installscript.php");
    }
    ?>
    <a href="__DIR__ . /../../login-create-account/login.php"> Börja göra ett konto </a>

</main>


<?php include("../templates/footer.php"); ?>