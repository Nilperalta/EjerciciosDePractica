
/*🟡 Ejercicio 2: Spread en objetos (copiar)
    👉 Crea una copia del objeto usando spread
    👉 Cambia el nombre en la copia
    👉 Muestra ambos objetos*/

const persona = {
  nombre: "Ana",
  edad: 25
};

const personaCopia = {...persona};
personaCopia.nombre = "Maria" 

console.log(persona);
console.log(personaCopia);


