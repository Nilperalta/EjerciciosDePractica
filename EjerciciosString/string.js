
/*Muestra:
    En mayúsculas
    Cuántas letras tiene
    La primera letra
*/

let palabra = "javascript";

console.log(palabra.toUpperCase());
console.log(palabra.length);
console.log(palabra.slice(0,1)); // primer forma
console.log(palabra[0]); //forma más rápida

/*👉 Muestra:
Hola, Nilda! Bienvenida*/

let nombre = "Nilda";
console.log(`Hola, ${nombre}! Bienvenida`);
