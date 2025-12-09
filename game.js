import {scrollBackGround} from "./utils/scrollBackGround.js";
import {createElementGame} from "./utils/createElementGame.js";
import {initMoveSpaceShip, updateMoveSpaceShip} from "./utils/moveSpaceShip.js";
import {initMyLaserShoot, updateMyLaserShoot} from "./utils/myLaserShoot.js";
import {initMoveEnnemy, updateMoveEnnemy} from "./utils/moveSpaceEnemy.js";
import {soundManager} from "./utils/sounds.js";
import {colisionSpaceShip} from "./utils/colisionSpaceShip.js";
import {updateEnemyLaserShoot} from "./utils/LaserEnemy.js";
import {inGameDisplay} from "./utils/inGameDisplay.js";
import {checkVictory, endGame, gameRunning} from "./utils/victoryOrDefeat.js";
import {pause} from "./utils/pause.js";

const map = document.querySelector(".game");
let state = {gamePaused: false};
let gameStartedRef = {started: false};
let lastTime = 0;
let newLastTime = performance.now();
let frames = 0;
let fps = 0;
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
  /*   if (state.gamePaused) {
    lastTime = now;
    requestAnimationFrame(gameLoop);
    return;
  } */
  if (!gameRunning) return;

  // dt => delta time entre l'appel de la fonction et la derniere fois qu'elle a été appelé / 1000 pour conversion en ms
  if (state.gamePaused) {
    dt = 0;
    lastTime = now;
  } else {
    dt = (now - lastTime) / 1000;
    lastTime = now;
  }
  // on reinitialise le moment ou la fonction a été appelé (qui deviendra la derniere fois qu'elle a été appelé au prochain appel O_o)

  // on lance la boucle de defilement du background dans le requestAnimationFrame
  scrollBackGround(map, dt);

  // on recupere la position du vaisseau et applique le deplacement des touches requestAnimationFrame
  updateMoveEnnemy(map, dt);
  updateMyLaserShoot(map, dt);
  updateMoveSpaceShip(map, dt);
  updateEnemyLaserShoot(map, dt);
  colisionSpaceShip();
  inGameDisplay.update(now); // Mise à jour du timer
  checkVictory();
  endGame();

  // recursive
  requestAnimationFrame(gameLoop);
}

document.getElementById("start-btn").addEventListener("click", () => {
  document.getElementById("start-popup").style.display = "none";
  document.getElementById("pause-indicator")?.classList.remove("hidden");
  gameStartedRef.started = true;

  // initialiser le jeu
  initGame();

  // démarrer le timer
  inGameDisplay.start();

  // démarrer la boucle
  lastTime = performance.now();
  gameLoop(lastTime);
});

function measureFPS(timestamp) {
  frames++;

  if (timestamp > newLastTime + 1000) {
    fps = frames;
    frames = 0;
    newLastTime = timestamp;

    console.log("FPS:", fps);
  }
}
