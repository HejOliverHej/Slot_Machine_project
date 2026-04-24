import SlotMachineSymbol from "./SlotMachineSymbol.js";
import UIManager from "./UIManager.js";

export default class GameManager {
    constructor(uiContainer) {
        this.ui = new UIManager(uiContainer);
        this.init();
        this.isSpinning = false;
        


        
    }

    init() {
        document.querySelector("#spinbtn").addEventListener("click", () => {
            this.spin();
        });
    }
        unlockSpin() {
            this.isSpinning = false;
            const btn = document.getElementById("spinbtn");
            btn.disabled = false;
            btn.style.opacity = "1";
        }

    spin() {
        let banditAlreadyAdded = false;

        if (this.isSpinning) return;
        this.isSpinning = true;

        document.getElementById("spinbtn").disabled = true;
        document.getElementById("spinbtn").style.opacity = "0.5";

        const AmountOfSpins = document.getElementById("AmountOfSpins")
        const spins = AmountOfSpins.innerText;
        const spinsLeft = spins -1;
        if(spinsLeft < 0){
            alert("Win no more spins")
            window.location.href = "./index.php";
            return;
        }
        
        AmountOfSpins.textContent = spinsLeft;
        const symbols = Array.from({ length: 30 }, () => {
     const sym = SlotMachineSymbol.random();

        if (sym.type === "bandit") {
            if (banditAlreadyAdded) {
                return SlotMachineSymbol.randomNonBandit();
            } else {
                banditAlreadyAdded = true;
                return sym;
            }
        }

            return sym;
        });

        this.ui.renderSymbols(symbols);

        const win = this.checkWin(symbols);


        if (win) {
            win.forEach(w => {
               // console.log("Vinst:", w.symbol, w.indexes);
                this.ui.playWinAnimation(w.indexes);
            });
        } 
        else {
            console.log("Inga vinnare");
        }

    const banditWin = this.checkBanditWin(symbols);




    if (banditWin) {

    const winCells = document.querySelectorAll(".wins");

    if (winCells.length > 0) {

        setTimeout(() => {

            let totalReward = 0;

                winCells.forEach((cell, i) => {
                setTimeout(() => {

                let reward = SlotMachineSymbol.getCrystalReward(winCells.length);

                cell.innerHTML = `<span class="reward-text">${reward.emoji}${reward.value}</span>`;
                cell.classList.add("rewarded");

                totalReward += reward.value;

            }, i * 200);
        });


            const totalDelay = winCells.length * 200 + 800;

            setTimeout(() => {
                this.ui.showReward({ emoji: "💵", value: totalReward });
              let curwinamount = document.getElementById("curwinamount");
              let curamount = Number(curwinamount.textContent);
              let newwinamount = curamount + totalReward;
              curwinamount.textContent = newwinamount;


                this.unlockSpin();
            }, totalDelay);

        }, 800);

    } else {
        setTimeout(() => this.unlockSpin(), 800);
    }

} else {
    setTimeout(() => this.unlockSpin(), 600);
}



    }


    checkWin(symbols) {
        const rows = 5;
        const columns = 6;
        const visited = new Set();
        const wins = [];

        const getNeighbors = (index) => {
            const neighbors = [];
            const row = Math.floor(index / columns);
            const col = index % columns;

            
            if (row > 0) neighbors.push(index - columns);
            
            if (row < rows - 1) neighbors.push(index + columns);
            
            if (col > 0) neighbors.push(index - 1);
            
            if (col < columns - 1) neighbors.push(index + 1);

            return neighbors;
        };

        for (let i = 0; i < symbols.length; i++) {
            if (visited.has(i)) continue;

            const symbol = symbols[i].type;
            const stack = [i];
            const group = [];

            while (stack.length > 0) {
                const current = stack.pop();

                if (visited.has(current)) continue;
                if (symbols[current].type !== symbol) continue;

                visited.add(current);
                group.push(current);

                const neighbors = getNeighbors(current);
                neighbors.forEach(n => {
                    if (!visited.has(n) && symbols[n].type === symbol) {
                        stack.push(n);
                    }
                });
            }

            if (group.length >= 4) {
                wins.push({
                    symbol,
                    indexes: group
                });
            }

            
        }

        return wins.length > 0 ? wins : null;
    }

    
    checkBanditWin(symbols) {
        const banditIndexes = [];

        symbols.forEach((symbol, index) => {
            if (symbol.type === "bandit") {
                banditIndexes.push(index);
            }
        });

        if (banditIndexes.length >= 1) {
            return banditIndexes; 
        }

        return null;
    }

}
