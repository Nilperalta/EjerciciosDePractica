
//🔹 1️⃣ Función simple (sin parámetros)
//Crea una función que muestre en consola:
//📌 Se debe llamar sola, sin recibir datos.
//Hola, JavaScript 👋

function hola() {
    console.log("Hola, JavaScript");
};

hola();

//2️⃣ Función con parámetros
//Crea una función que reciba un nombre y muestre: Hola, Nilda

function saludo(nombre) {
    console.log(`Hola, ${nombre}`);  
}
saludo("Nilda");


/*Ejercicio 3
    Crea una función que reciba dos números y muestre:
    la suma
    la resta
*/

function numeros(a,b) {
    console.log(a+b);
    console.log(a-b);
}

numeros(10,5);
