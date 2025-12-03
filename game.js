import {scrollBackGround} from "./utils/scrollBackGround.js";
import {createElementGame} from "./utils/createElementGame.js";
import {initMoveSpaceShip, updateMoveSpaceShip} from "./utils/moveSpaceShip.js";
import {initMyLaserShoot, updateMyLaserShoot} from "./utils/myLaserShoot.js";
import {initMoveEnnemy, MoveEnnemy} from "./utils/moveSpaceEnnemis.js";
import {soundManager} from "./utils/sounds.js";

const map = document.querySelector(".game");
let lastTime = null;
// on initialise la map et le vaisseau
createElementGame(map);
// on initialise la position du vaisseau et on ecoute les touches gauche et droite
initMoveSpaceShip(map);
initMyLaserShoot(map);

// Initialisation du mouvement des vaisseaux ennemis.
initMoveEnnemy(map);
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
  scrollBackGround(now, map, lastTime - dt * 1000);
  // on recupere la position du vaisseau et applique le deplacement des touches requestAnimationFrame
  updateMyLaserShoot(map);
  updateMoveSpaceShip(map);
  updateMyLaserShoot(map);
  MoveEnnemy(map, dt);
  // recursive
  requestAnimationFrame(gameLoop);
}
// lancement de la boucle
requestAnimationFrame(gameLoop);
