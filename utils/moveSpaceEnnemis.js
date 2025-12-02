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
    
    let touchBorder = false;

    // Détection de la position des ennemis.
    mySquadronOfEnnemy.forEach(enemy => {
        const rect = enemy.getBoundingClientRect();
        
        // Détection/Vérification des bords.
        if (rect.right >= window.innerWidth || rect.left <= 0) {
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

    //posEnemySpaceShip = parseFloat(mySpaceShip.style.left);
    //const maxLeft = map.clientWidth - mySpaceShip.offsetWidth;

    // Mouvement perpétuel des ennemis.
    if (direction) { // Si positif, va à droite.
        mySquadronOfEnnemy.forEach(enemy => {
            enemy.style.left = (enemy.offsetLeft + step) + "px";
        })
/*     if (direction && posEnemySpaceShip - step >= 0) {
        posEnemySpaceShip = posEnemySpaceShip - step;
    } */
    } else if (!direction) { // Négatif, va à gauche.
        mySquadronOfEnnemy.forEach(enemy => {
            enemy.style.left = (enemy.offsetLeft - step) + "px";
        })
/*         if (!direction && posEnemySpaceShip + step <= maxLeft) {
            posEnemySpaceShip = posEnemySpaceShip + step;
        } */
    }
//mySpaceShip.style.left = posEnemySpaceShip + "px";
}