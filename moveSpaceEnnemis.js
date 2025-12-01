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
    const timeToStep = 3000;

    let time = Date.now();
    let direction = 1 // Positif à droite(1), négatif à gauche(-1).

    // Boucle de déplacement automatisée.
    for (let i = 0; numberOfEnemies !== 0; i++) {
        // Si il s'est passé plus de trois secondes depuis le dernier "time".
            // Réinitialisation du "time".
            // Déclenchement du déplacenement

                // Si l'ennemi le plus à droite touche le bord de la map, on descend d'une ligne.

                // Si l'ennemi le plus à gauche touche le bord de la map, on descend d'une ligne.

        // Else Si "direction" Positif.
            // Déplacement à droite.
        //
    }
}