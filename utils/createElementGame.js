export function createElementGame(map) {
  // Ennemi
  const imgEnemySpaceShips = document.createElement("img");
  imgEnemySpaceShips.src = "./img/enemySpaceShips.png";
  imgEnemySpaceShips.alt = "enemy spaceship";
  imgEnemySpaceShips.className = "enemy-spaceship";
  imgEnemySpaceShips.style.position = "absolute";
  imgEnemySpaceShips.style.top = "10";
  imgEnemySpaceShips.style.left = "50%";

  map.appendChild(imgEnemySpaceShips);

  // Mon vaisseau
  const imgSpaceShip = document.createElement("img");
  imgSpaceShip.src = "./img/mySpaceShips.png";
  imgSpaceShip.alt = "my spaceship";
  imgSpaceShip.className = "my-spaceship";
  imgSpaceShip.style.position = "absolute";
  imgSpaceShip.style.bottom = "20px";

  map.appendChild(imgSpaceShip);

  const initialLeft = (map.clientWidth - imgSpaceShip.offsetWidth) / 2;
  imgSpaceShip.style.left = `${initialLeft}px`;
}
