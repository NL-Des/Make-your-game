export function createElementGame(map) {
  const imgEnemySpaceShips = document.createElement("img");
  imgEnemySpaceShips.src = "./img/enemySpaceShips.png";
  imgEnemySpaceShips.alt = "enemy spaceship";
  imgEnemySpaceShips.className = "enemy-spaceship";
  imgEnemySpaceShips.style.position = "absolute";
  imgEnemySpaceShips.style.top = "0";
  imgEnemySpaceShips.style.left = "50%";
  imgEnemySpaceShips.style.transform = "translateX(-50%)";
  map.appendChild(imgEnemySpaceShips);

  const imgSpaceShip = document.createElement("img");
  imgSpaceShip.src = "./img/mySpaceShips.png";
  imgSpaceShip.alt = "my spaceship";
  imgSpaceShip.className = "my-spaceship";
  imgSpaceShip.style.position = "absolute";
  imgSpaceShip.style.bottom = "20px";
  const shipWidth = 100;
  const initialLeft = (map.clientWidth - shipWidth) / 2;
  imgSpaceShip.style.left = `${initialLeft}px`;
  map.appendChild(imgSpaceShip);
}
