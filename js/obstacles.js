import {gameArea, distance} from './game.js';

const obstacles = [];

function RandomPos(min,max){
    return Math.floor(Math.random()*(max-min+1)+min);
}

function spawnObstacle(){    //Il faudra l'appeler avec une fréquence dépendant du score dans la boucle principale
    const new_obstacle = {
	x: RandomPos(0,gameArea.clientWidth-30),
	y: 0,
	size : (30,30),
	speed : 20};
    obstacles.push(new_obstacle);
}


function updateObstacles(){
    for (let i=0; i<obstacles.length;i++){
	if  (obstacles[i].y+1<gameArea.clientHeight-20) {
	    obstacles[i].y=obstacles[i].y+distance;
	}
	else {
	    obstacles.splice(i,i);    //suppression element à la fin du cadre
	}
    }
    render();
}


function checkCollisions(obstacle,player){
    return(obstacle.x>player.x && obstacle.x<player.x+height && obstacle.y>play.y && obstacle.player.y+width);
}

