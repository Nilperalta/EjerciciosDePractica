
//Palabras largas
//Dado un array de palabras, obtener solo las que tengan más de 5 letras.

const array = ["manzana", "pera", "plátano", "naranja", "uva", "mango"];

//paso 2: recorremos el array

const frutas = array.filter(fruta => fruta.length > 5);

console.log(frutas);

