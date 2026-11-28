
// Constructeur du joueur
function Player(x, y) {
    this.x = x;
    this.y = y;

    this.width = 30;
    this.height = 30;
    this.speed = 250;

    this.element = null;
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