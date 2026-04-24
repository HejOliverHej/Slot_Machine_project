export default class SlotMachineSymbol {
    constructor(type) {
        this.type = type;
    }

    static random() {
        const weights = {
            cherry: 15,
            lemon: 15,
            star: 15,
            seven: 15,
            umm: 15,
            heart: 15,
            bandit: 1
        };

        const entries = Object.entries(weights);
        let totalWeight = 0;
        for (const key in weights) {
        totalWeight += weights[key];
        }


        let random = Math.random() * totalWeight;

        for (const [type, weight] of entries) {
            if (random < weight) {
                return new SlotMachineSymbol(type);
            }
            random -= weight;
        }
    }


    getEmoji() {
        const map = {
            cherry: "🍒",
            lemon: "🍋",
            star: "⭐",
            seven: "7️⃣",
            umm: "☝",
            heart: "💘",
            bandit: "🤠"
        };
        return map[this.type];
    }

    createElement(index) {
        const el = document.createElement("div");
        el.classList.add("slotcell");

        el.dataset.type = this.type;
        el.dataset.index = index;   

        el.textContent = this.getEmoji();
        return el;
    }

   static whitecrystalvalue = {
    normal:     { value: 1, weight: 0.60 },
    good:       { value: 2, weight: 0.25 },
    verygood:   { value: 3, weight: 0.10 },
    excellent:  { value: 5, weight: 0.05 }
    };

    static redcrystalvalue = {
    normal:     { value: 6, weight: 0.60 },
    good:       { value: 8, weight: 0.25 },
    verygood:   { value: 10, weight: 0.10 },
    excellent:  { value: 15, weight: 0.05 }    
    };
    static diamondcrystalvalue = {
    normal:     { value: 20, weight: 0.60 },
    good:       { value: 25, weight: 0.25 },
    verygood:   { value: 50, weight: 0.10 },
    excellent:  { value: 100, weight: 0.05 },
    HOLY:       {value: 1000, weight: 0.001} 
    };


static getCrystalReward(winCount) {
    const entries = Object.entries({
        white: 60,
        red: 35,
        diamond: 5
    });

    let total = entries.reduce((sum, [, w]) => sum + w, 0);
    let r = Math.random() * total;

    let crystalType = "white";
    for (const [type, weight] of entries) {
        if (r < weight) {
            crystalType = type;
            break;
        }
        r -= weight;
    }

   
    const tables = {
        white: this.whitecrystalvalue,
        red: this.redcrystalvalue,
        diamond: this.diamondcrystalvalue
    };

    const table = tables[crystalType];

  
    const rarityEntries = Object.entries(table);
    let rarityTotal = rarityEntries.reduce((sum, [, obj]) => sum + obj.weight, 0);

    let rr = Math.random() * rarityTotal;

    let chosenValue = 0;
    let chosenRarity = "normal";

    for (const [rarity, obj] of rarityEntries) {
        if (rr < obj.weight) {
            chosenValue = obj.value;   
            chosenRarity = rarity;
            break;
        }
        rr -= obj.weight;
    }

    const finalValue = chosenValue;

    const emojiMap = {
        white: "♢",
        red: "♦️",
        diamond: "💎"
    };

    return {
        type: crystalType,
        rarity: chosenRarity,
        value: finalValue,
        emoji: emojiMap[crystalType]
    };
}


   
    static randomNonBandit() {
        const symbols = [
            "cherry",
            "lemon",
            "star",
            "seven",
            "heart",
            "umm"
        ];

        const randomType = symbols[Math.floor(Math.random() * symbols.length)];
        return new SlotMachineSymbol(randomType);
    }



}



