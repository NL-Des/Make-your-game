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
      } else {
        popup.classList.add("hidden");
        popup.classList.remove("visible");
      }
    }
  });
}
