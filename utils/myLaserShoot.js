import {colisionTester} from "./colisionTester.js";
import {enemies} from "./createElementGame.js";
import {createMyLaser, lasers} from "./createMyLaser.js";
import {keys} from "./moveSpaceShip.js";
import {soundManager} from "./sounds.js";
import {decrementEnemies, numberOfEnemies} from './createElementGame.js';
import {checkVictory} from './victoryOrDefeat.js';
import {inGameDisplay} from './inGameDisplay.js'

let lastShot = 0; // timestamp du dernier tir
const cooldown = 300; // 300 ms = 1 tir/0.3 seconde max
export let enemyDestroyed = false;

export function initMyLaserShoot(map) {
  document.addEventListener("keydown", function (event) {
    if (event.key === " ") {
      event.preventDefault();
      keys.space = true;
    }
  });
  document.addEventListener("keyup", function (event) {
    if (event.key === " ") {
      event.preventDefault();
      keys.space = false;
    }
  });
}

// Mise a jour de la position a chaque requestAnimationFrame
export function updateMyLaserShoot(map) {
  const mapRect = map.getBoundingClientRect();
  const speed = 15;

  if (keys.space) {
    const now = Date.now();
    if (now - lastShot >= cooldown) {
      lastShot = now;
      createMyLaser(map);
      soundManager.play("laser");
    }
  }

  // on commence par la fin pour ne pas avoir de probleme d'index lors de la suppression d'element (ne pas sauter d'index)
  for (let i = lasers.length - 1; i >= 0; i--) {
    const laser = lasers[i];
    // On incremente le position du laser
    laser.bottom = laser.bottom + speed;
    laser.element.style.bottom = laser.bottom + "px"; // on utilise le point de reference du bas pour appliquer le deplacement

    // Pour gerer la collision on ne prend en compte le laser que si il peut entrer en collision avec quelque chose
    // Obtenir la position actuelle du laser

    const laserRect = laser.element.getBoundingClientRect();
    const myLaserShootObj = {
      posX: laserRect.left - mapRect.left,
      posY: laserRect.top - mapRect.top,
      width: 4,
      height: 30,
    };

    let laserHit = false;

    // Tester collision avec tous les ennemis VIVANTS
    for (let j = enemies.length - 1; j >= 0; j--) {
      const enemy = enemies[j];
      if (!enemy.isAlive) {
        enemies.splice(j, 1); // Nettoyer le tableau
        continue;
      }
      const enemyBox = enemy.getBoundingBox();
      // en cas de collision :
      if (colisionTester(enemyBox, myLaserShootObj)) {
        laser.element.remove();
        soundManager.play("explosion");
        enemy.takeDamage(1);
        lasers.splice(i, 1);
        decrementEnemies();
        inGameDisplay.addScore(10);
        if (numberOfEnemies <= 0) {
          checkVictory();
        }
        laserHit = true;
        break;
      }
    }
     if (laserHit) continue;
    
    if (laser.bottom > map.clientHeight - 30) {
      laser.element.remove();
      lasers.splice(i, 1);
    }
  }
}