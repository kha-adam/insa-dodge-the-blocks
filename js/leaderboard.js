const MAX_LEADERBOARD_ENTRIES = 5;
let leaderboard = loadLeaderboard();

// Charge le classement depuis sessionStorage
function loadLeaderboard() {
    const saved = sessionStorage.getItem("leaderboard");
    if (saved) {
        return JSON.parse(saved);
    }
    return [];
}

// Sauvegarde le classement dans sessionStorage
function saveLeaderboard() {
    sessionStorage.setItem("leaderboard", JSON.stringify(leaderboard));
}

// Ajoute un score au classement de la session et met à jour l'affichage
function addScore(username, scoreValue) {
    if (validateUsername(username) && scoreValue >= 0) {
        leaderboard.push({
            username: username,
            score: scoreValue
        });

        leaderboard.sort(function (a, b) {
            return b.score - a.score;
        });

        while (leaderboard.length > MAX_LEADERBOARD_ENTRIES) {
            leaderboard.pop();
        }

        saveLeaderboard();
        renderLeaderboard();
    }
}

// Affiche le classement dans un tableau HTML
function renderLeaderboard() {
    const container = document.getElementById("leaderboard");

    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }

    const title = document.createElement("h2");
    title.textContent = "Classement (Session)";
    container.appendChild(title);

    if (leaderboard.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.textContent = "Aucun score enregistré pour le moment.";
        container.appendChild(emptyMsg);
        return;
    }

    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    const thRank = document.createElement("th");
    thRank.textContent = "#";
    const thName = document.createElement("th");
    thName.textContent = "Joueur";
    const thScore = document.createElement("th");
    thScore.textContent = "Score";

    headerRow.appendChild(thRank);
    headerRow.appendChild(thName);
    headerRow.appendChild(thScore);
    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    let rank = 1;

    for (const entry of leaderboard) {
        const row = document.createElement("tr");

        const tdRank = document.createElement("td");
        tdRank.textContent = String(rank);

        const tdName = document.createElement("td");
        tdName.textContent = entry.username;

        const tdScore = document.createElement("td");
        tdScore.textContent = String(entry.score);

        row.appendChild(tdRank);
        row.appendChild(tdName);
        row.appendChild(tdScore);
        tbody.appendChild(row);

        rank++;
    }

    table.appendChild(tbody);
    container.appendChild(table);
}
