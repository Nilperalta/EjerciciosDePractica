
function saludarAsync(nombre) {
    
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Hola ${nombre}`)
        }, 2000); 
    })
}

saludarAsync("Carlos")
    .then(result => {
        console.log(result)
    });