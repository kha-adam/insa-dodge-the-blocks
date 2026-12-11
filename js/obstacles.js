const obstacles = [];

// Génère un entier aléatoire entre min et max
function randomPos(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

// Crée un nouvel obstacle en haut de la zone de jeu
function spawnObstacle(gameArea) {
    const width = 30;
    const height = 30;
    const x = randomPos(0, gameArea.clientWidth - width);

    const element = document.createElement("div");
    element.classList.add("obstacle");
    element.style.width = width + "px";
    element.style.height = height + "px";
    element.style.left = x + "px";
    element.style.top = "0px";

    gameArea.appendChild(element);

    const newObstacle = {
        x: x,
        y: 0,
        width: width,
        height: height,
        speed: 3 + Math.min(4, Math.floor(getScore() / 20)),
        element: element
    };

    obstacles.push(newObstacle);
}

// Fait descendre les obstacles et supprime ceux qui sortent du cadre
function updateObstacles(gameArea) {
    for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];
        obs.y += obs.speed;

        if (obs.y > gameArea.clientHeight) {
            obs.element.remove();
            obstacles.splice(i, 1);
        } else {
            obs.element.style.top = obs.y + "px";
        }
    }
}

// Supprime tous les obstacles de l'écran et du tableau
function clearObstacles() {
    while (obstacles.length > 0) {
        const obs = obstacles.pop();
        obs.element.remove();
    }
}

// Vérifie s'il y a collision entre un obstacle et le joueur
function checkCollisions(obstacle, player) {
    return (
        player.x < obstacle.x + obstacle.width &&
        player.x + player.width > obstacle.x &&
        player.y < obstacle.y + obstacle.height &&
        player.y + player.height > obstacle.y
    );
}
