// Détection AABB (Axis-Aligned Bounding Box)
// Collision = les rectangles se chevauchent
export function colisionTester(enemySpaceShipsObj, myLaserShootObj) {
  if (
    // chevauchement horizontal
    myLaserShootObj.posX + myLaserShootObj.width < enemySpaceShipsObj.posX ||
    myLaserShootObj.posX > enemySpaceShipsObj.posX + enemySpaceShipsObj.width ||
    // chevauchement vertical
    myLaserShootObj.posY > enemySpaceShipsObj.posY + enemySpaceShipsObj.height
  ) {
    return false;
  }
  return true;
}
