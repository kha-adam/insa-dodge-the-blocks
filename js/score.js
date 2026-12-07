const scoreSpan = document.getElementById("score");
export let score = 0;
let timer = null;

function resetScore(){
    score = 0;
}
function updateScore(amount){
    score += amount;
    if (score < 0){
	score = 0;
    }
}
function getScore(){
    return score;
}
function displayScore(){
    scoreSpan.innerText = score;
}

function startTimer(amount, time){
    if (timer !== null){
	return;
    }
    resetScore();
    timer = setInterval(() =>{
	updateScore(amount);
    }, time);
}
function endTimer(){
    if (timer !== null){
	clearInterval(timer);
	timer = null;
    }
}
