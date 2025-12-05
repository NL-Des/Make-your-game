import {scrollBackGround} from "./utils/scrollBackGround.js";
import {createElementGame, numberOfEnemies} from "./utils/createElementGame.js";
import {initMoveSpaceShip, updateMoveSpaceShip} from "./utils/moveSpaceShip.js";
import {initMyLaserShoot, updateMyLaserShoot} from "./utils/myLaserShoot.js";
import {initMoveEnnemy, updateMoveEnnemy} from "./utils/moveSpaceEnemy.js";
import {soundManager} from "./utils/sounds.js";
import { InGameDisplay } from "./utils/inGameDisplay.js";

const map = document.querySelector(".game");
const enemySpaceShips = document.querySelector("enemy-spaceship");
let lastTime = 0;

const inGameDisplay = new InGameDisplay(document.body);

// Test de la disparition des coeurs
document.addEventListener("keydown", (e) => {
  console.log("Touche pressée :", e.key);
  if (e.key.toLowerCase() === "l") {
    onEnemyDestroyed();
  }
});

// Test des scores
document.addEventListener("keydown", (e) => {
  if (e.key === "a") inGameDisplay.addScore(10);
  if (e.key === "b") inGameDisplay.addScore(20);
  if (e.key === "c") inGameDisplay.addScore(30);
});


// Initialisation du jeu sans lancer la boucle
function initGame() {
// on initialise la map et le vaisseau
createElementGame(map);
// on initialise la position du vaisseau et on ecoute les touches gauche et droite
initMoveSpaceShip(map);
initMoveEnnemy(map);
initMyLaserShoot(map);

// Initialisation du mouvement des vaisseaux ennemis.
document.addEventListener(
  "click",
  function () {
    soundManager.playBackground();
  },
  {once: true}
);
}

// Test de la disparition des coeurs + game over
export function onEnemyDestroyed() {
  inGameDisplay.loseLife();

  if (inGameDisplay.isDead()) {
    const popup = document.getElementById('defeat-popup');
    if (popup) {
      popup.classList.remove("hidden");
      popup.classList.add("visible");
    }
    endGame();
  }
}


// boucle pour créé le callback de tout les elements du jeux qui necessite le requestAnimationFrame
function gameLoop(now) {
  if (!gameRunning) return;
  // dt => delta time entre l'appel de la fonction et la derniere fois qu'elle a été appelé / 1000 pour conversion en ms
  const dt = (now - lastTime) / 1000;
  // on reinitialise le moment ou la fonction a été appelé (qui deviendra la derniere fois qu'elle a été appelé au prochain appel O_o)
  lastTime = now;
  // on lance la boucle de defilement du background dans le requestAnimationFrame
  scrollBackGround(map, dt);
  // on recupere la position du vaisseau et applique le deplacement des touches requestAnimationFrame
  updateMoveEnnemy(map, dt);
  updateMyLaserShoot(map);
  updateMoveSpaceShip(map);
  updateMyLaserShoot(map);

  inGameDisplay.update(now); // Mise à jour du timer

  // recursive
  requestAnimationFrame(gameLoop);
}

document.getElementById("start-btn").addEventListener("click", () => {
  // retirer la popup
  document.getElementById("start-popup").style.display = "none";

  // initialiser le jeu
  initGame();

  // démarrer le timer
  inGameDisplay.start();

  // démarrer la boucle
  lastTime = performance.now();
  requestAnimationFrame(gameLoop);
});


let gameRunning = true;

export function endGame() {
  gameRunning = false;
 // Affichage du Game Over avec score et temps
  const popup = document.getElementById('defeat-popup');
  if (popup) {
    popup.innerHTML = `
      <div class="game-over-content">
        <h1>GAME OVER</h1>
        <p>Score: ${inGameDisplay.currentScore}</p>
        <p>Time: ${inGameDisplay.gameDuration}s</p>
        <button id="restart-btn">Restart</button>
      </div>
    `;
    popup.classList.remove("hidden");
    popup.classList.add("visible");

    const restartBtn = document.getElementById("restart-btn");
    restartBtn.addEventListener("click", () => {
      location.reload();
    });
  }
}

export function checkVictory() {
  if (numberOfEnemies <= 0) {
    gameRunning = false;

    const popup = document.getElementById('victory-popup');
    if (popup) {
      popup.innerHTML = `
        <div class="game-over-content">
          <h1>👾 YOU WIN ! </h1>
          <p>Score: ${inGameDisplay.currentScore}</p>
          <p>Time: ${inGameDisplay.gameDuration}s</p>
          <button id="restart-btn">Restart</button>
        </div>
      `;
      popup.classList.remove("hidden");
      popup.classList.add("visible");

      const restartBtn = document.getElementById("restart-btn");
      restartBtn.addEventListener("click", () => {
        location.reload();
      });
    }
  }
}
