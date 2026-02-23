
function obtenerUsuario() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                nombre: "Ana",
                edad: 25
            })
        }, 1000);
    })
}


obtenerUsuario()
    .then(usuario =>{
        console.log("Nombre:", usuario.nombre);
        console.log("edad:", usuario.edad);
    })