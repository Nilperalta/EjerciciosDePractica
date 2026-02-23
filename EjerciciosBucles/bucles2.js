
//mencina cuales números son mayores a 5:
const numeros = [2, 4, 6, 8, 1, 3];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i]>5) {
        console.log(`${numeros[i]} es mayor que 5`);
        
    }else{
        console.log(`${numeros[i]} es menor que 5`);
    }
}