import time
def title(txt: str, spaces: str):
    print("____________________________________")
    print(f"\033[1m{spaces}{txt}\033[0m                      ")
    print("____________________________________")
def subtitle(txt: str, spaces: str):
    print(f"\033[1m{spaces}{txt}\033[0m                     ") # Note: This is NOT Space Mission Simulator
    print("‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾")             # This is Horizon
title('HORIZON', '              ')
subtitle('Conquer the Solar System', '      ')
time.sleep(1)
while True:
    print('Choose a vessel:')
    time.sleep(1)
    subtitle('1. IMV-v1 (Industrial Mining Vessel - version 1)', '           ')
    time.sleep(1)
    print(' ・ Health: 1200')
    time.sleep(0.5)
    print(' ・ Power: 450')
    time.sleep(0.5)
    print(' ・ Speed: 430')
    time.sleep(2)
    subtitle('2. Wayfinder', '           ')
    time.sleep(1)
    print(' ・ Health: 1075')
    time.sleep(0.5)
    print(' ・ Power: 465')
    time.sleep(0.5)
    print(' ・ Speed: 575')
    time.sleep(1)
    shipType = input('Input the name of the ship you would like to choose. \nInput: ')
    if shipType == 'IMV-v1':
        print('Ship chosen: IMV-v1.')
        shipHealth = 1200
        shipPower = 450
        shipSpeed = 430
        break
    elif shipType == 'Wayfinder':
        print('Ship chosen: Wayfinder.')
        shipHealth = 1200
        shipPower = 450
        shipSpeed = 430
        break
    else:
        break 