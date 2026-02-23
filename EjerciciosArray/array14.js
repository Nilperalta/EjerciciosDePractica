/* 
    Muestra el primer elemento
    Muestra el último elemento
    Muestra cuántos elementos tiene
*/

const numeros = [1, 2, 3, 4, 5];

console.log(numeros[0]);
console.log(numeros[4]); //primera forma
console.log(numeros[numeros.length - 1]); //Forma general, esto cuando no
                                        //sabemos cuantos elementos tiene un array
console.log(numeros.length);              



/*👉 Agrega "mango" al final y muéstralo.*/
const frutas = ["manzana", "pera", "uva"];

console.log(frutas.push("mango"));
console.log(frutas);
