// Détection AABB (Axis-Aligned Bounding Box)
// Collision = les rectangles se chevauchent
export function colisionTester(enemy, myLaserShootObj) {
  if (
    // chevauchement horizontal
    myLaserShootObj.posX + myLaserShootObj.width < enemy.left ||
    myLaserShootObj.posX > enemy.left + enemy.width ||
    // chevauchement vertical
    myLaserShootObj.posY > enemy.topb + enemy.height
  ) {
    return false;
  }
  return true;
}
