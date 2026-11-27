let leaderboard = [];

sessionStorage.setItem("leaderboard", leaderboard);
import {validateUsername} from "./ui.js";

function addScore(username, score){
    if (validateUsername(username) && score >=0){
	leaderboard.push({
	    username: username,
	    score: score,
	});
	sort(leaderboard); // pas fou mais fait l'affaire
    }
};

