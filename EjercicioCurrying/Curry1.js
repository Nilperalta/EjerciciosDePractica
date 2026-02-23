
//1️⃣ ¿Esto es currying o no? ¿Por qué? //Sí es
const sumar = a => b => a + b



//2️⃣ ¿Esto es currying o no? ¿Por qué? //No Recibe ambos argumentos al mismo tiempo.
function sumar(a, b) {
    return a + b
}

//3️⃣ ¿Esto es currying completo o parcial?
//Aplicación parcial en etapas, Pero no currying puro
const suma = a => (b, c) => a + b + c