export function initMoveEnnemy(map) {
    const mySquadronOfEnnemy = document.querySelectorAll(".enemy-spaceship");
    if (!mySquadronOfEnnemy.length) return console.warn("Aucun vaisseau ennemi trouvé");
}

const step = 50;           // déplacement horizontal
const stepDown = 30;       // déplacement vertical
const timeToMove = 0.5;    // 0.5 secondes (car dt est en secondes)
let timeSinceLastMove = 0;
let direction = 1;         // 1 = droite, -1 = gauche

export function MoveEnnemy(map, dt) {
    timeSinceLastMove += dt;

    // Si
    if (timeSinceLastMove < timeToMove) return;

    // ✅ Réinitialiser le compteur après le mouvement
    timeSinceLastMove = 0;

    const mySquadronOfEnnemy = document.querySelectorAll(".enemy-spaceship");
    if (!mySquadronOfEnnemy.length) return;

    let touchBorder = false;

    mySquadronOfEnnemy.forEach(enemy => {
        const posX = enemy.offsetLeft;
        if (posX + enemy.offsetWidth >= window.innerWidth || posX <= 0) {
            touchBorder = true;
        }
    });

    if (touchBorder) {
        mySquadronOfEnnemy.forEach(enemy => {
            enemy.style.top = (enemy.offsetTop + stepDown) + "px";
            
            if (enemy.offsetTop + enemy.offsetHeight >= window.innerHeight) {
                console.log("Game Over!");
            }
        });
        direction *= -1;
    } else {
        mySquadronOfEnnemy.forEach(enemy => {
            enemy.style.left = (enemy.offsetLeft + step * direction) + "px";
        });
    }
}