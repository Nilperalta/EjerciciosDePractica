
//Dado un array de números, obtener un nuevo array donde:
//los números pares se multipliquen por 2
//los números impares se queden igual


const array = [1,2,3,4,5,6,7,8,9]

//paso 1: ecorremos el array
const numeros = array.map(numero => {

    if(numero %2 ===0){
        return numero * 2;
    }else{
        return numero
    }
});


//salida
console.log(numeros);

