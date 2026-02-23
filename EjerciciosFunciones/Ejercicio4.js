/*🔹 5️⃣ Arrow function
Ejercicio 7
Convierte este código a arrow function:*/

/*function saludar(nombre) {
  return `Hola ${nombre}`;
}*/

const saludar = (nombre) =>{
    return `Hola ${nombre}`;
}
console.log(saludar("Nilda"));

/*
Ejercicio 8
Crea una arrow function que:
reciba un array
retorne cuántos elementos tiene
*/


const arrow = (array) =>{
    return array.length;
}

console.log(arrow([1,2,3,4,5]));


