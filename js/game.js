let player = null;
let gameArea = null;

const keys = {
    ArrowLeft: false,
    ArrowRight: false,
    ArrowUp: false,
    ArrowDown: false
};

let frameId = null;
let lastSpawnTime = 0;
let isGameRunning = false;

// Prépare le joueur et les écouteurs clavier (appelé une seule fois)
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
}

// Démarre une nouvelle partie
function startGame() {
    initGame();
    resetGame();

    isGameRunning = true;
    lastSpawnTime = performance.now();
    startTimer(1, 200);
    frameId = requestAnimationFrame(gameLoop);
}

// Mémorise les flèches enfoncées
function handleKeyDown(event) {
    if (event.key in keys) {
        keys[event.key] = true;
        if (isGameRunning) {
            event.preventDefault();
        }
    }
}

// Mémorise les flèches relâchées
function handleKeyUp(event) {
    if (event.key in keys) {
        keys[event.key] = false;
    }
}

// Met à jour le jeu à chaque image
function gameLoop(timestamp) {
    if (!isGameRunning) {
        return;
    }

    const distance = 4;
    let dx = 0;
    let dy = 0;

    if (keys.ArrowLeft) {
        dx -= distance;
    }
    if (keys.ArrowRight) {
        dx += distance;
    }
    if (keys.ArrowUp) {
        dy -= distance;
    }
    if (keys.ArrowDown) {
        dy += distance;
    }

    player.move(dx, dy, gameArea);

    // Fait apparaître un obstacle à intervalle régulier
    const spawnDelay = Math.max(250, 750 - getScore() * 2);
    if (timestamp - lastSpawnTime >= spawnDelay) {
        spawnObstacle(gameArea);
        lastSpawnTime = timestamp;
    }

    updateObstacles(gameArea);

    // Vérifie les collisions avec une boucle for...of
    for (const obs of obstacles) {
        if (checkCollisions(obs, player)) {
            endGame();
            return;
        }
    }

    frameId = requestAnimationFrame(gameLoop);
}

// Termine la partie lors d'une collision
function endGame() {
    isGameRunning = false;

    if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
    }

    endTimer();

    const finalScoreValue = getScore();
    const currentUser = getCurrentUsername();
    addScore(currentUser, finalScoreValue);
    displayGameOver(currentUser, finalScoreValue);
}

// Arrête la partie et remet les éléments à zéro
function resetGame() {
    isGameRunning = false;

    if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
    }

    // Réinitialise toutes les touches avec une boucle for...in
    for (const key in keys) {
        keys[key] = false;
    }

    endTimer();
    resetScore();
    clearObstacles();

    if (player !== null) {
        player.reset(gameArea);
    }
}
