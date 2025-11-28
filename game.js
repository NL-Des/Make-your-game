import {scrollBackGround} from "./utils/scrollBackGround.js";
import {createElementGame} from "./utils/createElementGame.js";

const map = document.querySelector(".game");
let lastTime = performance.now();

if (map) {
  createElementGame(map);
  // Gestion des touches
  document.addEventListener("keydown", function (event) {
    const mySpaceShip = document.querySelector(".my-spaceship");
    const step = 10;

    const currentLeft =
      parseFloat(mySpaceShip.style.left) || map.clientWidth / 2;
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
}

function gameLoop(now) {
  const dt = (now - lastTime) / 1000;
  lastTime = now;

  scrollBackGround(now, map, lastTime - dt * 1000);

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
