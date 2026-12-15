
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

function rect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}
function pixel(x, y, color) {
    rect(x, y, 5, 5, color)
}
let GrassyPlainsBG = "rgb(69, 201, 21)"
let SwampyForestBG = 'rgba(29, 54, 19, 0.32)'

SprLocateX = 600
SprLocateY = 400
let keys = {};
document.addEventListener("keydown", function(event) {
    keys[event.key.toLowerCase()] = true;
});

document.addEventListener("keyup", function(event) {
    keys[event.key.toLowerCase()] = false;
});
let lastMoveTime = 0;
let moveDelay = 100; // milliseconds

pos = 1.1;
let lastDirection = ''
function gameLoop() {
    rect(0, 0, 5000, 5000, GrassyPlainsBG);
    if (Date.now() - lastMoveTime >= moveDelay) {


        if (keys["a"]) {
            if (lastDirection !== "a") {
                pos = 3.1;
            }
            lastDirection = "a";
            SprLocateX -= 2;
            pos = Math.round((pos + 0.1) * 10) / 10;
            if (pos > 3.4) {
                pos = 3.1;
            }
        }

        else if (keys["d"]) {
            if (lastDirection !== "d") {
                pos = 1.1;
            }
            lastDirection = "d";
            SprLocateX += 2;
            pos = 1.1;
        }
        else if (keys["s"]) {
            if (lastDirection !== "s") {
                pos = 1.1;
            }
            lastDirection = "s";
            SprLocateY += 2;
            pos = Math.round((pos + 0.1) * 10) / 10;
            if (pos > 1.4) {
                pos = 1.1;
            }
        }
        else if (keys["w"]) {
            if (lastDirection !== "w") {
                pos = 2.1;
            }
            lastDirection = "w";
            SprLocateY -= 2;
            pos = Math.round((pos + 0.1) * 10) / 10;

            if (pos > 2.4 || pos < 2.0) {
                pos = 2.1;
            }
        }

        lastMoveTime = Date.now();
    }
    MainSprite1(SprLocateX, SprLocateY, pos);
    requestAnimationFrame(gameLoop);
}

gameLoop();