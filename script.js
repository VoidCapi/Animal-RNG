
const toggleBtn = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

// Sounds
const rollSound = new Audio("/roll.mp3");
const themeSound = new Audio("/theme.mp3");
const clickSound = new Audio("/click.mp3");

// Background music
const backgroundMusic = new Audio("/music.mp3");

backgroundMusic.loop = true;
backgroundMusic.volume = 0.2;

rollSound.volume = 0.3;
themeSound.volume = 0.3;
clickSound.volume = 0.3;

// Start music after first user interaction
function startMusic() {
    backgroundMusic.play().catch(error => {
        console.log("Music could not play:", error);
    });

    document.removeEventListener("click", startMusic);
}

document.addEventListener("click", startMusic);

// Theme
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme) {
    htmlElement.setAttribute("data-theme", savedTheme);
} else if (systemPrefersDark) {
    htmlElement.setAttribute("data-theme", "dark");
}

toggleBtn.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    htmlElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    themeSound.currentTime = 0;
    themeSound.play().catch(() => {});
});

// Animals
const animals = [
    { name: "Lion", emoji: "🦁", chance: 5, rarity: "Uncommon" },
    { name: "Giraffe", emoji: "🦒", chance: 20, rarity: "Common" },
    { name: "Monkey", emoji: "🐵", chance: 50, rarity: "Rare" },
    { name: "Donkey", emoji: "🫏", chance: 80, rarity: "Epic" },
    { name: "Wolf", emoji: "🐺", chance: 100, rarity: "Legendary" },
    { name: "Bear", emoji: "🐻", chance: 170, rarity: "Legendary" },
    { name: "Ice Bear", emoji: "🐻‍❄️", chance: 200, rarity: "Unfathomable" },
    { name: "Penguin", emoji: "🐧", chance: 240, rarity: "Unfathomable" },
    { name: "Turtle", emoji: "🐢", chance: 1000, rarity: "Transcendent" },
    { name: "Frog", emoji: "🐸", chance: 10000, rarity: "Ineffable" }
];

let rolls = 0;
let luckRolls = 0;
let isRolling = false;

// Elements
const rollButton = document.querySelector(".roll");
const rollAnimal = document.querySelector(".roll_animal");
const rollResult = document.querySelector(".roll_result");
const rollCounter = document.querySelector(".roll_counter");
const luckCounter = document.querySelector(".luck_counter");
const rarityAnimal = document.querySelector(".rarity_animal");

// Random animal
function getRandomAnimal(doubleLuck = false) {
    const totalWeight = animals.reduce((sum, animal) => {
        return sum + (1 / animal.chance) * (doubleLuck ? 2 : 1);
    }, 0);

    let random = Math.random() * totalWeight;

    for (const animal of animals) {
        random -= (1 / animal.chance) * (doubleLuck ? 2 : 1);

        if (random <= 0) {
            return animal;
        }
    }

    return animals[0];
}

// Roll
function roll() {
    if (isRolling) return;

    isRolling = true;
    rollButton.disabled = true;

    // Play roll sound
    rollSound.currentTime = 0;
    rollSound.play().catch(() => {});

    rolls++;

    if (rolls % 100 === 0) {
        luckRolls++;
        luckCounter.textContent = "2x Luck Rolls: " + luckRolls;
    }

    rollCounter.textContent = "Rolls: " + rolls;

    let doubleLuck = false;

    if (luckRolls > 0) {
        doubleLuck = true;
        luckRolls--;
        luckCounter.textContent = "2x Luck Rolls: " + luckRolls;
    }

    const result = getRandomAnimal(doubleLuck);

    let animationTime = 0;
    let delay = 50;

    function animate() {
        const randomAnimal = animals[
            Math.floor(Math.random() * animals.length)
        ];

        rollAnimal.textContent = randomAnimal.emoji;

        animationTime += delay;

        if (animationTime < 2000) {
            delay += 15;
            setTimeout(animate, delay);
        } else {
            rollAnimal.textContent = result.emoji;
            rollResult.textContent = "You got a " + result.name + "!";
            rarityAnimal.textContent = result.rarity;

            rarityAnimal.className =
                "rarity_animal " + result.rarity.toLowerCase();

            isRolling = false;
            rollButton.disabled = false;
        }
    }

    animate();
}

rollButton.addEventListener("click", roll);

function playSound() {
    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
}

const backgroundMusic = new Audio("/music.mp3");

backgroundMusic.loop = true;
backgroundMusic.volume = 0.2;

document.addEventListener("click", function startMusic() {
    backgroundMusic.play().catch(error => {
        console.log("Music error:", error);
    });
}, { once: true });