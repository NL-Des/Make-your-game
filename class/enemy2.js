import {laserEnemy} from "./enemy.js";
export class Enemy2 {
  constructor(x, y, map) {
    this.x = x;
    this.y = y;
    this.width = 30;
    this.height = 30;
    this.hp = 2;
    this.isAlive = true;
    this.map = map;

    this.element = document.createElement("img");
    this.element.src = "img/enemySpaceShips2.png";
    this.element.alt = "enemy spaceship 2pdv";
    this.element.className = "enemy-spaceship2";
    this.element.style.position = "absolute";
    this.element.style.left = `${x}px`;
    this.element.style.top = `${y}px`;
    this.element.style.width = `${this.width}px`;
    this.element.style.height = `${this.height}px`;

    map.appendChild(this.element);
  }
  // mettre a jour la position
  updatePosition(x, y) {
    this.x = x;
    this.y = y;
    this.element.style.left = `${x}px`;
    this.element.style.top = `${y}px`;
  }
  // Récupérer les dimensions pour collision laser et bordure de map
  getBoundingBox() {
    return {
      left: this.x,
      right: this.x + this.width,
      top: this.y,
      bottom: this.y + this.height,
      width: this.width,
      height: this.height,
    };
  }

  takeDamage() {
    this.hp -= 1;
    if (this.hp <= 0) {
      this.destroy();
    }
  }
  destroy() {
    this.isAlive = false;
    const explosion = document.createElement("img");
    explosion.src = "img/explosion.png";
    explosion.alt = "explosion";
    explosion.className = "explosion";
    explosion.style.position = "absolute";
    explosion.style.width = "30px";
    explosion.style.height = "30px";

    explosion.style.left = `${this.x - 5}px`;
    explosion.style.top = `${this.y - 5}px`;

    this.map.appendChild(explosion);
    this.element.remove();

    setTimeout(() => {
      explosion.remove();
    }, 300);
  }
  createLaser() {
    const laser = document.createElement("img");
    laser.src = "./img/laser-rouge.png";
    laser.alt = "enemy laser shoot";
    laser.className = "laser-shoot";
    laser.style.position = "absolute";
    laser.style.width = "4px";
    laser.style.height = "30px";

    // Utiliser this.x et this.y (plus fiable que style.left)
    const laserX = this.x + this.width / 2 - 2; // Centre horizontal
    const laserY = this.y + this.height; // Bas de l'ennemi

    laser.style.left = `${laserX}px`;
    laser.style.top = `${laserY}px`;

    this.map.appendChild(laser);

    // Stocker les infos du laser
    laserEnemy.push({
      element: laser,
      x: laserX,
      y: laserY,
      width: 4,
      height: 30,
    });
  }
}
