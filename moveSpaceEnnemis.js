export function initMoveEnnemy(map) {
    // On vérifie que les vaisseaux existent.
    const mySquadronOfEnnemy = document.querySelectorAll(".enemy-spaceship");
    if (!mySquadronOfEnnemy) return;

    const posMySquadronOfEnnemy = parseFloat(computedStyleMap(mySquadronOfEnnemy).left);
}

export function MoveEnnemy(map) {
    const mySquadronOfEnnemy = document.querySelectorAll(".enemy-spaceship");
    if (!mySquadronOfEnnemy.length) return;

    const step = 50;       // déplacement horizontal
    const stepDown = 30;   // déplacement vertical
    const timeToMove = 500;

    let direction = 1; // 1 = droite, -1 = gauche

    setInterval(() => {
        let touchBorder = false;

        // Vérifier si un ennemi touche un bord
        mySquadronOfEnnemy.forEach(enemy => {
            const posX = enemy.offsetLeft;
            if (posX + enemy.offsetWidth >= window.innerWidth || posX <= 0) {
                touchBorder = true;
            }
        });

    // Si les ennemis touchent le bas de la map.
    mySquadronOfEnnemy.forEach(enemy => {
        if (enemy.offsetTop + enemy.offsetHeight >= window.innerHeight) {
            clearInterval(intervalId);
            alert("Game Over!");
        }
    });

        if (touchBorder) {
            // Descendre d'une ligne et inverser la direction
            mySquadronOfEnnemy.forEach(enemy => {
                enemy.style.top = (enemy.offsetTop + stepDown) + "px";
            });
            direction *= -1;
        } else {
            // Déplacement horizontal
            mySquadronOfEnnemy.forEach(enemy => {
                enemy.style.left = (enemy.offsetLeft + step * direction) + "px";
            });
        }
    }, timeToMove);
}