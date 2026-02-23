
/*🟢 Ejercicio 1: Spread en arrays (copiar)

👉 Crea una copia del array usando spread
👉 Cambia un valor en la copia
👉 Muestra ambos arrays*/

const numeros = [1, 2, 3];

const numeros2 = [...numeros];

numeros2[0] = 5; 

console.log(numeros);
console.log(numeros2);

