//🟡 Ejercicio 3: Clave dinámica
//👉 Crea una función que reciba una propiedad y devuelva su valor.

const usuario = {
  username: "nilda",
  email: "correo@email.com",
  activo: true,
};

function obtenerValor(propiedad) {
    return usuario[propiedad]
}

console.log(obtenerValor("username"));
console.log(obtenerValor("email"));
console.log(obtenerValor("activo"));
