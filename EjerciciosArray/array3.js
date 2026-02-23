
//Dado un array de números, calcular la suma total.


const array = [1, 2, 3, 4, 5, 6, 7, 8, 9];

//luego recorro
let sumaTotal = array.reduce((acumulador, numero) => {
    return acumulador + numero;
},0);


console.log(sumaTotal);
