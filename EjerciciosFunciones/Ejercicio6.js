
/*🔹 8️⃣ Funciones de orden superior
Ejercicio 1️⃣1️⃣
    Crea una función que:
    reciba un array
    reciba otra función
    aplique esa función a cada elemento usando forEach*/


/*Paso 1: primero definir la función superior*/
function superior(array, funcion){
    array.forEach(funcion);
}


const numeros = [1, 2, 3];

function mostrar(numero) {
    console.log(numero);
}

superior(numeros, mostrar);