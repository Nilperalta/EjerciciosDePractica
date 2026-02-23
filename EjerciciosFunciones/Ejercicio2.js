
//🔹 3️⃣ Función con retorno
/*
Crea una función que:
    reciba dos números
    retorne la multiplicación
    muestra el resultado fuera de la función
*/

function multiplicacion(a,b) {
    return a*b;
}

console.log(multiplicacion(5,2));


/*
Crea una función que:
    reciba un número
    retorne true si es par
    retorne false si es impar
*/

function boolean(a) {
    if(a%2 === 0){
        return true;
    }else{
        return false;
    }
}

console.log(boolean(1));
