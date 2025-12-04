import {enemies} from "./createElementGame.js";
import {mySpaceShip} from "./createElementGame.js";
import {soundManager} from "./sounds.js";

export function colisionSpaceShip() {
  // Tester collision avec tous les ennemis VIVANTS
  if (!mySpaceShip || !mySpaceShip.isAlive) return;

  const spaceShipRect = mySpaceShip.element.getBoundingClientRect();
  console.log(spaceShipRect);
  for (let enemy of enemies) {
    const enemyRect = enemy.element.getBoundingClientRect();
    console.log(enemyRect);
    // en cas de collision :
    if (enemyRect.bottom >= spaceShipRect.top) {
      soundManager.play("explosion");
      mySpaceShip.destroy();
      enemy.destroy();
    }
  }
}
