export function createElementGame(map) {
  // Ennemi 

  const numberOfEnemies = 5;
  const spacing = 100;
  const totalWidth = numberOfEnemies * spacing;
  const startLeft = (map.clientWidth - totalWidth);

  for (let i = 0; i < numberOfEnemies; i++) {
    const imgEnemySpaceShips = document.createElement("img");
    imgEnemySpaceShips.src = "./img/enemySpaceShips.png";
    imgEnemySpaceShips.alt = "enemy spaceship";
    imgEnemySpaceShips.className = "enemy-spaceship";
    imgEnemySpaceShips.style.position = "absolute";
    imgEnemySpaceShips.style.top = "0";
    // imgEnemySpaceShips.style.left = `${i * 90}px`;

    const left = startLeft + i * spacing;
    imgEnemySpaceShips.style.left = `${left}px`;

    map.appendChild(imgEnemySpaceShips);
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
  imgSpaceShip.onload = function() {
    const initialLeft = (map.clientWidth - imgSpaceShip.offsetWidth) / 2;
    imgSpaceShip.style.left = `${initialLeft}px`;
  };
  
  // Fallback si l'image est déjà en cache
  if (imgSpaceShip.complete) {
    const initialLeft = (map.clientWidth - imgSpaceShip.offsetWidth) / 2;
    imgSpaceShip.style.left = `${initialLeft}px`;
  }

  // const initialLeft = (map.clientWidth - imgSpaceShip.offsetWidth) / 2;
  // imgSpaceShip.style.left = `${initialLeft}px`;
}
