
// Constructeur du joueur
class Player {
    constructor(x, y) {
    this.x = x;
    this.y = y;

    this.width = 30;
    this.height = 30;
    this.speed = 250;

    this.element = null;
    }
}

// Créer et afficher le joueur dans la zone de jeu
Player.prototype.create = function (gameArea) {
    // Le joueur ne doit pas être créé deux fois
    if (this.element !== null) {
        return;
    }

    this.element = document.createElement("div");
    this.element.classList.add("player");

    this.element.style.width = this.width + "px";
    this.element.style.height = this.height + "px";

    this.element.style.left = this.x + "px";
    this.element.style.top = this.y + "px";

    gameArea.appendChild(this.element);
};

// Met à jour la position du joueur à l'écran
Player.prototype.render = function () {
    this.element.style.left = this.x + "px";
    this.element.style.top = this.y + "px";
};

// Déplace le joueur, puis actualise son affichage
/*Player.prototype.move = function (dx, dy) {
    this.x = this.x + dx;
    this.y = this.y + dy;

    this.render();
}; */

// Déplace le joueur sans sortir de la zone de jeu
Player.prototype.move = function (dx, dy, gameArea) {
    this.x = this.x + dx;
    this.y = this.y + dy;

    // Bord gauche
    if (this.x < 0) {
        this.x = 0;
    }

    // Bord droit
    if (this.x + this.width > gameArea.clientWidth) {
        this.x = gameArea.clientWidth - this.width;
    }

    // Bord supérieur
    if (this.y < 0) {
        this.y = 0;
    }

    // Bord inférieur
    if (this.y + this.height > gameArea.clientHeight) {
        this.y = gameArea.clientHeight - this.height;
    }

    this.render();
};

// Replace le joueur en bas, au centre
Player.prototype.reset = function (gameArea) {
    this.x = (gameArea.clientWidth - this.width) / 2;
    this.y = gameArea.clientHeight - this.height - 10;

    this.render();
};
