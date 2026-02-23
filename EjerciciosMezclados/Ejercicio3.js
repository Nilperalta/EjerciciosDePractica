
/*🔹 Ejercicio 2: Array + bucle + condicional
    Dado este array:
    const numeros = [5, 12, 8, 130, 44];
    Recorre el array
    Guarda en un nuevo array solo los números mayores a 10
    Muestra el resultado
    No uses filter. Hazlo con bucle.*/


    const numeros = [5, 12, 8, 130, 44];
    const numerosMayores = []

    numeros.forEach(numero => {
        if (numero>10) {
            numerosMayores.push(numero)
        }
    });

    console.log(numerosMayores);
    