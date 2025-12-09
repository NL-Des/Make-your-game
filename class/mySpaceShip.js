import {inGameDisplay} from "../utils/inGameDisplay.js";
export class SpaceShip {
  constructor(x, y, map, onHealthChange = null) {
    this.x = x;
    this.y = y;
    this.width = 60;
    this.height = 80;
    this.hp = 3;
    this.isAlive = true;
    this.map = map;
    this.onHealthChange = onHealthChange;

    this.element = document.createElement("img");
    this.element.src = "../img/mySpaceShips.png";
    this.element.alt = "my spaceship";
    this.element.className = "my-spaceship";
    this.element.style.position = "absolute";
    this.element.style.left = `${x}px`;
    this.element.style.bottom = `${y}px`;
    this.element.style.width = `${this.width}px`;
    this.element.style.height = `${this.height}px`;

    map.appendChild(this.element);
  }

  // mettre a jour la position
  updatePosition(x, y) {
    this.x = x;
    this.y = y;
    this.element.style.left = `${x}px`;
    this.element.style.bottom = `${y}px`;
  }

  // Récupérer les dimensions pour collision laser et bordure de map
  getBoundingBox() {
    return {
      left: this.x,
      right: this.x + this.width,
      bottom: this.y,
      top: this.y - this.height,
      width: this.width,
      height: this.height,
    };
  }

  takeDamage(h) {
    this.hp -= h;
    if (this.onHealthChange) {
      this.onHealthChange(this.hp);
    }
    if (this.hp <= 0) {
      this.destroy();
    }
  }

  destroy() {
    this.isAlive = false;
    const explosion = document.createElement("img");
    explosion.src = "../img/explosion.png";
    explosion.alt = "explosion";
    explosion.className = "explosion";
    explosion.style.position = "absolute";
    explosion.style.width = "60px";
    explosion.style.height = "60px";
    explosion.style.left = `${this.x - 5}px`;
    explosion.style.bottom = `${this.y - 5}px`;

    this.map.appendChild(explosion);
    this.element.remove();

    setTimeout(() => {
      explosion.remove();
    }, 300);
  }
}
