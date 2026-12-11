# Documentation des modifications — Dodge the Blocks

Ce document récapitule les modifications effectuées pour rendre le projet fonctionnel conformément au cahier des charges, ainsi que l'emplacement des différents attendus pédagogiques.

---

## 1. Résumé des modifications par fichier

### `index.html`
- Correction des attributs `id` dupliqués (`options` -> `options-btn` et `options-menu`, `player` -> `options-player` et `final-player`).
- Ajout du lien vers `css/game.css`.
- Ajout d'un bouton **Retour au menu** (`#options-back`) dans le menu des options et d'un bandeau HUD (`#hud-player`, `#score`) dans `#game-screen`.
- Chargement des scripts dans l'ordre (`player.js`, `score.js`, `obstacles.js`, `leaderboard.js`, `game.js`, `ui.js`, `main.js`) avec des balises `<script>` classiques en bas de `<body>` afin que le jeu fonctionne aussi bien en local (`file://`) que sur un serveur web.

### `css/style.css` & `css/game.css`
- **`css/style.css`** : mise en page centrée, style des cartes (`.card`), des boutons, du champ pseudo, des messages d'erreur (`.error-msg`), du tableau de classement (`#leaderboard table`) et gestion des thèmes `.light-mode` / `.dark-mode`.
- **`css/game.css`** : style de la zone de jeu (`#game-area` en `400x500px`, `position: relative`, `overflow: hidden`), du joueur (`.player`), des obstacles (`.obstacle`), du HUD (`.hud`) et de leur adaptation en mode sombre.

### `js/score.js`
- Correction de l'affichage du score : `updateScore()` et `resetScore()` appellent désormais `displayScore()` pour rafraîchir le DOM en temps réel.
- Formatage du score sur 4 chiffres via `String(score).padStart(4, "0")`.

### `js/obstacles.js`
- Suppression de l'import ES module cassé et correction de la structure d'un obstacle (`width`, `height`, `speed`, `element` DOM).
- Implémentation de `spawnObstacle(gameArea)` (création de l'élément `.obstacle` et ajout dans `#game-area`).
- Implémentation de `updateObstacles(gameArea)` (descente des blocs et suppression du DOM/tableau lorsqu'ils sortent de l'écran).
- Implémentation de `clearObstacles()` avec une boucle `while`.
- Correction de `checkCollisions(obstacle, player)` (détection AABB entre deux rectangles).

### `js/leaderboard.js`
- Persistance du classement de session dans `sessionStorage` avec `JSON.parse` / `JSON.stringify` (évite d'écraser le classement au rechargement).
- Tri décroissant des scores, limitation aux 5 meilleurs scores via une boucle `while`, et génération dynamique d'un tableau HTML (`<table>`) dans `renderLeaderboard()`.

### `js/game.js`
- Ajout de `startGame()` et `endGame()` pour gérer le cycle complet d'une partie.
- Mise à jour de `gameLoop(timestamp)` : déplacement du joueur aux flèches, apparition régulière des obstacles, mise à jour de leur position et détection des collisions (`for...of`).
- Mise à jour de `resetGame()` : réinitialisation de l'état des touches (`for...in`), arrêt du timer, remise à zéro du score, suppression des obstacles et repositionnement du joueur.

### `js/ui.js` & `js/main.js`
- **`js/ui.js`** : gestion des écrans (`showStartMenu`, `showOptionsMenu`, `showGameScreen`, `showOverScreen`), validation du pseudo (`validateUsername`), changement de thème clair/sombre et branchement des boutons `START`, `Options`, `Retour au menu`, `Rejouer` et `Menu`.
- **`js/main.js`** : point d'entrée qui affiche le menu de démarrage (`showStartMenu()`) et initialise le classement (`renderLeaderboard()`).

---

## 2. Correspondance avec les attendus pédagogiques

| Attendu pédagogique | Fichier(s) et lignes | Justification / mise en œuvre |
| :--- | :--- | :--- |
| **Objet `String` et manipulation de chaînes** | `js/score.js` (l. 27), `js/ui.js` (l. 76, 82) | `String(score).padStart(4, "0")` pour formater le score sur 4 chiffres ; `.trim()` et concaténation pour le pseudo et l'affichage final. |
| **Plusieurs fonctions JavaScript** | Tous les fichiers `js/*.js` | Découpage modulaire par responsabilité (score, obstacles, classement, boucle de jeu, interface). |
| **Instructions conditionnelles (`if`/`else`)** | `js/obstacles.js` (l. 41-46), `js/ui.js` (l. 32, 83), `js/game.js` (l. 61, 71-82, 95) | Validation du pseudo, gestion des touches pressées, suppression d'un obstacle hors écran ou collision. |
| **Boucle `while`** | `js/obstacles.js` (l. 52), `js/leaderboard.js` (l. 30, 43) | Adaptée quand le nombre d'itérations dépend d'une condition dynamique (vider un tableau, limiter le top 5, supprimer les nœuds enfants du DOM). |
| **Boucle `for...of`** | `js/game.js` (l. 94), `js/leaderboard.js` (l. 78) | Adaptée pour parcourir directement chaque élément d'un tableau (`obstacles`, `leaderboard`) sans manipuler d'indice. |
| **Boucle `for...in`** | `js/game.js` (l. 131) | Adaptée pour parcourir les propriétés d'un objet (`keys`) afin de réinitialiser toutes les touches directionnelles. |
| **Tableaux** | `js/obstacles.js` (l. 1), `js/leaderboard.js` (l. 2) | Stockage dynamique des obstacles actifs (`obstacles`) et des meilleurs scores (`leaderboard`). |
| **Validation JavaScript** | `js/ui.js` (l. 31-37, 81-86) | Vérification de la longueur (3 à 20 caractères) et du format via une expression régulière avant de lancer la partie. |
| **Objets personnalisés et prototypes** | `js/player.js` (l. 3-83) | Classe `Player` avec méthodes définies sur `Player.prototype` (`create`, `render`, `move`, `reset`). |
| **Manipulation du DOM** | `js/player.js` (l. 23-32), `js/obstacles.js` (l. 14-22, 42), `js/leaderboard.js` (l. 40-96), `js/ui.js` (l. 39-78) | Création (`createElement`), ajout (`appendChild`), suppression (`remove`, `removeChild`) et mise à jour (`textContent`, `style`, `classList`). Un `<table>` est utilisé pour le classement afin d'aligner proprement rang, pseudo et score en colonnes. |
