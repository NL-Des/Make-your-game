import {Enemy} from "../class/enemy.js";
import {Enemy2} from "../class/enemy2.js";
import {Enemy3} from "../class/enemy3.js";

export const enemies = [];

export function createElementGame(map) {
  // Constantes des objets Enemy
  const numberOfEnemies = 8; //5
  const numberOfEnemies2 = 8; //8
  const numberOfEnemies3 = 3; //3
  const spacingFighter1 = 70;
  const spacingFighter2 = 70;
  const spacingCruiser = 180;

  // Largeur totaledes lignes de vaisseaux.
  //const spacing = 100;
  //const totalWidth = numberOfEnemies * spacing;
  const totalWidth = numberOfEnemies * spacingFighter1;
  const totalWidth2 = numberOfEnemies2 * spacingFighter2;
  const totalWidth3 = numberOfEnemies3 * spacingCruiser
  
  // Point de départs centrés.
  const startLeft = (map.clientWidth - totalWidth) / 2;
  const startLeft2 = (map.clientWidth - totalWidth2) / 2;
  const startLeft3 = (map.clientWidth - totalWidth3) / 2;
  // Enemy
  for (let i = 0; i < numberOfEnemies; i++) {
    const x = startLeft + i * spacingFighter1;
    const y = 220;
    const enemy = new Enemy(x, y, map);
    enemies.push(enemy);
  }

  // Enemy2
  for (let i = 0; i < numberOfEnemies2; i++) {
    const x = startLeft2 + i * spacingFighter2;
    const y = 140;
    const enemy2 = new Enemy2(x, y, map);
    enemies.push(enemy2);
  }

  // Enemy3
  for (let i = 0; i < numberOfEnemies3; i++) {
    // const x = startLeft + i * spacingCruiser;
    const x = startLeft3 + i * spacingCruiser
    const y = 40;
    const enemy3 = new Enemy3(x, y, map);
    enemies.push(enemy3);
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
