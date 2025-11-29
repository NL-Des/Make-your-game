export function scrollBackGround(now, map, lastTime) {
  // Scroll infini du fond
  let posBackGroundImg = parseFloat(map.style.backgroundPositionY) || 0;
  const speed = 70; // vitesse en px/s

  const dt = (now - lastTime) / 1000; // delta time en secondes
  posBackGroundImg += speed * dt; // déplace le fond vers le bas

  // Hauteur du fond pour le loop
  const mapHeight = map.clientHeight;
  // Réinitialise quand on a scrollé d'une hauteur complète (boucle infinie)
  if (posBackGroundImg >= mapHeight) {
    posBackGroundImg -= mapHeight;
  }

  // Applique la nouvelle position
  map.style.backgroundPosition = `center ${posBackGroundImg}px`;
  // Retourne la nouvelle position pour la prochaine frame
  return posBackGroundImg;
}
