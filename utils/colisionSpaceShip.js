import {enemies} from "./createElementGame.js";
import {mySpaceShip} from "./createElementGame.js";
import {soundManager} from "./sounds.js";
import {laserEnemy} from "../class/enemy.js";
import {colisionTesterMyShip} from "./colisionTesterMyShip.js";
import {endGame} from "./victoryOrDefeat.js";

export function colisionSpaceShip() {
  // Tester collision avec tous les ennemis VIVANTS
  if (!mySpaceShip || !mySpaceShip.isAlive) return;

  const spaceShipRect = mySpaceShip.element.getBoundingClientRect();

  for (let enemy of enemies) {
    const enemyRect = enemy.element.getBoundingClientRect();

    // en cas de collision :
    if (enemyRect.bottom >= spaceShipRect.top) {
      soundManager.play("explosion");
      mySpaceShip.takeDamage(3);
      mySpaceShip.destroy();
      enemies.forEach((enemy) => {
        enemy.destroy();
      });
    }
  }
  for (let i = laserEnemy.length - 1; i >= 0; i--) {
    let laser = laserEnemy[i];
    if (colisionTesterMyShip(spaceShipRect, laser)) {
      mySpaceShip.takeDamage(1);
      laser.element.remove();
      laserEnemy.splice(i, 1);
    }
  }
}
