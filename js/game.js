let player = null;
let gameArea = null;

const keys = {};
let frameId = null;

// Prépare le joueur, le clavier et la boucle
function initGame() {
    if (player !== null) {
        return;
    }

    gameArea = document.getElementById("game-area");

    player = new Player(0, 0);
    player.create(gameArea);
    player.reset(gameArea);

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    frameId = requestAnimationFrame(gameLoop);
}

// Mémorise les flèches enfoncées
function handleKeyDown(event) {
    if (event.key === "ArrowLeft" ||
        event.key === "ArrowRight" ||
        event.key === "ArrowUp" ||
        event.key === "ArrowDown") {

        keys[event.key] = true;
        event.preventDefault();
    }
}

// Mémorise les flèches relâchées
function handleKeyUp(event) {
    if (event.key === "ArrowLeft" ||
        event.key === "ArrowRight" ||
        event.key === "ArrowUp" ||
        event.key === "ArrowDown") {

        keys[event.key] = false;
    }
}

// Met à jour le jeu à chaque image
function gameLoop() {
    const distance = 3;

    let dx = 0;
    let dy = 0;

    if (keys["ArrowLeft"] === true) {
        dx = dx - distance;
    }

    if (keys["ArrowRight"] === true) {
        dx = dx + distance;
    }

    if (keys["ArrowUp"] === true) {
        dy = dy - distance;
    }

    if (keys["ArrowDown"] === true) {
        dy = dy + distance;
    }

    player.move(dx, dy, gameArea);

    frameId = requestAnimationFrame(gameLoop);
}

// Arrête la partie et remet les éléments à zéro
function resetGame() {
    // Arrête la boucle du jeu
    if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
    }

    // Efface les touches mémorisées
    keys["ArrowLeft"] = false;
    keys["ArrowRight"] = false;
    keys["ArrowUp"] = false;
    keys["ArrowDown"] = false;

    // Arrête le chronomètre et remet le score à zéro
    endTimer();
    resetScore();
    displayScore();

    // Vide le tableau des obstacles
    obstacles.length = 0;

    // Replace le joueur
    if (player !== null) {
        player.reset(gameArea);
    }
}