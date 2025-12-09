import {endGame} from "./victoryOrDefeat.js";

// Création d'un modèle d'objet
export class InGameDisplay {
  // constructor = méthode spéciale qui s'exécute automatiquement lorsqu'on crée un nouvel objet avec new InGameDisplay()
  // parent = document.body : paramètre par défaut. Si on ne passe rien, parent sera document.body (le <body> de la page)
  // Le constructeur sert à initialiser l'objet, créer ses variables et éléments DOM.
  constructor(parent = document.querySelector(".stats")) {
    // Créer le conteneur pour le timer
    this.timer = document.createElement("div"); // this fait référence à l'objet courant (ici l'instance de InGameDisplay)
    this.timer.id = "timer";
    this.timer.textContent = "Time : 0.0s";
    parent.appendChild(this.timer); // On ajoute le div au parent fourni

    this.startTime = null; // startTime : servira à stocker le moment où le jeu commence (horodatage de départ)
    this.gameDuration = 0; // gameDuration : servira à stocker le temps écoulé depuis le début du jeu.

    this.pausedTime = 0;
    this.pauseStartTime = null;

    // Création du conteneur pour afficher les vies
    this.livesContainer = document.createElement("div");
    this.livesContainer.id = "lives";
    parent.appendChild(this.livesContainer);

    this.maxLives = 3;
    this.currentLives = 3;

    this.heartFull = "/img/coeur.png";
    this.heartEmpty = "/img/coeurVide.png";

    this.renderLives();

    // Création du conteneur pour afficher le score
    this.score = document.createElement("div");
    this.score.id = "score";
    this.score.textContent = "Score : 0";
    parent.appendChild(this.score);

    this.currentScore = 0;
  }

  // enregistre le moment exact où le jeu commence
  start() {
    this.startTime = performance.now();
  }

  pause() {
    if (this.pauseStartTime === null) {
      this.pauseStartTime = performance.now();
    }
  }

  resume() {
    if (this.pauseStartTime !== null) {
      this.pausedTime += performance.now() - this.pauseStartTime;
      this.pauseStartTime = null;
    }
  }

  // méthode qu'on appelle à chaque frame pour mettre à jour le timer
  update(currentTime) {
    if (this.startTime !== null) {
      this.gameDuration = (
        (currentTime - this.startTime - this.pausedTime) /
        1000
      ).toFixed(1);
      this.timer.textContent = `Time : ${this.gameDuration}s`;
    }
  }

  // Affichage des coeurs
  renderLives() {
    this.livesContainer.innerHTML = "";

    for (let i = 0; i < this.maxLives; i++) {
      const heart = document.createElement("img");
      if (i < this.currentLives) {
        heart.src = this.heartFull;
        heart.classList.add("heart-full");
      } else {
        heart.src = this.heartEmpty;
        heart.classList.add("heart-empty");
      }
      this.livesContainer.appendChild(heart);
    }
  }

  // Perte d'une vie
  loseLife() {
    if (this.currentLives > 0) {
      this.currentLives--;
      this.renderLives();
    }
  }

  // Perdu si on arrive à 0 coeur
  isDead() {
    return this.currentLives <= 0;
  }

  // Affichage du score à jour
  renderScore() {
    this.score.textContent = "Score : " + this.currentScore;
  }

  // Ajout du nombre de point au currentScore
  addScore(points) {
    this.currentScore += points;
    this.renderScore();
  }
}

const statsContainer = document.querySelector(".stats");
export const inGameDisplay = new InGameDisplay(statsContainer);

// Test de la disparition des coeurs
document.addEventListener("keydown", (e) => {
  console.log("Touche pressée :", e.key);
  if (e.key.toLowerCase() === "l") {
    onEnemyDestroyed();
  }
});

// Test de la disparition des coeurs + game over
export function onEnemyDestroyed() {
  inGameDisplay.loseLife();

  if (inGameDisplay.isDead()) {
    const popup = document.getElementById("defeat-popup");
    if (popup) {
      popup.classList.remove("hidden");
      popup.classList.add("visible");
    }
    endGame();
  }
}
