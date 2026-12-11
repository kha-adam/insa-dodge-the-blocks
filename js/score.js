const scoreSpan = document.getElementById("score");
let score = 0;
let timer = null;

// Remet le score à zéro
function resetScore() {
    score = 0;
    displayScore();
}

// Ajoute (ou retire) des points au score
function updateScore(amount) {
    score += amount;
    if (score < 0) {
        score = 0;
    }
    displayScore();
}

// Retourne le score actuel
function getScore() {
    return score;
}

// Affiche le score formaté avec l'objet String
function displayScore() {
    const formattedScore = String(score).padStart(4, "0");
    scoreSpan.textContent = formattedScore;
}

// Lance le chronomètre qui augmente le score avec le temps
function startTimer(amount, time) {
    if (timer !== null) {
        return;
    }
    resetScore();
    timer = setInterval(function () {
        updateScore(amount);
    }, time);
}

// Arrête le chronomètre
function endTimer() {
    if (timer !== null) {
        clearInterval(timer);
        timer = null;
    }
}
