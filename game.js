import {scrollBackGround} from "./utils/scrollBackGround.js";
import {createElementGame} from "./utils/createElementGame.js";
import {initMoveSpaceShip, updateMoveSpaceShip} from "./utils/moveSpaceShip.js";
import {
  initMyLaserShoot,
  updateMyLaserShoot,
} from "./utils/laser/myLaserShoot.js";
import {initMoveEnnemy, updateMoveEnnemy} from "./utils/moveSpaceEnemy.js";
import {soundManager} from "./utils/sounds.js";
import {colisionSpaceShip} from "./utils/colision/colisionSpaceShip.js";
import {updateEnemyLaserShoot} from "./utils/laser/LaserEnemy.js";
import {inGameDisplay} from "./utils/inGameDisplay.js";
import {checkVictory, endGame, gameRunning} from "./utils/victoryOrDefeat.js";
import {pause} from "./utils/pause.js";
import {measureFPS} from "./utils/measureFPS.js";

const map = document.querySelector(".game");
let state = {gamePaused: false};
let gameStartedRef = {started: false};
let lastTime = 0;
let dt;

// Initialisation du jeu sans lancer la boucle
function initGame() {
  createElementGame(map);
  initMoveSpaceShip(map);
  initMoveEnnemy(map);
  initMyLaserShoot(map);
  pause(state, gameStartedRef);

  //initialisation du son
  document.addEventListener(
    "click",
    function () {
      soundManager.playBackground();
    },
    {once: true}
  );
}

// boucle pour créé le callback de tout les elements du jeux qui necessite le requestAnimationFrame
function gameLoop(now) {
  measureFPS(now);
  if (!gameRunning) return;
  // dt => delta time entre l'appel de la fonction et la derniere fois qu'elle a été appelé / 1000 pour conversion en ms
  if (state.gamePaused) {
    dt = 0;
    lastTime = now;
  } else {
    dt = (now - lastTime) / 1000;
    lastTime = now;
  }

  scrollBackGround(map, dt);
  updateMoveEnnemy(map, dt);
  updateMyLaserShoot(map, dt);
  updateMoveSpaceShip(map, dt);
  updateEnemyLaserShoot(map, dt);
  inGameDisplay.update(now); // Mise à jour du timer
  colisionSpaceShip();
  checkVictory();
  endGame();

  requestAnimationFrame(gameLoop);
}

// demarrage du jeux
document.getElementById("start-btn").addEventListener("click", () => {
  document.getElementById("start-popup").style.display = "none";

  gameStartedRef.started = true;
  // initialiser le jeu
  initGame();
  // démarrer le timer
  inGameDisplay.start();
  // démarrer la boucle
  lastTime = performance.now();
  gameLoop(lastTime);
});
