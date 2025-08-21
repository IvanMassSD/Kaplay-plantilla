/*

Primeros pasos
https://kaplayjs.com/docs/guides/starting/

Documentación 
https://kaplayjs.com/docs/api/

*/

import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

kaplay()

// Cargar assets

loadSprite('bean', "./assets/bean.png")

// Crear escenas

scene('juego', ()=>{
    crearBean()
})

// Mecánicas

function crearBean() {
    const bean = add([
        sprite('bean')
    ])
}

// Main

go('juego')

