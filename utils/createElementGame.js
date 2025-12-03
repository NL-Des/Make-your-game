import {Enemy} from "../class/enemy.js";

export const enemies = [];

export function createElementGame(map) {
  // Enemy

  const numberOfEnemies = 5;
  const spacing = 100;
  const totalWidth = numberOfEnemies * spacing;
  const startLeft = (map.clientWidth - totalWidth) / 2;

  for (let i = 0; i < numberOfEnemies; i++) {
    // imgEnemySpaceShips.style.left = `${i * 90}px`;

    const x = startLeft + i * spacing;
    const y = 20;
    const enemy = new Enemy(x, y, map);
    enemies.push(enemy);
  }
  // Mon vaisseau
  const imgSpaceShip = document.createElement("img");
  imgSpaceShip.src = "./img/mySpaceShips.png";
  imgSpaceShip.alt = "my spaceship";
  imgSpaceShip.className = "my-spaceship";
  imgSpaceShip.style.position = "absolute";
  imgSpaceShip.style.bottom = "20px";

  map.appendChild(imgSpaceShip);
  // Attendre que l'image soit chargée pour calculer la position
  imgSpaceShip.onload = function () {
    const initialLeft = (map.clientWidth - imgSpaceShip.offsetWidth) / 2;
    imgSpaceShip.style.left = `${initialLeft}px`;
  };
}
