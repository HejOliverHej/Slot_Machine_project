<?php include("../public/templates/header.php"); ?>

<div id="winbox">
    <p id="winp">Win Amount :</p>
    <p id="curwinamount"></p>
</div>

<div id="gamediv"> 
    <div id="slotgamediv">


    </div>
    <div id="infogamediv">

        
            <p>Spins left :</p>
            <p id="AmountOfSpins">12</p>
            <input type="submit" id="spinbtn" value="Spin">


        </div>
    </div>
</div>



<script type="module">
    import GameManager from "../scripts/GameManager.js";

    const slotDiv = document.querySelector("#slotgamediv");
    const game = new GameManager(slotDiv);
</script>

<?php include("../public/templates/footer.php"); ?>