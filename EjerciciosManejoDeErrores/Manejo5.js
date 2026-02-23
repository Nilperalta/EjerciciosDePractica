
function dividir(a,b) {
    if (b == 0) {
        throw new Error("No se puede dividir entre cero");      
    }

    return a/b;
}

try {
    console.log(dividir(1,0));  
} catch (error) {
    console.log(error.message);   
}