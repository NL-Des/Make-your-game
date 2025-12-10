import {laserEnemy} from "../../class/enemy.js";
import {enemies} from "../createElementGame.js";
import {colisionTesterEnemyVsEnemy} from "../colision/colisionTesterEnemyVsEnemy.js";

export function updateEnemyLaserShoot(map, dt) {
  const mapRect = map.getBoundingClientRect();
  const speed = 100;

  const lastLaserPositions = laserEnemy.map((laser) => laser.y);

  for (let i = laserEnemy.length - 1; i >= 0; i--) {
    const laser = laserEnemy[i];
    const previousY = lastLaserPositions[i];
    // On incremente le position du laser
    laser.y += speed * dt;

    if (dt !== 0) {
      if (laser.y === previousY) {
        laser.element.remove();
        laserEnemy.splice(i, 1);
        continue;
      }
    }
    if (laser.y + laser.height >= mapRect.height) {
      laser.element.remove();
      laserEnemy.splice(i, 1);
      continue;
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
