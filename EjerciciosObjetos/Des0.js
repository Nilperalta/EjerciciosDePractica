/*
    👉 Desestructura nombre y edad
    👉 Muestra ambos en consola

*/
const persona = {
  nombre: "Ana",
  edad: 25,
  ciudad: "Lima"
};

//Destructurando
const {nombre, edad} = persona;

console.log(nombre, edad);


//🟡 Ejercicio 2: Cambiar nombre
//👉 Desestructura ciudad pero guárdala en una variable llamada lugar

const{ciudad: lugar} = persona;
console.log(lugar);


//🟡 Ejercicio 3: Valor por defecto
//👉 Desestructura username
//👉 Desestructura email con valor por defecto "sin correo"

const usuario = {
  username: "nilda"
};

const {username, email = "Sin correo"} =usuario;
console.log(username, email);
