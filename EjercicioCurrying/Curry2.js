
//4️⃣ Convierte esta función normal en versión curried:
function restar(a, b) {
    return a - b
}

function restar(a) {
    return function (b) {
        return a - b
    }
}


//5️⃣ Convierte esta en curried:
function volumen(largo, ancho, alto) {
    return largo * ancho * alto
}


//funcion en arrow para curried
const volumen = largo => ancho => alto => largo * ancho * alto;