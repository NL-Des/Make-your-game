import {numberOfEnemies} from "./createElementGame.js";
import {inGameDisplay} from "./inGameDisplay.js";

export let gameRunning = true;

// Affichage popup game over
export function endGame() {
  gameRunning = false;
 // Affichage du Game Over avec score et temps
  const popup = document.getElementById('defeat-popup');
  if (popup) {
    popup.innerHTML = `
      <div class="game-over-content">
        <h1>GAME OVER</h1>
        <p>Score: ${inGameDisplay.currentScore}</p>
        <p>Time: ${inGameDisplay.gameDuration}s</p>
        <button id="restart-btn">Restart</button>
      </div>
    `;
    popup.classList.remove("hidden");
    popup.classList.add("visible");

    const restartBtn = document.getElementById("restart-btn");
    restartBtn.addEventListener("click", () => {
      location.reload();
    });
  }
}

// Affichage popup victoire si nombre d'ennemi = 0
export function checkVictory() {
  if (numberOfEnemies <= 0) {
    gameRunning = false;

    const popup = document.getElementById('victory-popup');
    if (popup) {
      popup.innerHTML = `
        <div class="game-over-content">
          <h1>👾 YOU WIN ! </h1>
          <p>Score: ${inGameDisplay.currentScore}</p>
          <p>Time: ${inGameDisplay.gameDuration}s</p>
          <button id="restart-btn">Restart</button>
        </div>
      `;
      popup.classList.remove("hidden");
      popup.classList.add("visible");

      const restartBtn = document.getElementById("restart-btn");
      restartBtn.addEventListener("click", () => {
        location.reload();
      });
    }
  }
}
