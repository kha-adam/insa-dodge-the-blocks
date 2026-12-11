const usernameInput = document.getElementById("username");
const startButton = document.getElementById("start");
const optionsButton = document.getElementById("options-btn");
const optionsBackButton = document.getElementById("options-back");
const themeLightButton = document.getElementById("theme-light");
const themeDarkButton = document.getElementById("theme-dark");
const themeLabel = document.getElementById("theme-label");
const optionsPlayer = document.getElementById("options-player");
const hudPlayer = document.getElementById("hud-player");

const err = document.getElementById("merr");
const startMenu = document.getElementById("start-menu");
const optionsMenu = document.getElementById("options-menu");
const gameScreen = document.getElementById("game-screen");
const overScreen = document.getElementById("game-over");
const leaderboardBox = document.getElementById("leaderboard");

const finalScore = document.getElementById("final-score");
const finalPlayer = document.getElementById("final-player");
const replayButton = document.getElementById("replay");
const menuButton = document.getElementById("ret-menu");

let currentUsername = "";

// Retourne le pseudo validé du joueur actuel
function getCurrentUsername() {
    return currentUsername;
}

// Valide le pseudo : 3 à 20 caractères, commence par une lettre
function validateUsername(name) {
    if (name.length < 3 || name.length > 20) {
        return false;
    }
    const validChars = /^[a-zA-Z][a-zA-Z0-9._]*$/;
    return validChars.test(name);
}

function showStartMenu() {
    startMenu.classList.remove("hidden");
    optionsMenu.classList.add("hidden");
    gameScreen.classList.add("hidden");
    overScreen.classList.add("hidden");
    leaderboardBox.classList.remove("hidden");
}

function showOptionsMenu() {
    const trimmed = usernameInput.value.trim();
    optionsPlayer.textContent = trimmed.length > 0 ? trimmed : "Invité";

    startMenu.classList.add("hidden");
    optionsMenu.classList.remove("hidden");
    gameScreen.classList.add("hidden");
    overScreen.classList.add("hidden");
    leaderboardBox.classList.add("hidden");
}

function showGameScreen() {
    startMenu.classList.add("hidden");
    optionsMenu.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    overScreen.classList.add("hidden");
    leaderboardBox.classList.add("hidden");
}

function showOverScreen() {
    startMenu.classList.add("hidden");
    optionsMenu.classList.add("hidden");
    gameScreen.classList.add("hidden");
    overScreen.classList.remove("hidden");
    leaderboardBox.classList.remove("hidden");
}

function displayGameOver(playerName, scoreValue) {
    finalPlayer.textContent = playerName;
    finalScore.textContent = String(scoreValue) + " pts";
    showOverScreen();
}

// Bouton Start : valide le pseudo puis lance la partie
startButton.addEventListener("click", function () {
    const name = usernameInput.value.trim();
    if (!validateUsername(name)) {
        err.textContent = "Pseudo invalide (3-20 caractères, commence par une lettre).";
        return;
    }

    err.textContent = "";
    currentUsername = name;
    hudPlayer.textContent = "Joueur : " + currentUsername;
    showGameScreen();
    startGame();
});

// Bouton Options
optionsButton.addEventListener("click", function () {
    err.textContent = "";
    showOptionsMenu();
});

// Retour au menu depuis Options
optionsBackButton.addEventListener("click", function () {
    showStartMenu();
});

// Changement de thème : Mode clair / Mode sombre
themeLightButton.addEventListener("click", function () {
    document.body.classList.remove("dark-mode");
    document.body.classList.add("light-mode");
    themeLabel.textContent = "Mode clair";
});

themeDarkButton.addEventListener("click", function () {
    document.body.classList.remove("light-mode");
    document.body.classList.add("dark-mode");
    themeLabel.textContent = "Mode sombre";
});

// Bouton Rejouer
replayButton.addEventListener("click", function () {
    showGameScreen();
    startGame();
});

// Bouton Menu depuis Game Over
menuButton.addEventListener("click", function () {
    resetGame();
    showStartMenu();
});
