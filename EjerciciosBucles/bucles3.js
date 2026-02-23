
//Cuenta cuántos números son mayores a 5:

let contador = 0;

const numeros = [2, 4, 6, 8, 1, 3];

for (let i = 0; i < numeros.length; i++) {
     if(numeros[i]>5){
        contador++ //que a contador se le sume 1
     }
}

console.log(contador);
