
//🟢 Ejercicio 1: Crear y acceder

const persona ={
    nombre: "Maria",
    edad: 26
};

console.log(persona.nombre);
console.log(persona["edad"]);
 
persona.ciudad = "Lima"; //añadir
persona.edad = 20; //cambiar valor de la propiedad

//eliminar
delete persona.ciudad;
console.log(persona);

