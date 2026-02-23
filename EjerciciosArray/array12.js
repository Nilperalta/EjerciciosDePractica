
//7️⃣ Transformación condicional
//Dado un array de números:
//si el número es par, multiplicarlo por 2
//si es impar, multiplicarlo por 3


const array = [1,2,3,4,5,6,7,8,9,10,11]

//paso 2: recorremos el array

const numeros = array.map( numero =>{
    if (numero%2 === 0){
        return numero*2; 
    }else{
        return numero*3;
    }
});

console.log(numeros);

