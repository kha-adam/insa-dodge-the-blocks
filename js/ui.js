const username = document.getElementById("username");
const start = document.getElementById("start");
const err = document.getElementById("merr");
const gameScreen = document.getElementById("game-screen");
const overScreen = document.getElementById("game-over");
const startMenu = document.getElementById("start-menu");
const finalScore = document.getElementById("final-score");
const finalPlayer = document.getElementById("final-player");
const replayButton = document.getElementById("replay");
const menuButton = document.getElementById("ret-menu");

showStartMenu();
replayButton.addEventListener("click", function() {
    endTimer();
    resetScore();
    showGameScreen();
    resetGame();
});

menuButton.addEventListener("click", function() {
    endTimer();
    resetScore();
    showStartMenu();
    resetGame();
});
start.addEventListener("click", () =>{
    let name = username.value;
    name = name.trim();
    if (!validate_username(name)){
	err.textContent = "Invalid Username";
	return;
    }
    showGameScreen();
});

function validate_username(username){
    if (username.length < 3 || username.length > 20){
	return false;
    }
    const valid_chars = /^[a-zA-Z][a-zA-Z0-9._]*$/;
    if (!valid_chars.test(username)) {
	return false;
    }
    return true;
}

function showStartMenu(){
    startMenu.classList.remove("hidden");
    gameScreen.classList.add("hidden");
    overScreen.classList.add("hidden");
}
function showGameScreen(){
    startMenu.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    overScreen.classList.add("hidden");
}
function showOverScreen(){
    startMenu.classList.add("hidden");
    gameScreen.classList.add("hidden");
    overScreen.classList.remove("hidden");
}
function displayGameOver(username, score){
    finalPlayer.textContent = username;
    finalScore.textContent = score;
    showOverScreen();
}
