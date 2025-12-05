import {scrollBackGround} from "./utils/scrollBackGround.js";
import {createElementGame} from "./utils/createElementGame.js";
import {initMoveSpaceShip, updateMoveSpaceShip} from "./utils/moveSpaceShip.js";
import {initMyLaserShoot, updateMyLaserShoot} from "./utils/myLaserShoot.js";
import {initMoveEnnemy, updateMoveEnnemy} from "./utils/moveSpaceEnemy.js";
import {soundManager} from "./utils/sounds.js";
import {colisionSpaceShip} from "./utils/colisionSpaceShip.js";
import {updateEnemyLaserShoot} from "./utils/LaserEnemy.js";

const map = document.querySelector(".game");
let lastTime = 0;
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

// boucle pour créé le callback de tout les elements du jeux qui necessite le requestAnimationFrame
function gameLoop(now) {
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
  updateEnemyLaserShoot(map, dt);
  colisionSpaceShip();
  // recursive
  requestAnimationFrame(gameLoop);
}
// lancement de la boucle
requestAnimationFrame(gameLoop);
