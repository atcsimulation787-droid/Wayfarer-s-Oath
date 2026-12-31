function MainSprite1(x, y, position){ //The Nameless One, AKA MainSprite1
    playerHBoxLf = x-35
    playerHBoxRg = x+20
    playerHBoxDw = y+120
    playerHBoxUp = y
    if (position === 1.1) { 
        //The Sword
        rect(x, y+40, 15, 15, 'rgb(143, 142, 142)')
        rect(x+5, y+35, 15, 15, 'rgb(143, 142, 142)')
        rect(x+10, y+30, 15, 15, 'rgb(143, 142, 142)')
        rect(x+25, y+15, 15, 15, 'rgb(143, 142, 142)')
        pixel(x+10, y+40, 'rgb(255, 254, 254)')
        pixel(x+15, y+35, 'rgb(255, 254, 254)')
        rect(x+20, y+25, 10, 10, 'rgb(104, 71, 11)')
        pixel(x+30, y+20, 'rgb(255, 254, 254)')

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
    else if (position === 1.2) {
//The Sword
        rect(x, y+40, 15, 15, 'rgb(143, 142, 142)')
        rect(x+5, y+35, 15, 15, 'rgb(143, 142, 142)')
        rect(x+10, y+30, 15, 15, 'rgb(143, 142, 142)')
        rect(x+25, y+15, 15, 15, 'rgb(143, 142, 142)')
        pixel(x+10, y+40, 'rgb(255, 254, 254)')
        pixel(x+15, y+35, 'rgb(255, 254, 254)')
        rect(x+20, y+25, 10, 10, 'rgb(104, 71, 11)')
        pixel(x+30, y+20, 'rgb(255, 254, 254)')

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
        rect(x-35, y+85, 5, 34, 'black') //Right Leg
        rect(x+15, y+85, 5, 30, 'black') //Left Leg
        rect(x-30, y+85, 20, 30, 'rgb(57, 51, 46)') //Right Leg
        rect(x-10, y+85, 5, 30, 'black')
        rect(x-5, y+85, 20, 20, 'rgb(57, 51, 46)') //Left Leg
        rect(x-30, y+100, 20, 15, 'rgb(50, 44, 39)') //Right Leg
        rect(x-5, y+100, 20, 10, 'rgb(50, 44, 39)') //Left Leg
        pixel(x-30, y+95, 'rgb(50, 44, 39)') //Right Leg
        pixel(x-5, y+95, 'rgb(50, 44, 39)') //Left Leg
        rect(x-35, y+115, 30, 5, 'black')
        rect(x-5, y+110, 25, 5, 'black')
    }
    else if (position === 1.3) {
//The Sword
        rect(x, y+40, 15, 15, 'rgb(143, 142, 142)')
        rect(x+5, y+35, 15, 15, 'rgb(143, 142, 142)')
        rect(x+10, y+30, 15, 15, 'rgb(143, 142, 142)')
        rect(x+25, y+15, 15, 15, 'rgb(143, 142, 142)')
        pixel(x+10, y+40, 'rgb(255, 254, 254)')
        pixel(x+15, y+35, 'rgb(255, 254, 254)')
        rect(x+20, y+25, 10, 10, 'rgb(104, 71, 11)')
        pixel(x+30, y+20, 'rgb(255, 254, 254)')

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
    else if (position === 1.4) {
        //The Sword
        rect(x, y+40, 15, 15, 'rgb(143, 142, 142)')
        rect(x+5, y+35, 15, 15, 'rgb(143, 142, 142)')
        rect(x+10, y+30, 15, 15, 'rgb(143, 142, 142)')
        rect(x+25, y+15, 15, 15, 'rgb(143, 142, 142)')
        pixel(x+10, y+40, 'rgb(255, 254, 254)')
        pixel(x+15, y+35, 'rgb(255, 254, 254)')
        rect(x+20, y+25, 10, 10, 'rgb(104, 71, 11)')
        pixel(x+30, y+20, 'rgb(255, 254, 254)')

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
        rect(x-35, y+85, 5, 30, 'black') //Right Leg
        rect(x+15, y+85, 5, 35, 'black') //Left Leg
        rect(x-5, y+85, 20, 30, 'rgb(57, 51, 46)') //Right Leg
        rect(x-10, y+85, 5, 30, 'black')
        rect(x-30, y+85, 20, 20, 'rgb(57, 51, 46)') //Left Leg
        rect(x-5, y+100, 20, 15, 'rgb(50, 44, 39)') //Right Leg
        rect(x-30, y+100, 20, 10, 'rgb(50, 44, 39)') //Left Leg
        pixel(x-5, y+95, 'rgb(50, 44, 39)') //Right Leg
        pixel(x-30, y+95, 'rgb(50, 44, 39)') //Left Leg
        rect(x-5, y+115, 25, 5, 'black')
        rect(x-35, y+110, 30, 5, 'black')
    }
    if (position === 2.1) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 25, 'rgb(61, 29, 6)')
        rect(x-30, y+20, 45, 10, 'rgb(77, 40, 14)')
        rect(x-10, y+30, 15, 5, 'rgb(77, 40, 14)')
        rect(x-30, y+15, 15, 5, 'rgb(77, 40, 14)')
        rect(x-30, y+25, 5, 5, 'rgb(250, 190, 86)') 
        rect(x-5, y+15, 10, 5, 'rgb(61, 29, 6)')

        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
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
        rect(x+20, y+45, 5, 15, 'rgb(49, 91, 59)') //The Sword
        rect(x, y+40, 15, 15, 'rgb(143, 142, 142)')
        rect(x+5, y+35, 15, 15, 'rgb(143, 142, 142)')
        rect(x+10, y+30, 15, 15, 'rgb(143, 142, 142)')
        rect(x+25, y+15, 15, 15, 'rgb(143, 142, 142)')
        rect(x-5, y+45, 15, 15)
        rect(x-10, y+50, 15, 15)
        rect(x-15, y+55, 15, 15)
        rect(x-20, y+60, 15, 15)
        pixel(x+10, y+40, 'rgb(255, 254, 254)')
        pixel(x+15, y+35, 'rgb(255, 254, 254)')
        rect(x+20, y+25, 10, 10, 'rgb(104, 71, 11)')
        pixel(x+30, y+20, 'rgb(255, 254, 254)')
        pixel(x+5, y+45)
        pixel(x, y+50)
        pixel(x-5, y+55)
        pixel(x-10, y+60)
        pixel(x-15, y+65)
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
    else if (position === 2.2) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 25, 'rgb(61, 29, 6)')
        rect(x-30, y+20, 45, 10, 'rgb(77, 40, 14)')
        rect(x-10, y+30, 15, 5, 'rgb(77, 40, 14)')
        rect(x-30, y+15, 15, 5, 'rgb(77, 40, 14)')
        rect(x-30, y+25, 5, 5, 'rgb(250, 190, 86)') 
        rect(x-5, y+15, 10, 5, 'rgb(61, 29, 6)')

        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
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
        rect(x+20, y+45, 5, 15, 'rgb(49, 91, 59)') //The Sword
        rect(x, y+40, 15, 15, 'rgb(143, 142, 142)')
        rect(x+5, y+35, 15, 15, 'rgb(143, 142, 142)')
        rect(x+10, y+30, 15, 15, 'rgb(143, 142, 142)')
        rect(x+25, y+15, 15, 15, 'rgb(143, 142, 142)')
        rect(x-5, y+45, 15, 15)
        rect(x-10, y+50, 15, 15)
        rect(x-15, y+55, 15, 15)
        rect(x-20, y+60, 15, 15)
        pixel(x+10, y+40, 'rgb(255, 254, 254)')
        pixel(x+15, y+35, 'rgb(255, 254, 254)')
        rect(x+20, y+25, 10, 10, 'rgb(104, 71, 11)')
        pixel(x+30, y+20, 'rgb(255, 254, 254)')
        pixel(x+5, y+45)
        pixel(x, y+50)
        pixel(x-5, y+55)
        pixel(x-10, y+60)
        pixel(x-15, y+65)
        rect(x-35, y+80, 55, 5, 'black') //Legs
        rect(x-35, y+85, 5, 34, 'black') //Right Leg
        rect(x+15, y+85, 5, 30, 'black') //Left Leg
        rect(x-30, y+85, 20, 30, 'rgb(57, 51, 46)') //Right Leg
        rect(x-10, y+85, 5, 30, 'black')
        rect(x-5, y+85, 20, 20, 'rgb(57, 51, 46)') //Left Leg
        rect(x-30, y+100, 20, 15, 'rgb(50, 44, 39)') //Right Leg
        rect(x-5, y+100, 20, 10, 'rgb(50, 44, 39)') //Left Leg
        pixel(x-30, y+95, 'rgb(50, 44, 39)') //Right Leg
        pixel(x-5, y+95, 'rgb(50, 44, 39)') //Left Leg
        rect(x-35, y+115, 30, 5, 'black')
        rect(x-5, y+110, 25, 5, 'black')


    }
    else if (position === 2.3) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 25, 'rgb(61, 29, 6)')
        rect(x-30, y+20, 45, 10, 'rgb(77, 40, 14)')
        rect(x-10, y+30, 15, 5, 'rgb(77, 40, 14)')
        rect(x-30, y+15, 15, 5, 'rgb(77, 40, 14)')
        rect(x-30, y+25, 5, 5, 'rgb(250, 190, 86)') 
        rect(x-5, y+15, 10, 5, 'rgb(61, 29, 6)')

        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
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
        rect(x+20, y+45, 5, 15, 'rgb(49, 91, 59)') //The Sword
        rect(x, y+40, 15, 15, 'rgb(143, 142, 142)')
        rect(x+5, y+35, 15, 15, 'rgb(143, 142, 142)')
        rect(x+10, y+30, 15, 15, 'rgb(143, 142, 142)')
        rect(x+25, y+15, 15, 15, 'rgb(143, 142, 142)')
        rect(x-5, y+45, 15, 15)
        rect(x-10, y+50, 15, 15)
        rect(x-15, y+55, 15, 15)
        rect(x-20, y+60, 15, 15)
        pixel(x+10, y+40, 'rgb(255, 254, 254)')
        pixel(x+15, y+35, 'rgb(255, 254, 254)')
        rect(x+20, y+25, 10, 10, 'rgb(104, 71, 11)')
        pixel(x+30, y+20, 'rgb(255, 254, 254)')
        pixel(x+5, y+45)
        pixel(x, y+50)
        pixel(x-5, y+55)
        pixel(x-10, y+60)
        pixel(x-15, y+65)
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
    else if (position === 2.4) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 25, 'rgb(61, 29, 6)')
        rect(x-30, y+20, 45, 10, 'rgb(77, 40, 14)')
        rect(x-10, y+30, 15, 5, 'rgb(77, 40, 14)')
        rect(x-30, y+15, 15, 5, 'rgb(77, 40, 14)')
        rect(x-30, y+25, 5, 5, 'rgb(250, 190, 86)') 
        rect(x-5, y+15, 10, 5, 'rgb(61, 29, 6)')

        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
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
        rect(x+20, y+45, 5, 15, 'rgb(49, 91, 59)') //The Sword
        rect(x, y+40, 15, 15, 'rgb(143, 142, 142)')
        rect(x+5, y+35, 15, 15, 'rgb(143, 142, 142)')
        rect(x+10, y+30, 15, 15, 'rgb(143, 142, 142)')
        rect(x+25, y+15, 15, 15, 'rgb(143, 142, 142)')
        rect(x-5, y+45, 15, 15)
        rect(x-10, y+50, 15, 15)
        rect(x-15, y+55, 15, 15)
        rect(x-20, y+60, 15, 15)
        pixel(x+10, y+40, 'rgb(255, 254, 254)')
        pixel(x+15, y+35, 'rgb(255, 254, 254)')
        rect(x+20, y+25, 10, 10, 'rgb(104, 71, 11)')
        pixel(x+30, y+20, 'rgb(255, 254, 254)')
        pixel(x+5, y+45)
        pixel(x, y+50)
        pixel(x-5, y+55)
        pixel(x-10, y+60)
        pixel(x-15, y+65)
        rect(x-35, y+80, 55, 5, 'black') //Legs
        rect(x-35, y+85, 5, 30, 'black') //Right Leg
        rect(x+15, y+85, 5, 35, 'black') //Left Leg
        rect(x-5, y+85, 20, 30, 'rgb(57, 51, 46)') //Right Leg
        rect(x-10, y+85, 5, 30, 'black')
        rect(x-30, y+85, 20, 20, 'rgb(57, 51, 46)') //Left Leg
        rect(x-5, y+100, 20, 15, 'rgb(50, 44, 39)') //Right Leg
        rect(x-30, y+100, 20, 10, 'rgb(50, 44, 39)') //Left Leg
        pixel(x-5, y+95, 'rgb(50, 44, 39)') //Right Leg
        pixel(x-30, y+95, 'rgb(50, 44, 39)') //Left Leg
        rect(x-5, y+115, 25, 5, 'black')
        rect(x-35, y+110, 30, 5, 'black')


    }
    if (position === 3.1) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 10, 'rgb(61, 29, 6)') //MainSprite1 Base
        rect(x-5, y+15, 20, 10, 'rgb(82, 41, 12)')
        rect(x+5, y+15, 10, 5, 'rgb(61, 29, 6)')
        rect(x-30, y+10, 30, 5, 'rgb(82, 41, 12)')
        rect(x+5, y+25, 10, 5)
        rect(x-10, y+15, 5, 5)
        rect(x-30, y+20, 10, 5, "black")
        
        rect(x-20, y+80, 25, 35, 'rgb(50, 44, 39)')//Legs
        rect(x-20, y+80, 25, 15, 'rgb(57, 51, 46)')
        rect(x-10, y+95, 15, 5)
        rect(x-25, y+115, 35, 5, 'black')
        rect(x-5, y+80, 5, 40)


        rect(x-25, y+80, 35, 5, 'black')
        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
        rect(x-25, y+35, 5, 80)
        rect(x+5, y+35, 5, 80)
        rect(x-20, y+35, 25, 45, 'rgb(39, 80, 49)')
        rect(x-20, y+35, 25, 20, 'rgb(49, 91, 59)')
        rect(x-10, y+55, 10, 5)
        rect(x-10, y+60, 5, 25, 'rgb(250, 190, 86)')
        pixel(x-10, y+40, 'black')
        rect(x-5, y+45, 5, 40, 'black')
        rect(x-15, y+45, 5, 40)
        pixel(x-10, y+85, 'black') 

    }
    else if (position === 3.2) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 10, 'rgb(61, 29, 6)') //MainSprite1 Base
        rect(x-5, y+15, 20, 10, 'rgb(82, 41, 12)')
        rect(x+5, y+15, 10, 5, 'rgb(61, 29, 6)')
        rect(x-30, y+10, 30, 5, 'rgb(82, 41, 12)')
        rect(x+5, y+25, 10, 5)
        rect(x-10, y+15, 5, 5)
        rect(x-30, y+20, 10, 5, "black")
        
        rect(x-20, y+80, 25, 35, 'rgb(50, 44, 39)')//Leg
        rect(x-20, y+80, 25, 15, 'rgb(57, 51, 46)')
        rect(x-10, y+95, 15, 5)
        rect(x-25, y+115, 35, 5, 'black')
        rect(x-25, y+100, 5, 20)
        rect(x+5, y+95, 5, 25)
        rect(x-5, y+80, 5, 40)
        rect(x-25, y+115, 10, 5, activeBG)
        rect(x-25, y+110, 20, 5, 'black')


        rect(x-25, y+80, 35, 5, 'black')
        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
        rect(x-25, y+35, 5, 65)
        rect(x+5, y+35, 5, 65)
        rect(x-20, y+35, 25, 45, 'rgb(39, 80, 49)')
        rect(x-20, y+35, 25, 20, 'rgb(49, 91, 59)')
        rect(x-10, y+55, 10, 5)
        rect(x-10, y+60, 5, 25, 'rgb(250, 190, 86)')
        pixel(x-10, y+40, 'black')
        rect(x-5, y+45, 5, 40, 'black')
        rect(x-15, y+45, 5, 40)
        pixel(x-10, y+85, 'black') 

    }
    else if (position === 3.3) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 10, 'rgb(61, 29, 6)') //MainSprite1 Base
        rect(x-5, y+15, 20, 10, 'rgb(82, 41, 12)')
        rect(x+5, y+15, 10, 5, 'rgb(61, 29, 6)')
        rect(x-30, y+10, 30, 5, 'rgb(82, 41, 12)')
        rect(x+5, y+25, 10, 5)
        rect(x-10, y+15, 5, 5)
        rect(x-30, y+20, 10, 5, "black")
        
        rect(x-20, y+80, 25, 35, 'rgb(50, 44, 39)')//Legs
        rect(x-20, y+80, 25, 15, 'rgb(57, 51, 46)')
        rect(x-10, y+95, 15, 5)
        rect(x-25, y+115, 35, 5, 'black')
        rect(x-5, y+80, 5, 40)


        rect(x-25, y+80, 35, 5, 'black')
        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
        rect(x-25, y+35, 5, 80)
        rect(x+5, y+35, 5, 80)
        rect(x-20, y+35, 25, 45, 'rgb(39, 80, 49)')
        rect(x-20, y+35, 25, 20, 'rgb(49, 91, 59)')
        rect(x-10, y+55, 10, 5)
        rect(x-10, y+60, 5, 25, 'rgb(250, 190, 86)')
        pixel(x-10, y+40, 'black')
        rect(x-5, y+45, 5, 40, 'black')
        rect(x-15, y+45, 5, 40)
        pixel(x-10, y+85, 'black') 

    }
    else if (position == 3.4) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 10, 'rgb(61, 29, 6)') //MainSprite1 Base
        rect(x-5, y+15, 20, 10, 'rgb(82, 41, 12)')
        rect(x+5, y+15, 10, 5, 'rgb(61, 29, 6)')
        rect(x-30, y+10, 30, 5, 'rgb(82, 41, 12)')
        rect(x+5, y+25, 10, 5)
        rect(x-10, y+15, 5, 5)
        rect(x-30, y+20, 10, 5, "black")
        
        rect(x-20, y+80, 25, 35, 'rgb(50, 44, 39)')//Leg
        rect(x-20, y+80, 25, 15, 'rgb(57, 51, 46)')
        rect(x-10, y+95, 15, 5)
        rect(x-25, y+115, 35, 5, 'black')
        rect(x-25, y+100, 5, 20)
        rect(x+5, y+95, 5, 25)
        rect(x-5, y+80, 5, 40)
        rect(x, y+115, 10, 5, activeBG)
        rect(x, y+110, 10, 5, 'black')


        rect(x-25, y+80, 35, 5, 'black')
        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
        rect(x-25, y+35, 5, 65)
        rect(x+5, y+35, 5, 65)
        rect(x-20, y+35, 25, 45, 'rgb(39, 80, 49)')
        rect(x-20, y+35, 25, 20, 'rgb(49, 91, 59)')
        rect(x-10, y+55, 10, 5)
        rect(x-10, y+60, 5, 25, 'rgb(250, 190, 86)')
        pixel(x-10, y+40, 'black')
        rect(x-5, y+45, 5, 40, 'black')
        rect(x-15, y+45, 5, 40)
        pixel(x-10, y+85, 'black') 

    }
    else if (position === 4.1) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 10, 'rgb(61, 29, 6)') //MainSprite1 Base
        rect(x-30, y+15, 20, 10, 'rgb(82, 41, 12)')
        rect(x-30, y+15, 10, 5, 'rgb(61, 29, 6)')
        rect(x-15, y+10, 30, 5, 'rgb(82, 41, 12)')
        rect(x-30, y+25, 10, 5)
        rect(x-10, y+15, 5, 5)
        rect(x+5, y+20, 10, 5, "black")
        
        rect(x-20, y+80, 25, 35, 'rgb(50, 44, 39)')//Legs
        rect(x-20, y+80, 25, 15, 'rgb(57, 51, 46)')
        rect(x-10, y+95, 15, 5)
        rect(x-25, y+115, 35, 5, 'black')
        rect(x-15, y+80, 5, 40)


        rect(x-25, y+80, 35, 5, 'black')
        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
        rect(x-25, y+35, 5, 80)
        rect(x+5, y+35, 5, 80)
        rect(x-20, y+35, 25, 45, 'rgb(39, 80, 49)')
        rect(x-20, y+35, 25, 20, 'rgb(49, 91, 59)')
        rect(x-10, y+55, 10, 5)
        rect(x-10, y+60, 5, 25, 'rgb(250, 190, 86)')
        pixel(x-10, y+40, 'black')
        rect(x-5, y+45, 5, 40, 'black')
        rect(x-15, y+45, 5, 40)
        pixel(x-10, y+85, 'black') 

    }
    else if (position === 4.2) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 10, 'rgb(61, 29, 6)') //MainSprite1 Base
        rect(x-30, y+15, 20, 10, 'rgb(82, 41, 12)')
        rect(x-30, y+15, 10, 5, 'rgb(61, 29, 6)')
        rect(x-15, y+10, 30, 5, 'rgb(82, 41, 12)')
        rect(x-30, y+25, 10, 5)
        rect(x-10, y+15, 5, 5)
        rect(x+5, y+20, 10, 5, "black")
        
        rect(x-20, y+80, 25, 35, 'rgb(50, 44, 39)')//Leg
        rect(x-20, y+80, 25, 15, 'rgb(57, 51, 46)')
        rect(x-10, y+95, 15, 5)
        rect(x-25, y+115, 35, 5, 'black')
        rect(x-25, y+100, 5, 20)
        rect(x+5, y+95, 5, 25)
        rect(x-15, y+80, 5, 40)
        rect(x, y+115, 10, 5, activeBG)
        rect(x-10, y+110, 20, 5, 'black')


        rect(x-25, y+80, 35, 5, 'black')
        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
        rect(x-25, y+35, 5, 80)
        rect(x+5, y+35, 5, 80)
        rect(x-20, y+35, 25, 45, 'rgb(39, 80, 49)')
        rect(x-20, y+35, 25, 20, 'rgb(49, 91, 59)')
        rect(x-10, y+55, 10, 5)
        rect(x-10, y+60, 5, 25, 'rgb(250, 190, 86)')
        pixel(x-10, y+40, 'black')
        rect(x-5, y+45, 5, 40, 'black')
        rect(x-15, y+45, 5, 40)
        pixel(x-10, y+85, 'black') 

    }
    else if (position === 4.3) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 10, 'rgb(61, 29, 6)') //MainSprite1 Base
        rect(x-30, y+15, 20, 10, 'rgb(82, 41, 12)')
        rect(x-30, y+15, 10, 5, 'rgb(61, 29, 6)')
        rect(x-15, y+10, 30, 5, 'rgb(82, 41, 12)')
        rect(x-30, y+25, 10, 5)
        rect(x-10, y+15, 5, 5)
        rect(x+5, y+20, 10, 5, "black")
        
        rect(x-20, y+80, 25, 35, 'rgb(50, 44, 39)')//Legs
        rect(x-20, y+80, 25, 15, 'rgb(57, 51, 46)')
        rect(x-10, y+95, 15, 5)
        rect(x-25, y+115, 35, 5, 'black')
        rect(x-15, y+80, 5, 40)


        rect(x-25, y+80, 35, 5, 'black')
        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
        rect(x-25, y+35, 5, 80)
        rect(x+5, y+35, 5, 80)
        rect(x-20, y+35, 25, 45, 'rgb(39, 80, 49)')
        rect(x-20, y+35, 25, 20, 'rgb(49, 91, 59)')
        rect(x-10, y+55, 10, 5)
        rect(x-10, y+60, 5, 25, 'rgb(250, 190, 86)')
        pixel(x-10, y+40, 'black')
        rect(x-5, y+45, 5, 40, 'black')
        rect(x-15, y+45, 5, 40)
        pixel(x-10, y+85, 'black') 
    }
    else if (position === 4.4) {
        rect(x-30, y, 45, 5, "black") //Head 
        rect(x-35, y+5, 5, 30, "black")
        rect(x+15, y+5, 5, 30, "black")
        rect(x-30, y+15, 45, 25, 'rgb(250, 190, 86)')
        rect(x-30, y+5, 45, 10, 'rgb(61, 29, 6)') //MainSprite1 Base
        rect(x-30, y+15, 20, 10, 'rgb(82, 41, 12)')
        rect(x-30, y+15, 10, 5, 'rgb(61, 29, 6)')
        rect(x-15, y+10, 30, 5, 'rgb(82, 41, 12)')
        rect(x-30, y+25, 10, 5)
        rect(x-10, y+15, 5, 5)
        rect(x+5, y+20, 10, 5, "black")
        
        rect(x-20, y+80, 25, 35, 'rgb(50, 44, 39)')//Leg
        rect(x-20, y+80, 25, 15, 'rgb(57, 51, 46)')
        rect(x-10, y+95, 15, 5)
        rect(x-25, y+115, 35, 5, 'black')
        rect(x-25, y+100, 5, 20)
        rect(x+5, y+95, 5, 25)
        rect(x-15, y+80, 5, 40)
        rect(x-25, y+115, 10, 5, activeBG)
        rect(x-25, y+110, 10, 5, 'black')


        rect(x-25, y+80, 35, 5, 'black')
        rect(x-30, y+35, 10, 5, 'black') //Neck/Body
        rect(x+5, y+35, 10, 5, 'black')
        rect(x-25, y+35, 5, 80)
        rect(x+5, y+35, 5, 80)
        rect(x-20, y+35, 25, 45, 'rgb(39, 80, 49)')
        rect(x-20, y+35, 25, 20, 'rgb(49, 91, 59)')
        rect(x-10, y+55, 10, 5)
        rect(x-10, y+60, 5, 25, 'rgb(250, 190, 86)')
        pixel(x-10, y+40, 'black')
        rect(x-5, y+45, 5, 40, 'black')
        rect(x-15, y+45, 5, 40)
        pixel(x-10, y+85, 'black')

    }

    
    
}
function tree1(x,y) {

    rect(x-70, y+45, 130, 60, "black")//Leaves
    rect(x-55, y+25, 100, 100)
    rect(x-65, y+50, 120, 50, 'rgb(62, 139, 47)')
    rect(x-50, y+30, 90, 90)

    rect(x-25, y+120, 40, 80, 'rgb(112, 69, 34)' )//Trunk
    rect(x-25, y+120, 20, 80, 'rgb(76, 49, 29)')
    rect(x-25, y+120, 10, 80, 'rgb(56, 37, 22)')
    rect(x-15, y+175, 5, 25)
    rect(x-20, y+135, 5, 15, 'rgb(76, 49, 29)')//Trunk/Detailing
    rect(x-10, y+120, 5, 40, 'rgb(112, 69, 34)')
    rect(x-5, y+175, 5, 25, 'rgb(76, 49, 29)')
    rect(x-30, y+120, 5, 80, 'black')
    rect(x+15, y+120, 5, 80, 'black')
    if (playerHBoxRg > x - 25 && playerHBoxLf < x + 15 && playerHBoxDw + speed > y + 180 && playerHBoxUp + speed < y + 200) {   

                if (keys["s"] || lastDirection === 's') {

                    SprLocateY -= speed;
                    pos = Math.round((pos + 0.1) * 10) / 10;
                    if (pos > 2.4 || pos < 2.0) {
                        pos = 2.1;
                    }  
                }
                else if (keys["w"] || lastDirection === 'w') {

                    SprLocateY += speed;
                    pos = Math.round((pos + 0.1) * 10) / 10;
                    if (pos > 1.4 || pos < 1.0) {
                        pos = 1.1;
                    }
                }
    }
}
function medRock(x, y) {
    rect(x-35, y-5, 75, 20, 'rgb(34, 34, 37)')
    pixel(x+35, y-10)
    rect(x-30, y-15, 65, 10)
    pixel(x-25, y-20)
    rect(x-20, y-25, 40, 10)
    rect(x+20, y-20, 10, 5)
    rect(x-25, y-10, 50, 25, 'rgb(114, 110, 127)')
    rect(x-15, y-20, 30, 25)
    rect(x+15, y-15, 10, 5)
    pixel(x-20, y-15)
    rect(x-30, y, 5, 15)
    rect(x+25, y-10, 5, 25)
    rect(x+30, y-5, 5, 20)
    rect(x-30, y+10, 25, 5, 'rgb(81, 79, 97)')
    rect(x-30, y+5, 10, 5)
    rect(x-15, y-20, 25, 5, 'rgb(139, 135, 148)')//Highlights
    rect(x-5, y-15, 25, 5)
    rect(x, y-10, 20, 5)
    rect(x+15, y-5, 15, 5)
    rect(x+20, y, 15, 5)
    pixel(x+30, y+5)
    rect(x, y-20, 15, 5, 'rgb(155, 151, 162)')
    rect(x+10, y-15, 15, 5)
    rect(x+20, y-10, 10, 5)
    rect(x+25, y-5, 10, 5)
}
function flowerPatch(x, y) {
    rect(x-40, y-15, 65, 40, 'rgb(74, 219, 25)')
    rect(x-30, y-20, 45, 5)
    rect(x-20, y-25, 25, 5)
    rect(x-45, y-10, 5, 25)
    rect(x-30, y+25, 45, 5)
    rect(x-20, y+30, 30, 5)
    rect(x-15, y+35, 20, 5)
    rect(x+25, y-10, 5, 30)
    rect(x-30, y-10, 50, 30, 'rgb(76, 239, 17)')//Grassy Patches
    rect(x-35, y-5, 5, 15)
    rect(x-20, y+20, 35, 5)
    rect(x-15, y+25, 20, 5)
    rect(x-20, y-15, 30, 5)

    rect(x-5, y, 15, 5, 'rgb(255, 244, 214)')//Flowers
    rect(x, y-5, 5, 15)
    pixel(x, y, 'rgb(245, 197, 66)')

    rect(x-20, y+10, 15, 5, 'rgb(255, 244, 214)')
    rect(x-15, y+5, 5, 15)
    pixel(x-15, y+10, 'rgb(245, 197, 66)')

    rect(x-25, y-5, 15, 5, 'rgb(255, 244, 214)')
    rect(x-20, y-10, 5, 15)
    pixel(x-20, y-5, 'rgb(245, 197, 66)')
}
function grassyBG(x, y) {
    rect(x+700, y, 500, 150, 'rgb(76, 239, 17)')//Details
    rect(x+730, y+150, 230, 15)
    rect(x+775, y+165, 185, 10)
    rect(x+800, y+175, 160, 10)
    rect(x+815, y+185, 150, 10)
    rect(x+845, y+195, 120, 10)
    rect(x+855, y+200, 110, 5)
    rect(x+860, y+205, 100, 5)
    rect(x+900, y+210, 95, 5)
    rect(x+935, y+210, 60, 5)
    rect(x+940, y+215, 10, 5)
    rect(x+950, y+150, 250, 75)

    flowerPatch(700+x, 200+y)
    flowerPatch(450+x, 300+y)
    flowerPatch(800+x, 500+y)
    flowerPatch(300+x, 650+y)
    flowerPatch(175+x, 525+y)
    flowerPatch(200+x, 100+y)
    flowerPatch(1100+x, 150+y)

}
function campsiteBase(x, y) {
    rect(x-200, y+100, 150, 100, 'rgb(185, 154, 107)') //Tent
    rect(x-205, y+120, 5, 80)
    rect(x-210, y+140, 5, 60)
    rect(x-215, y+160, 5, 40)
    rect(x-220, y+180, 5, 20)
    rect(x-200, y+100, 5, 20, 'black')
    rect(x-205, y+120, 5, 20)
    rect(x-210, y+140, 5, 20)
    rect(x-215, y+160, 5, 20)
    rect(x-220, y+180, 5, 20)
    rect(x-50, y+100, 25, 100, 'rgb(128, 99, 68)')
    rect(x-25, y+120, 5, 80)
    rect(x-20, y+140, 5, 60)
    rect(x-15, y+160, 5, 40)
    rect(x-10, y+180, 5, 20)
    rect(x-50, y+100, 5, 80, 'rgb(185, 154, 107)')
    rect(x-45, y+100, 5, 60)
    rect(x-40, y+100, 5, 40)
    rect(x-35, y+100, 5, 20)
    rect(x-10, y+180, 5, 20, 'black')
    rect(x-15, y+160, 5, 20)
    rect(x-20, y+140, 5, 20)
    rect(x-25, y+120, 5, 20)
    rect(x-30, y+100, 5, 20)
    rect(x-35, y+120, 5, 20)
    rect(x-40, y+140, 5, 20)
    rect(x-45, y+160, 5, 20)
    rect(x-50, y+180, 5, 20)
    rect(x-200, y+100, 170, 5)
    rect(x-220, y+195, 170, 5)

    rect(x+55, y+155, 70, 70, 'rgb(21, 11, 3)') //Supply Crate
    rect(x+125, y+150, 5, 70)
    rect(x+130, y+145, 5, 70)
    rect(x+135, y+140, 5, 70)
    rect(x+140, y+135, 5, 70)
    rect(x+125, y+155, 5, 60, 'rgb(117, 69, 42)')
    rect(x+130, y+150, 5, 60)
    rect(x+135, y+145, 5, 60)
    rect(x+60, y+150, 65, 5, 'rgb(21, 11, 3)')
    rect(x+65, y+145, 65, 5)
    rect(x+70, y+140, 65, 5)
    rect(x+75, y+135, 65, 5)
    rect(x+80, y+130, 60, 5)
    rect(x+65, y+150, 60, 5, 'rgb(56, 37, 27)')
    rect(x+70, y+145, 60, 5)
    rect(x+75, y+140, 60, 5)
    rect(x+80, y+135, 60, 5)
    rect(x+60, y+160, 60, 60, 'rgb(166, 107, 63)')

    rect(x+100, y+40, 50, 50, 'rgb(190, 145, 91)')
    rect(x+95, y+45, 60, 40)
}