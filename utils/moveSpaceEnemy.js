import {enemies} from "./createElementGame.js";

export function initMoveEnnemy(map) {
  if (!enemies.length) return console.warn("Aucun vaisseau ennemi trouvé");
}

const speed = 50; // déplacement horizontal en px/s
let direction = true; // true = droite, false = gauche
let countDescentProgress = -1; // Initialisé à -1 pour ne pas déclencher les instructions de descentes.

export function updateMoveEnnemy(map, dt) {
  let touchBorder = false;
  const mapWidth = map.clientWidth;

  // Détection de la position des ennemis dans la map.
  for (const enemy of enemies) {
    // Détection des bords de la map.
    if (enemy.x <= 0 || enemy.x + enemy.width >= mapWidth) {
      touchBorder = true;
      countDescentProgress++;
      break;
    }
  }

  // Saut de ligne quand le bord de la map est touché.
  if (touchBorder || countDescentProgress !== -1) {
    if (countDescentProgress === 0) {
      direction = !direction;
    }
    const displacement = speed * dt * (direction ? 1 : -1);
    const descent = speed * dt;

    if (countDescentProgress !== 10) {
      enemies.forEach((enemy) => {
        enemy.updatePosition(enemy.x + displacement, enemy.y + descent);
      });
      countDescentProgress++;
    } else {
      countDescentProgress = -1;
    }
  } else {
    // Mouvement horizontal.
    const displacement = speed * dt * (direction ? 1 : -1);
    enemies.forEach((enemy) => {
      enemy.updatePosition(enemy.x + displacement, enemy.y);
    });
    enemies.forEach((enemy) => {
      const chance = Math.random();
      if (
        chance < 0.005 &&
        enemy.isAlive &&
        enemy.element.className === "enemy-spaceship1"
      ) {
        // 1% de chance par frame
        enemy.createLaser(map);
      } else if (
        chance < 0.01 &&
        enemy.isAlive &&
        enemy.element.className === "enemy-spaceship2"
      ) {
        enemy.createLaser(map);
      } else if (
        chance < 0.01 &&
        enemy.isAlive &&
        enemy.element.className === "enemy-spaceship3"
      ) {
        enemy.createLaser(map);
        enemy.createLaser(map);
      }
    });
  }
}
