export default class UIManager {
    constructor(container) {
        this.container = container;
    }

    renderSymbols(symbols) {
    symbols.forEach((symbol, index) => {
        let el = this.container.querySelector(`[data-index="${index}"]`);

        if (!el) {
            el = symbol.createElement(index);
            this.container.appendChild(el);
        } else {
            el.dataset.type = symbol.type;
            el.textContent = symbol.getEmoji();
        }
    });
}


    playWinAnimation(indexes) {
    indexes.forEach(i => {
        const el = this.container.querySelector(`[data-index="${i}"]`);
        if (el) {
            el.classList.add("winanimation");
            el.classList.add("wins");
            setTimeout(() => el.classList.remove("winanimation"), 1000);
        }
    });
    }

    playbanditWinAnimation(indexes){ 
        indexes.forEach(i => {
        const el = this.container.querySelector(`[data-index="${i}"]`);
         //   console.log("HEj");


        if (el) {
            el.classList.add("banditwinanimation");
            setTimeout(() => el.classList.remove("banditwinanimation"), 1000);
        }
    });
    }


    showReward(reward) {
    const rewardBox = document.createElement("div");
    rewardBox.classList.add("reward-popup");
    rewardBox.innerHTML = `${reward.emoji} +${reward.value}`;

    document.body.appendChild(rewardBox);

    // Start animation
    setTimeout(() => {
        rewardBox.classList.add("show");
    }, 10);

    // Remove after animation
    setTimeout(() => {
        rewardBox.classList.remove("show");
        setTimeout(() => rewardBox.remove(), 300);
    }, 2000);
}



}
