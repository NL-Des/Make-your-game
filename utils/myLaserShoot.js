let lasers = [];

export function initMyLaserShoot(map) {
  document.addEventListener("keydown", function (event) {
    if (event.key === " ") {
      event.preventDefault();
      createLaser(map);
    }
  });
}
function createLaser(map) {
  const mySpaceShip = document.querySelector(".my-spaceship");
  if (!mySpaceShip) return;

  const laser = document.createElement("img");
  laser.src = "./img/laser-vert.png";
  laser.alt = "my laser shoot";
  laser.className = "laser-shoot";
  laser.style.position = "absolute";
  laser.style.width = "4px";
  laser.style.height = "30px";

  const shipLeft = parseFloat(mySpaceShip.style.left);
  const shipBottom = parseFloat(mySpaceShip.style.bottom);

  // on se place a gauche du vaisseau on ajoute la moitié du vaisseau pour faire le point de depart du laser (son coté gauche)
  // donc on retire la moitié de l'epaisseur du laser pour etre au milieu
  laser.style.left = shipLeft + mySpaceShip.offsetWidth / 2 - 2 + "px";
  laser.style.bottom = shipBottom + mySpaceShip.offsetHeight + "px";

  map.appendChild(laser);

  lasers.push({
    element: laser,
    bottom: mySpaceShip.offsetHeight,
  });
}

// Mise a jour de la position a chaque requestAnimationFrame
export function updateMyLaserShoot(map) {
  const speed = 10;
  // on commence par la fin pour ne pas avoir de probleme d'index lors de la suppression d'element (ne pas sauter d'index)
  for (let i = lasers.length - 1; i >= 0; i--) {
    const laser = lasers[i];

    // On incremente le position du laser
    laser.bottom = laser.bottom + speed;
    laser.element.style.bottom = laser.bottom + "px"; // on utilise le point de reference du bas pour appliquer le deplacement

    // comme le point de reference est le bas du laser on fait la hauteur de lecran - la longueur du laser
    if (laser.bottom > map.clientHeight - 30) {
      // on supprime l'element du DOM
      laser.element.remove();
      // on supprtime l'element du tableau
      lasers.splice(i, 1);
    }
  }
}
