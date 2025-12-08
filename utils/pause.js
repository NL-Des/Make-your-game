import {inGameDisplay} from "./inGameDisplay.js";

export function pause(state, gameStartedRef) {
  document.addEventListener("keydown", (e) => {
    if (e.code === "Enter" || e.key === "Enter") {
      // Vérifie que le jeu a commencé
      if (!gameStartedRef.started) return;
      
      state.gamePaused = !state.gamePaused;
      const popup = document.getElementById("pause-popup");
      
      if (state.gamePaused) {
        popup.classList.remove("hidden");
        popup.classList.add("visible");
        inGameDisplay.pause();
      } else {
        popup.classList.add("hidden");
        popup.classList.remove("visible");
        inGameDisplay.resume();
      }
    }
  });
  document.getElementById("resume-btn").addEventListener("click", () => {
    state.gamePaused = false;
    document.getElementById("pause-popup").classList.add("hidden");
    document.getElementById("pause-popup").classList.remove("visible");
    inGameDisplay.resume();
  });

  // Bouton Restart (depuis pause)
  document.getElementById("restart-btn-pause").addEventListener("click", () => {
    location.reload();
  });
}
