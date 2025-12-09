import {Enemy} from "../class/enemy.js";
import {Enemy2} from "../class/enemy2.js";
import {Enemy3} from "../class/enemy3.js";
import {SpaceShip} from "../class/mySpaceShip.js";
import {inGameDisplay} from "./inGameDisplay.js";

export const enemies = [];
export let mySpaceShip = null;

export function createElementGame(map) {
  // Constantes des objets Enemy
  const numberOfEnemies = 11; //5
  const numberOfEnemies2 = 11; //8
  const numberOfEnemies3 = 5; //3
  const spacingFighter1 = 50;
  const spacingFighter2 = 50;
  const spacingCruiser = 100;

  // Largeur totaledes lignes de vaisseaux.
  //const spacing = 100;
  //const totalWidth = numberOfEnemies * spacing;
  const totalWidth = numberOfEnemies * spacingFighter1;
  const totalWidth2 = numberOfEnemies2 * spacingFighter2;
  const totalWidth3 = numberOfEnemies3 * spacingCruiser;

  // Point de départs centrés.

  const startLeft = (map.clientWidth - totalWidth) / 2;
  const startLeft2 = (map.clientWidth - totalWidth2) / 2;
  const startLeft3 = (map.clientWidth - totalWidth3) / 2;
  // Enemy
  for (let i = 0; i < numberOfEnemies; i++) {
    const x = startLeft + i * spacingFighter1;
    const y = 180;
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
    const x = startLeft3 + i * spacingCruiser;
    const y = 40;
    const enemy3 = new Enemy3(x, y, map);
    enemies.push(enemy3);
  }
  // Mon vaisseau
  const x = (map.clientWidth - 60) / 2;
  const y = 20;

  mySpaceShip = new SpaceShip(x, y, map, (hp) => {
    inGameDisplay.renderLives(hp);
  });
  inGameDisplay.renderLives(mySpaceShip.hp);
}
