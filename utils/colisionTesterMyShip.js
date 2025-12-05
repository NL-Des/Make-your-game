export function colisionTesterMyShip(mySpaceShip, laser) {
  const laserRect = laser.element.getBoundingClientRect();
  if (
    // chevauchement horizontal
    laserRect.right < mySpaceShip.left ||
    laserRect.left > mySpaceShip.right ||
    laserRect.bottom < mySpaceShip.top ||
    laserRect.top > mySpaceShip.bottom
  ) {
    return false;
  }
  return true;
}
