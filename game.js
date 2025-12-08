import {scrollBackGround} from "./utils/scrollBackGround.js";
import {createElementGame} from "./utils/createElementGame.js";
import {initMoveSpaceShip, updateMoveSpaceShip} from "./utils/moveSpaceShip.js";
import {initMyLaserShoot, updateMyLaserShoot} from "./utils/myLaserShoot.js";
import {initMoveEnnemy, updateMoveEnnemy} from "./utils/moveSpaceEnemy.js";
import {soundManager} from "./utils/sounds.js";
import {inGameDisplay} from "./utils/inGameDisplay.js";
import {gameRunning} from "./utils/victoryOrDefeat.js"
import {pause} from './utils/pause.js';

const map = document.querySelector(".game");
const enemySpaceShips = document.querySelector("enemy-spaceship");
let state = { gamePaused: false };
let gameStartedRef = { started: false };
let lastTime = 0;

pause(state, gameStartedRef);

// Initialisation du jeu sans lancer la boucle
function initGame() {
// on initialise la map et le vaisseau
createElementGame(map);
// on initialise la position du vaisseau et on ecoute les touches gauche et droite
initMoveSpaceShip(map);
initMoveEnnemy(map);
initMyLaserShoot(map);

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
  if (!gameRunning) return;

  measureFPS(now);

  if (!state.gamePaused) {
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

  inGameDisplay.update(now); // Mise à jour du timer
  }
  // recursive
  requestAnimationFrame(gameLoop);
}

// Boutons popup pause
document.getElementById("resume-btn").addEventListener("click", () => {
  state.gamePaused = false;
  document.getElementById("pause-popup").classList.add("hidden");
  document.getElementById("pause-popup").classList.remove("visible");
});

document.getElementById("restart-btn-pause").addEventListener("click", () => {
  location.reload();
});

document.getElementById("start-btn").addEventListener("click", () => {
  // retirer la popup
  document.getElementById("start-popup").style.display = "none";
  gameStartedRef.started = true;

  // initialiser le jeu
  initGame();

  // démarrer le timer
  inGameDisplay.start();

  // démarrer la boucle
  lastTime = performance.now();
  requestAnimationFrame(gameLoop);
});

let newLastTime = performance.now();
let frames = 0;
let fps = 0;

function measureFPS(timestamp) {
    frames++;

    if (timestamp > newLastTime + 1000) {
        fps = frames;
        frames = 0;
        newLastTime = timestamp;

        console.log("FPS:", fps);
    }
}
