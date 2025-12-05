import {laserEnemy} from "../class/enemy.js";

export function updateEnemyLaserShoot(map, dt) {
  const mapRect = map.getBoundingClientRect();
  const speed = 100;

  for (let i = laserEnemy.length - 1; i >= 0; i--) {
    const laser = laserEnemy[i];
    // On incremente le position du laser
    laser.y += speed * dt;
    laser.element.style.top = `${laser.y}px`;

    if (laser.y + laser.height > mapRect.height) {
      laser.element.remove();
      laserEnemy.splice(i, 1);
    }
  }
}
