
//Dado un array de números, verificar si existe el número 10
//y devolverlo.

const array = [1,2,3,4,5,6,7,8,9,10];


//paso 2: Recorremos
const numeros = array.filter( numero =>  numero === 10 );

console.log(numeros);
