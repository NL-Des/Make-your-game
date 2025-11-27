const map = document.querySelector(".game");
if (map) {
  const imgEnemySpaceShips = document.createElement("img");
  imgEnemySpaceShips.src = "./img/Nano Banana-2025-11-26-11_02_35 (1).png";
  imgEnemySpaceShips.alt = "enemy spaceship";
  imgEnemySpaceShips.className = "enemy-spaceship";
  map.appendChild(imgEnemySpaceShips);

  const imgSpaceShip = document.createElement("img");
  imgSpaceShip.src = "./img/Nano Banana-2025-11-26-10_58_56 (1).png";
  imgSpaceShip.alt = "my spaceship";
  imgSpaceShip.className = "my-spaceship";
  map.appendChild(imgSpaceShip);

  // Scroll infini du fond
  let posBackGroundImg = 0; // position verticale du fond (px)
  const speed = 70; // vitesse en px/s
  let lastTime = performance.now(); //méthode qui retourne un timestamp haute précision en millisecondes depuis le chargement de la page

  function scrollBackground(now) {
    const dt = (now - lastTime) / 1000; // delta time en secondes
    lastTime = now;
    posBackGroundImg += speed * dt; // déplace le fond vers le bas

    // Hauteur du fond pour le loop
    const backGroundImgHeight = map.clientHeight;
    if (posBackGroundImg >= backGroundImgHeight)
      posBackGroundImg -= backGroundImgHeight;

    // Réinitialise quand on a scrollé d'une hauteur complète (boucle infinie)
    if (posBackGroundImg >= backGroundImgHeight) {
      posBackGroundImg -= backGroundImgHeight;
    }

    // Applique la nouvelle position
    map.style.backgroundPosition = `center ${posBackGroundImg}px`;
    requestAnimationFrame(scrollBackground);
  }

  requestAnimationFrame(scrollBackground);
}

document.addEventListener("keydown", function (event) {
  const mySpaceShip = document.querySelector(".my-spaceship");
  const map = this.querySelector(".game");
  const step = 10;

  const currentLeft = parseInt(mySpaceShip.style.left, 10) || 0;

  const maxLeft = map.clientWidth - mySpaceShip.offsetWidth;

  if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
  }

  switch (event.key) {
    case "ArrowLeft":
      if (currentLeft - step >= 0) {
        mySpaceShip.style.left = `${currentLeft - step}px`;
      }
      break;
    case "ArrowRight":
      if (currentLeft + step <= maxLeft) {
        mySpaceShip.style.left = `${currentLeft + step}px`;
      }
      break;
  }
});
