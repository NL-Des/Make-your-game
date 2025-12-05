export function colisionTesterMyShip(mySpaceShip, laser) {
  if (
    // chevauchement horizontal
    laser.x + laser.width < mySpaceShip.left || // Laser complètement à GAUCHE
    laser.x > mySpaceShip.right || // Laser complètement à DROITE
    laser.y + laser.height < mySpaceShip.top || // Laser complètement AU-DESSUS
    laser.y > mySpaceShip.bottom
  ) {
    return false;
  }
  return true;
}
