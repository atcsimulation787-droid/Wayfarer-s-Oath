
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
let activeBG = GrassyPlainsBG
SprLocateX = 600
SprLocateY = 200
let keys = {};
document.addEventListener("keydown", function(event) {
    keys[event.key.toLowerCase()] = true;
});

document.addEventListener("keyup", function(event) {
    keys[event.key.toLowerCase()] = false;
});
let lastMoveTime = 0;
let moveDelay = 100; // milliseconds
let stepStone = new Audio("audio/step-stone_p-1_12bit.wav");
stepStone.volume = 1;
let forestAmbience = new Audio("audio/freesound_community-forest-ambiance-30746.mp3");
forestAmbience.loop = true;
forestAmbience.volume = 1;
pos = 1.1;
speed = 2
let lastDirection = ''
function gameLoop() {
    rect(0, 0, 5000, 5000, GrassyPlainsBG);
    if (Date.now() - lastMoveTime >= moveDelay) {
        moving = false;
        if (keys["shift"]) {
            speed = 4
        }
        else {
            speed = 2
        }

        if (keys["a"]) {
            moving = true;
            if (lastDirection !== "a") {
                pos = 3.1;
            }
            lastDirection = "a";
            SprLocateX -= speed;
            pos = Math.round((pos + 0.1) * 10) / 10;
            if (pos > 3.4) {
                pos = 3.1;
            }
        }

        else if (keys["d"]) {
            moving = true;
            if (lastDirection !== "d") {
                pos = 4.1;
            }
            lastDirection = "d";
            SprLocateX += speed;
            pos = Math.round((pos + 0.1) * 10) / 10
            if (pos > 4.4) {
                pos = 4.1;
            }
        }
        else if (keys["s"]) {
            moving = true;
            if (lastDirection !== "s") {
                pos = 1.1;
            }
            lastDirection = "s";
            SprLocateY += speed;
            pos = Math.round((pos + 0.1) * 10) / 10;
            if (pos > 1.4) {
                pos = 1.1;
            }
        }
        else if (keys["w"]) {
            moving = true;
            if (lastDirection !== "w") {
                pos = 2.1;
            }
            lastDirection = "w";
            SprLocateY -= speed;
            pos = Math.round((pos + 0.1) * 10) / 10;

            if (pos > 2.4 || pos < 2.0) {
                pos = 2.1;
            }
        }
        if (moving) {
            stepStone.play();
        }
        if (forestAmbience.paused) {
        forestAmbience.play();
    }
        lastMoveTime = Date.now();
    }
    grassyBG(0, 0)

    MainSprite1(SprLocateX, SprLocateY, pos);

    campsiteBase(600, 450)
    medRock(700, 350)
    medRock(265, 575)
    medRock(200, 200)
    medRock(1075, 500)
    tree1(200, 400)
    tree1(315, 255)
    tree1(100, 45)
    tree1(800, 150)
    tree1(1125, 215)
    tree1(1025, 350)
    tree1(900, 450)
    requestAnimationFrame(gameLoop);
}

gameLoop();