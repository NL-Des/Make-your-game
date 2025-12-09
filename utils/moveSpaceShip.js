import {mySpaceShip} from "../utils/createElementGame.js";

export let keys = {left: false, right: false, space: false};

export function initMoveSpaceShip(map) {
  // on recupere l'evenement sur une touche gauche ou droite quand on appuie
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      // on annule l'effet par defaut de la touche
      event.preventDefault();
      keys.left = true;
    }
    if (event.key === "ArrowRight") {
      // on annule l'effet par defaut de la touche
      event.preventDefault();
      keys.right = true;
    }
  });

  // on recupere l'evenement sur une touche gauche ou droite quand on appuie
  document.addEventListener("keyup", function (event) {
    if (event.key === "ArrowLeft") {
      keys.left = false;
    }
    if (event.key === "ArrowRight") {
      keys.right = false;
    }
  });
}

// on deplace le vaisseau en verififant si une touche est activée
export function updateMoveSpaceShip(map, dt) {
  if (!mySpaceShip || !mySpaceShip.isAlive) return;
  // deplacement en pixel (relancer par requestAnimationFrame toute les 16ms (60 fois par seconde))
  const step = 300 * dt;
  // mySpaceShip.offsetWidth => recupere la largeur reel de mySpaceShip (methode native)
  const maxLeft = map.clientWidth - mySpaceShip.width;
  let newX = mySpaceShip.x;

  if (keys.left && newX - step >= 0) {
    newX -= step;
  }

  if (keys.right && newX + step <= maxLeft) {
    newX += step;
  }

  if (newX !== mySpaceShip.x) {
    mySpaceShip.updatePosition(newX, mySpaceShip.y);
  }
}
