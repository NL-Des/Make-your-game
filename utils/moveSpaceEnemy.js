import {enemies} from "./createElementGame.js";

export function initMoveEnnemy(map) {
  if (!enemies.length) return console.warn("Aucun vaisseau ennemi trouvé");
}

const speed = 100; // déplacement horizontal en px/s
const stepDown = 30; // déplacement vertical en px
let direction = true; // true = droite, false = gauche

export function updateMoveEnnemy(map, dt) {
  let touchBorder = false;
  const mapWidth = map.clientWidth;

  // Détection de la position des ennemis dans la map.
  for (const enemy of enemies) {
    // Détection des bords de la map.
    if (enemy.x <= 0 || enemy.x + enemy.width >= mapWidth) {
      touchBorder = true;
      break;
    }
  }

  // Saut de ligne quand le bord de la map est touché.
  if (touchBorder) {
    direction = !direction;
    enemies.forEach((enemy) => {
      enemy.updatePosition(
        enemy.x + (direction ? 1 : -1),
        enemy.y + stepDown // Saut de ligne
      );
    });
  } else {
    // Mouvement visuellement permanent.
    const displacement = speed * dt * (direction ? 1 : -1);

    enemies.forEach((enemy) => {
      enemy.updatePosition(enemy.x + displacement, enemy.y);
    });
  }
}
