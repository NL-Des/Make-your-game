let posMySpaceShip = null;
export let keys = {left: false, right: false, space: false};

export function initMoveSpaceShip(map) {
  // on verifie que le vaisseau a été crée
  const mySpaceShip = document.querySelector(".my-spaceship");
  if (!mySpaceShip) return;
  // on recupere la position du vaisseau
  posMySpaceShip = parseFloat(mySpaceShip.style.left);

  // on recupere l'evenement sur une touche gauche ou droite quand on appuie
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      // on annule l'effet par defaut de la touche
      event.preventDefault();
      keys.left = true;
    }
    if (event.key === "ArrowRight") {
      // on annule l'effet par defaut de la touche
      event.preventDefault();
      keys.right = true;
    }
  });

  // on recupere l'evenement sur une touche gauche ou droite quand on appuie
  document.addEventListener("keyup", function (event) {
    if (event.key === "ArrowLeft") {
      keys.left = false;
    }
    if (event.key === "ArrowRight") {
      keys.right = false;
    }
  });
}

// on deplace le vaisseau en verififant si une touche est activée
export function updateMoveSpaceShip(map) {
  const mySpaceShip = document.querySelector(".my-spaceship");
  if (!mySpaceShip) return;

  // deplacement en pixel (relancer par requestAnimationFrame toute les 16ms (60 fois par seconde))
  const step = 5;
  // mySpaceShip.offsetWidth => recupere la largeur reel de mySpaceShip (methode native)
  const maxLeft = map.clientWidth - mySpaceShip.offsetWidth;

  if (keys.left && posMySpaceShip - step >= 0) {
    posMySpaceShip = posMySpaceShip - step;
  }

  if (keys.right && posMySpaceShip + step <= maxLeft) {
    posMySpaceShip = posMySpaceShip + step;
  }

  mySpaceShip.style.left = posMySpaceShip + "px";
  return mySpaceShip;
}
