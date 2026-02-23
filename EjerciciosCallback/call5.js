
//5️⃣ Filtrar manualmente (sin usar .filter)


function filtrar(array, callback) {
    return callback(array)
}

const numeros = [1, 2, 3, 4, 5]

const resultado = filtrar(numeros, (n) => n > 3)

console.log(resultado)

//[4, 5]