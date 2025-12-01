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
}
