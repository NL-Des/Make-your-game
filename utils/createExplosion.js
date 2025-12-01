export function createExplosion(map, enemyRect, mapRect) {
  if (!enemyRect || !mapRect) return;

  const explosion = document.createElement("img");
  explosion.src = "./img/explosion.png";
  explosion.alt = "explosion";
  explosion.className = "explosion";
  explosion.style.position = "absolute";
  explosion.style.width = "60px";
  explosion.style.height = "60px";
  explosion.style.top = enemyRect.top - mapRect.top.posY + "px";
  explosion.style.left = enemyRect.left - mapRect.left + "px";

  map.appendChild(explosion);
  setTimeout(() => {
    explosion.remove();
  }, 300);
}
