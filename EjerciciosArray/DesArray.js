/*
🟢 Desestructuración de ARRAYS
🟢 Ejercicio 4: Básico
    👉 Desestructura los dos primeros valores
    👉 Muestra ambos en consola
*/

const numeros = [10, 20, 30];

const [val1,val2] = numeros;
console.log(val1,val2);


//🟡 Ejercicio 5: Saltar posiciones
//👉 Desestructura solo "azul" (saltando los anteriores)
const colores = ["rojo", "verde", "azul"];

const [ , ,val3] =colores;
console.log(val3);
