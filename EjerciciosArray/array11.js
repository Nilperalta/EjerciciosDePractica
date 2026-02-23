
//Contar aprobados
//Dado un array de notas, contar cuántas son mayores o iguales a 11.

const array = [5,8,9,11,15,16,18,19,20];

//paso 2: recorremos el array
//primero filtro y luego cuento
const notas = array.filter(nota => nota>=11).length;

console.log(notas);
