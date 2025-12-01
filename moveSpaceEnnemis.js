export function initMoveEnnemy(map) {
    // On vérifie que le vaisseau existe.
    const mySquadronOfEnnemy = document.querySelectorAll(".enemy-spaceship");
    if (!mySquadronOfEnnemy) return;

    const posMySquadronOfEnnemy = parseFloat(computedStyleMap(mySquadronOfEnnemy).left);
}

export function MoveEnnemy(map) {
    const mySquadronOfEnnemy = document.querySelectorAll(".enemy-spaceship");
    if (!mySquadronOfEnnemy) return;

    // Déplacement en pixel toutes les trois secondes.
    const step = 50;
    const timeToMove = 3000;
    
    let time = Date.now();
    let direction = 1; // Positif à droite(1), négatif à gauche(-1).
    let stepDow = 0;
    
    // Boucle de déplacement automatisée.
    for (let i = 0; numberOfEnemies !== 0; i++) {
        // Si il s'est passé plus de trois secondes depuis le dernier "time".
        let testTime = Date.now();
        if((testTime = Date.now()) > (time+timeToMove))
            time = Date.now() // Réinitialisation du "time".

            // Déclenchement du déplacement

                // Else Si l'ennemi le plus à droite touche le bord de la map, on descend d'une ligne.
                    // direction = -1
                    if (posMySquadronOfEnnemy > window.innerWidth - posMySquadronOfEnnemy.offsetWidth || posMySquadronOfEnnemy < 0) {
                        direction = -1;
                        stepDow = -30;
                    }

                // Else Si l'ennemi le plus à gauche touche le bord de la map, on descend d'une ligne.
                    // direction = 1
                    if (posMySquadronOfEnnemy > window.innerWidth - posMySquadronOfEnnemy.offsetWidth || posMySquadronOfEnnemy < 0) {
                        direction = 1;
                        stepDow = -30;
                    }
                // Si "direction" Négatif. Déplacement à gauche. // Si "direction" Positif. Déplacement à droite.
                posMySquadronOfEnnemy += direction ? step : -step;
    }
}