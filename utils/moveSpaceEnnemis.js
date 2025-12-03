export function initMoveEnnemy(map) {
    const mySquadronOfEnnemy = document.querySelectorAll(".enemy-spaceship");
    if (!mySquadronOfEnnemy.length) return console.warn("Aucun vaisseau ennemi trouvé");
}

const speed = 50;         // déplacement horizontal en px/s
const stepDown = 30;       // déplacement vertical en px
let direction = true;      // true = droite, false = gauche

export function MoveEnnemy(map, dt) {
    const mySquadronOfEnnemy = document.querySelectorAll(".enemy-spaceship");
    let touchBorder = false;

    // Détection de la position des ennemis dans la map.
    mySquadronOfEnnemy.forEach(enemy => {
        const rect = enemy.getBoundingClientRect();
        const mapRect = map.getBoundingClientRect();
        
        // Détection des bords de la map.
        if (rect.left <= mapRect.left || rect.right >= mapRect.right) {
            touchBorder = true;
        }
    });

    // Saut de ligne quand le bord de la map est touché.
    if(touchBorder) {
        mySquadronOfEnnemy.forEach(enemy => {
            enemy.style.top = (enemy.offsetTop + stepDown) + "px"; // Saut de ligne
            enemy.style.left = (enemy.offsetLeft + 1 * (direction ? -1 : 1)) + "px"; // Décalage d'un pixel pour éviter que sa reste collé.
        });
        direction = !direction;
    }

    // Mouvement visuellement permanent.
    const displacement = speed * dt * (direction ? 1 : -1);
    
    mySquadronOfEnnemy.forEach(enemy => {
        enemy.style.left = (enemy.offsetLeft + displacement) + "px";
    });
}