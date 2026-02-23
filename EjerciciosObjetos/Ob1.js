
/*👉 Haz lo siguiente:
Muestra en consola el nombre usando punto
Muestra la edad usando corchetes
Muestra la ciudad usando una clave guardada en una variable*/

const persona = {
  nombre: "Ana",
  edad: 25,
  ciudad: "Lima"
};

console.log(persona.nombre); // es más fácil para acceder a sus key
console.log(persona["edad"]); // sin [] y con "" porque estamosa accediendo a su key

const clave = "ciudad"; //con [] sin comillas porque esta guardado en una variable
console.log([clave]);
