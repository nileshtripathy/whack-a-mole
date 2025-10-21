const moleHoles = document.querySelectorAll(".mole-hole");
const scoreDisplay = document.querySelector(".score-display");
const restartButton = document.querySelector(".restart-button");
const winMessage = document.querySelector(".win-message");

let score = 0;
let activeMole = null;
let gameInterval;

// Start game immediately
startGame();

function startGame() {
    score = 0;
    scoreDisplay.textContent = "Score: " + score;
    winMessage.classList.add("hidden");
    restartButton.classList.add("hidden");

    moleHoles.forEach(hole => hole.classList.remove("active"));
    moleHoles.forEach(hole => hole.addEventListener("click", handleClick));

    gameInterval = setInterval(randomMole, 1000);
}

function randomMole() {
    moleHoles.forEach(hole => hole.classList.remove("active"));
    const randomIndex = Math.floor(Math.random() * moleHoles.length);
    activeMole = moleHoles[randomIndex];
    activeMole.classList.add("active");
}

function handleClick(e) {
    if (e.target === activeMole) {
        score++;
        scoreDisplay.textContent = "Score: " + score;
        activeMole.classList.remove("active");

        if (score === 5) {
            winGame();
        }
    }
}

function winGame() {
    clearInterval(gameInterval);
    moleHoles.forEach(hole => hole.removeEventListener("click", handleClick));
    moleHoles.forEach(hole => hole.classList.remove("active"));
    winMessage.classList.remove("hidden");
    restartButton.classList.remove("hidden");
}

restartButton.addEventListener("click", startGame);
