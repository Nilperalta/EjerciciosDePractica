//🔹 9️⃣ forEach (CLAVE)

/*Usa forEach para:
mostrar cada número
mostrar si es par o impar*/

const numeros = [1, 2, 3, 4, 5];

const parImpar = numeros.forEach(numero =>{
    if (numero%2 ===0) {
        console.log(`El número ${numero} es par`);
        
    } else {
        console.log(`El número ${numero} es impar`);
    }
})

/*Usa forEach para:
contar cuántas están aprobadas (>=11)*/

let acumulador = 0;
const notas = [8, 10, 12, 15, 9];

const aprobadas = notas.forEach( nota =>{
    if(nota >=11){
        acumulador++;
    }
})
console.log(acumulador);


