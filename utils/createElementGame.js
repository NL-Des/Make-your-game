import {Enemy} from "../class/enemy.js";
import {SpaceShip} from "../class/mySpaceShip.js";

export const enemies = [];
export let mySpaceShip = null;
export let numberOfEnemies = 5;

export function createElementGame(map) {
  // Enemy
  const spacing = 100;
  const totalWidth = numberOfEnemies * spacing;
  const startLeft = (map.clientWidth - totalWidth) / 2;

  for (let i = 0; i < numberOfEnemies; i++) {
    const x = startLeft + i * spacing;
    const y = 20;
    const enemy = new Enemy(x, y, map);
    enemies.push(enemy);
  }
  // Mon vaisseau
  const x = (map.clientWidth - 60) / 2;
  const y = 20;
  mySpaceShip = new SpaceShip(x, y, map);
}

export function decrementEnemies() {
  numberOfEnemies -= 1;
}