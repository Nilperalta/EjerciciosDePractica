
//Dado un array de números, obtener todos los números impares y mostrar cuántos hay


//defino
const array = [1,2,3,4,5,6,7,8,9,10,11,12,13];

//lógica

const numeroImpar = array.filter(impar => impar%2 !== 0);

console.log(numeroImpar);
console.log(numeroImpar.length);
