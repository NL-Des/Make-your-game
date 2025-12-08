export function colisionTesterEnemyVsEnemy(enemy, laser) {
  const enemyRect = enemy.element.getBoundingClientRect();
  const laserRect = laser.element.getBoundingClientRect(); // Corrigé : laser.element

  // Vérifie s'il n'y a PAS de collision
  if (
    laserRect.right < enemyRect.left || // Trop à gauche
    laserRect.left > enemyRect.right || // Trop à droite
    laserRect.bottom < enemyRect.top || // Trop en haut
    laserRect.top > enemyRect.bottom // Trop en bas
  ) {
    return false; // Pas de collision
  }
  return true; // Collision détectée
}
