<?php include("../../public/templates/header.php"); ?>


<h2>Login</h2>
<form method="post">
 <label for="fname">Username:</label><br>
 <input type="text" name="username"><br>
 <label for="lname">Password:</label><br>
 <input type="text" name="password">
 <input class="btn btn-primary" type="submit" name="posttype" value="login">
</form>

<a href="./create-account.php">No account make one here</a>



<?php include("../../public/templates/footer.php"); ?>
