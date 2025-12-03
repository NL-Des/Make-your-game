import {colisionTester} from "./colisionTester.js";
import {createExplosion} from "./createExplosion.js";
import {createMyLaser, lasers} from "./createMyLaser.js";
import {keys} from "./moveSpaceShip.js";
import {soundManager} from "./sounds.js";

let lastShot = 0; // timestamp du dernier tir
const cooldown = 300; // 300 ms = 1 tir/0.3 seconde max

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
  const enemySpaceShip = document.querySelector(".enemy-spaceship");
  const mapRect = map.getBoundingClientRect();
  const speed = 10;
  let enemySpaceShipsObj = null;
  let enemyRect = null;
  let enemyDestroyed = false;

  if (keys.space) {
    const now = Date.now();
    if (now - lastShot >= cooldown) {
      lastShot = now;
      createMyLaser(map);
      soundManager.play("laser");
    }
  }

  if (enemySpaceShip) {
    enemyRect = enemySpaceShip.getBoundingClientRect();
    enemySpaceShipsObj = {
      enemyRect: enemyRect,
      posX: enemyRect.left - mapRect.left,
      posY: enemyRect.top - mapRect.top,
      width: enemySpaceShip.offsetWidth,
      height: enemySpaceShip.offsetHeight,
    };
  }

  // on commence par la fin pour ne pas avoir de probleme d'index lors de la suppression d'element (ne pas sauter d'index)
  for (let i = lasers.length - 1; i >= 0; i--) {
    const laser = lasers[i];

    // On incremente le position du laser
    laser.bottom = laser.bottom + speed;
    laser.element.style.bottom = laser.bottom + "px"; // on utilise le point de reference du bas pour appliquer le deplacement

    // Pour gerer la collision on ne prend en compte le laser que si il peut entrer en collision avec quelque chose
    // Obtenir la position actuelle du laser
    if (enemySpaceShipsObj && !enemyDestroyed) {
      const laserRect = laser.element.getBoundingClientRect();
      const myLaserShootObj = {
        posX: laserRect.left - mapRect.left,
        posY: laserRect.top - mapRect.top,
        width: 4,
        height: 30,
      };

      // en cas de collision :
      if (colisionTester(enemySpaceShipsObj, myLaserShootObj)) {
        createExplosion(map, enemyRect, mapRect);
        soundManager.play("explosion");
        enemySpaceShip.remove();
        laser.element.remove();
        lasers.splice(i, 1);
        enemyDestroyed = true;
        continue;
      }
    }
    // comme le point de reference est le bas du laser on fait la hauteur de lecran - la longueur du laser
    if (laser.bottom > map.clientHeight - 30) {
      // on supprime l'element du DOM
      laser.element.remove();
      // on supprtime l'element du tableau
      lasers.splice(i, 1);
    }
  }
}
