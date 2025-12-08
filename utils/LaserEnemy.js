import {laserEnemy} from "../class/enemy.js";
import {enemies} from "./createElementGame.js";
import {colisionTesterEnemyVsEnemy} from "./colisionTesterEnemyVsEnemy.js";

export function updateEnemyLaserShoot(map, dt) {
  const mapRect = map.getBoundingClientRect();
  const speed = 100;

  for (let i = laserEnemy.length - 1; i >= 0; i--) {
    const laser = laserEnemy[i];
    // On incremente le position du laser
    laser.y += speed * dt;
    if (laser.y + laser.height > mapRect.height) {
      laser.element.remove();
      laserEnemy.splice(i, 1);
    }
    laser.element.style.top = `${laser.y}px`;

    for (let j = enemies.length - 1; j >= 0; j--) {
      let enemy = enemies[j];
      if (colisionTesterEnemyVsEnemy(enemy, laser)) {
        laser.element.remove();
        laserEnemy.splice(i, 1);
      }
    }
  }
}
