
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
function MainSprite1(x, y, position){ //The Nameless One, AKA MainSprite1
    if (position === 1.1) {

        rect(x-30, y, 45, 5, "black")
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+5, 45, 10, 'rgb(61, 29, 6)') //MainSprite1 Base
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+15, 10, 5, 'rgb(96, 50, 17)') //MainSprite1 Facial Details
        rect(x, y+10, 15, 5, 'rgb(77, 40, 14)')
        rect(x-10, y+10, 10, 5, "rgb(250, 190, 86)")
        rect(x-30, y+10, 20, 5, 'rgb(77, 40, 14)')
        rect(x-25, y+20, 15, 5, "black")
        rect(x-5, y+20, 15, 5, "black")

        rect(x-30, y+35, 10, 5) //Neck/Body
        rect(x+5, y+35, 10, 5)
        rect(x-35, y+40, 5, 40, "black")
        rect(x+15, y+40, 5, 40,"black")
        rect(x-30, y+40, 45, 40, 'rgb(49, 91, 59)')
        rect(x-30, y+55, 45, 20, 'rgb(39, 80, 49)')
        rect(x-30, y+65, 45, 5, 'rgb(67, 44, 7)')
        rect(x-30, y+75, 45, 5, 'rgb(37, 70, 45)')
        rect(x-30, y+50, 10, 5, 'rgb(39, 80, 49)')
        rect(x-10, y+55, 10, 5, 'rgb(49, 91, 59)')
        rect(x-40, y+40, 5, 5, "black") //Left Arm
        rect(x-45, y+45, 5, 40, 'black')
        rect(x-40, y+45, 5, 40, 'rgb(250, 190, 86)')
        rect(x-40, y+45, 5, 15, 'rgb(49, 91, 59)')
        pixel(x-40, y+85, 'black')
        rect(x+20, y+40, 5, 5, "black") //Right Arm
        rect(x+25, y+45, 5, 40, "black")
        pixel(x+20, y+85, "black")
        rect(x+20, y+45, 5, 40, 'rgb(250, 190, 86)')
        rect(x+20, y+45, 5, 15, 'rgb(49, 91, 59)')
        rect(x-35, y+80, 55, 5, 'black') //Legs
        rect(x-35, y+85, 5, 35, 'black')
        rect(x+15, y+85, 5, 35, 'black')
        rect(x-30, y+85, 20, 30, 'rgb(57, 51, 46)')
        rect(x-10, y+85, 5, 30, 'black')
        rect(x-5, y+85, 20, 30, 'rgb(57, 51, 46)')
        rect(x-30, y+100, 20, 15, 'rgb(50, 44, 39)')
        rect(x-5, y+100, 20, 15, 'rgb(50, 44, 39)')
        pixel(x-30, y+95, 'rgb(50, 44, 39)')
        pixel(x-5, y+95, 'rgb(50, 44, 39)')
        rect(x-35, y+115, 55, 5, 'black')
    }
}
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
function gameLoop() { //All code making functions (Sprites, Items, BGs) should go in this function
    rect(0, 0, 5000, 5000, GrassyPlainsBG)
    MainSprite1(SprLocateX, SprLocateY, 1.1)
    if (Date.now() - lastMoveTime >= moveDelay) {
    if (keys["w"]) {
        SprLocateY -= 2.5;
    }

    if (keys["s"]) {
        SprLocateY += 2.5;
    }

    if (keys["a"]) {
        SprLocateX -= 2.5;
    }

    if (keys["d"]) {
        SprLocateX += 2.5;
    }
    lastMoveTime = Date.now();
}

    requestAnimationFrame(gameLoop)
}
gameLoop()