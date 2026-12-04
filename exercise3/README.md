# Space Cinema

A small 3D world built with **A-Frame**: a control console that switches the videos shown on a cinema screen, plus teleport locomotion and a small parkour of floating stones.

## Features

* Cinema screen with a welcome layer that disappears on the first interaction.
* Control console with four buttons: Moon, Solar System, Galaxy and Galaxy 2.
* Each button plays its own video on the screen and stops the previous one.
* Indicator light on each button showing which video is active.
* Hover and click sound effects.
* Interactive hover and press effects on the buttons.
* Teleport with the VR controllers: an arc is shown and turns green on valid spots and red on invalid ones.
* Parkour of stepping stones behind the starting point, ending with a congratulations sign.
* It is not possible to teleport onto objects, the console or the TV.
* 3D models (astronaut, spacesuit, observatory, Kepler) and wooden signs.

## Project Structure

```
.
├── index.html
├── components.js
├── README.md
└── assets
    ├── night.jpg
    ├── objects
    │   ├── astronaut.glb
    │   ├── kepler(A).glb
    │   ├── observatory.glb
    │   └── spacesuit.glb
    ├── sounds
    │   ├── click.wav
    │   └── hover.wav
    ├── textures
    │   ├── dark_rock_02_diff_4k.jpg
    │   ├── metal_plate_diff_4k.jpg
    │   └── wood_diff_4k.jpg
    └── videos
        ├── galaxy.mp4
        ├── galaxy2.mp4
        ├── moon.mp4
        └── solar.mp4
```

## How to Run

1. Download or clone the project.
2. Make sure the `assets` folder contains the required files:
   * `night.jpg`
   * `objects/` (`astronaut.glb`, `kepler(A).glb`, `observatory.glb`, `spacesuit.glb`)
   * `videos/` (`moon.mp4`, `galaxy.mp4`, `galaxy2.mp4`, `solar.mp4`)
   * `sounds/` (`hover.wav`, `click.wav`)
   * `textures/` (`dark_rock_02_diff_4k.jpg`, `metal_plate_diff_4k.jpg`, `wood_diff_4k.jpg`)
3. Open the project using a local web server (for example, the Live Server extension for VS Code). Opening `index.html` directly from the file system may block the videos, textures and models.
4. Open the page in your browser.

## Controls

* **Mouse:** move the cursor over a button and click.
* **VR controllers (buttons):** point the laser at a button and press the trigger.
* **VR controllers (teleport):** push the thumbstick forward (or hold the grip) to aim, then release to teleport.
* **Hand tracking:** point at a button and pinch.

## Testing

The project was tested in Google Chrome using the **Immersive Web Emulator** browser extension by Meta, with the **Meta Quest 2** headset selected as the emulated device. Both the controller input mode and the hand input mode were tested. In the emulator, the **W** key pushes the thumbstick forward.

## Credits

* 3D models (astronaut, spacesuit, observatory, Kepler): [NASA 3D Resources](https://science.nasa.gov/3d-resources/).
* Textures (rock, metal and wood) and night sky background: [Poly Haven](https://polyhaven.com/).