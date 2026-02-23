
function procesarUsuario(nombre, callback) {
    callback(nombre);
}


procesarUsuario("Carlos", (n) => {
  console.log("Hola " + n)
})

/*Debe imprimir:
Hola Carlos */