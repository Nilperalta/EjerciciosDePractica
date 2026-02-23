
function sumar(a, b) {

    if (typeof a !== "number" || typeof b !== "number") {
        throw new Error("a y b deben ser números");
    }

    return a + b;
}


//Manejo de errores

try {
    console.log(sumar(1, "b"));
} catch (error) {
    console.log("Error controlado:", error.message);
}


