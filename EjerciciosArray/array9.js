
//Sumar solo pares
//Dado un array de números, sumar solo los números pares.

//paso 1: creamos el array
const array = [1,2,3,4,5,6,7,8,9,10];

//paso 2: recorremos el array

const sumaPares = array
    .filter(numero => numero%2 ===0)
    .reduce((acc, numero) => acc+numero,0)

console.log(sumaPares);

//for (let i = 0; i <array.length; i++) {      
//}