export function initMoveEnnemy(map) {
    const mySquadronOfEnnemy = document.querySelectorAll(".enemy-spaceship");
    if (!mySquadronOfEnnemy.length) return console.warn("Aucun vaisseau ennemi trouvé");
}

const step = 50;           // déplacement horizontal
const stepDown = 30;       // déplacement vertical
const timeToMove = 0.5;    // 0.5 secondes (car dt est en secondes)
let timeSinceLastMove = 0;
let direction = true;         // true = droite, false = gauche

export function MoveEnnemy(map, dt) {
    timeSinceLastMove += dt;

    // Si nous sommes pas au-dessus du délais, en attente.
    if (timeSinceLastMove < timeToMove) return;

    // Réinitialisation du compteur après le mouvement
    timeSinceLastMove = 0;

    const mySquadronOfEnnemy = document.querySelectorAll(".enemy-spaceship");

    //posEnemySpaceShip = parseFloat(mySquadronOfEnnemy.style.left);
    //const maxLeft = map.clientWidth - mySquadronOfEnnemy.offsetWidth;

    let touchBorder = false;

// Détection de la position des ennemis.
    mySquadronOfEnnemy.forEach(enemy => {
        const rect = enemy.getBoundingClientRect();
        const mapRect = map.getBoundingClientRect();
        
        // Détection/Vérification des bords de la map
        if (rect.right > mapRect.right - (enemy.offsetWidth/2) || rect.left < mapRect.left + (enemy.offsetWidth/2)) {
            touchBorder = true;
        }
    });

    // Saut de ligne vers le bas quand les ennemis rencontrent le bord de la map.
    if(touchBorder) {
        mySquadronOfEnnemy.forEach(enemy => {
            enemy.style.top = (enemy.offsetTop + stepDown) + "px";
        })
        direction === true ? direction = false : direction = true;
    }

    // Mouvement perpétuel des ennemis.
    if (direction) { // Si positif, va à droite.
        mySquadronOfEnnemy.forEach(enemy => {
            enemy.style.left = (enemy.offsetLeft + step) + "px";
        })

    } else if (!direction) { // Négatif, va à gauche.
        mySquadronOfEnnemy.forEach(enemy => {
            enemy.style.left = (enemy.offsetLeft - step) + "px";
        })
    }
}