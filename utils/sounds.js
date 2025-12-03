class SoundManager {
  constructor() {
    this.sounds = {
      laser: new Audio("../sounds/laser.mp3"),
      explosion: new Audio("../sounds/explosion.mp3"),
      background: new Audio("../sounds/background.mp3"),
    };

    // Configuration de la musique de fond
    this.sounds.background.loop = true; // Boucle infinie
    this.sounds.background.volume = 0.3; // Volume 30%
    this.sounds.background.preload = "auto"; // Précharger

    // Volume des effets
    this.sounds.laser.volume = 0.4;
    this.sounds.explosion.volume = 0.6;

    this.musicStarted = false; // Flag pour éviter les doubles lancements
  }

  // Jouer un effet sonore
  play(soundName) {
    if (this.sounds[soundName] && soundName !== "background") {
      const sound = this.sounds[soundName].cloneNode(); // clone pour jouer plusieur son en meme temp
      sound.play().catch((err) => console.log("Erreur audio:", err)); // catch pour attraper une erreur si elle existe
    }
  }

  // Démarrer la musique de fond
  playBackground() {
    if (!this.musicStarted) {
      this.sounds.background
        .play()
        .then(() => {
          this.musicStarted = true;
          console.log("🎵 Musique démarrée");
        })
        .catch((err) => console.log("Erreur musique:", err));
    }
  }

  // Arrêter la musique
  /*   stopBackground() {
    this.sounds.background.pause();
    this.sounds.background.currentTime = 0;
    this.musicStarted = false;
  } */

  // Mettre en pause (sans reset)
  pauseBackground() {
    this.sounds.background.pause();
  }

  // Reprendre
  resumeBackground() {
    if (this.musicStarted) {
      this.sounds.background.play();
    }
  }

  // Changer le volume
  /*   setVolume(soundName, volume) {
    if (this.sounds[soundName]) {
      this.sounds[soundName].volume = volume; // 0.0 à 1.0
    }
  } */
}

export const soundManager = new SoundManager();
