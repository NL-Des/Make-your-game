// Création d'un modèle d'objet
export class InGameDisplay {
    // constructor = méthode spéciale qui s'exécute automatiquement lorsqu'on crée un nouvel objet avec new InGameDisplay()
    // parent = document.body : paramètre par défaut. Si on ne passe rien, parent sera document.body (le <body> de la page)
    // Le constructeur sert à initialiser l'objet, créer ses variables et éléments DOM.
  constructor(parent = document.body) {
    // Créer le conteneur pour le timer
    this.timer = document.createElement("div"); // this fait référence à l'objet courant (ici l'instance de InGameDisplay)
    this.timer.id = "timer";
    parent.appendChild(this.timer); // On ajoute le div au parent fourni

    this.startTime = null; // startTime : servira à stocker le moment où le jeu commence (horodatage de départ)
    this.gameDuration = 0; // gameDuration : servira à stocker le temps écoulé depuis le début du jeu.

    this.livesContainer = document.createElement("div");
    this.livesContainer.id = "lives";
    parent.appendChild(this.livesContainer);

    this.maxLives = 3;
    this.currentLives = 3;

    // Paths vers tes images
    this.heartFull = "/img/coeur.png";
    this.heartEmpty = "/img/coeurVide.png";

    this.renderLives();
  }

  // enregistre le moment exact où le jeu commence
  start() {
    this.startTime = performance.now();
  }

  // méthode qu'on appelle à chaque frame pour mettre à jour le timer
  update(currentTime) {
    if (this.startTime !== null) {
      this.gameDuration = ((currentTime - this.startTime) / 1000).toFixed(1);
      this.timer.textContent = `Time : ${this.gameDuration}s`;
    }
  }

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


  loseLife() {
    if (this.currentLives > 0) {
      this.currentLives--;
      this.renderLives();
    }
  }

  isDead() {
    return this.currentLives <= 0;
  }
}
