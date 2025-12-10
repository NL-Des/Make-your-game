export let lasers = [];

export function createMyLaser(map) {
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
  laser.style.bottom = shipBottom + "px";

  map.appendChild(laser);

  lasers.push({
    element: laser,
    bottom: mySpaceShip.offsetHeight,
  });
}
