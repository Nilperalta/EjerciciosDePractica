
function verificarEdad(edad) {
    return new Promise((resolve, reject) => {
        if (edad >=18 ) {
            resolve("Eres mayor de edad")
        } else {
            reject("Eres menor de edad")
        }
    })
}

verificarEdad(15)
    .then((result)=> console.log(result))
    .catch((error)=> console.log(error));