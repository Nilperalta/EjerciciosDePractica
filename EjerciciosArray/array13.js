
//8️⃣ Strings + lógica
//Dado un array de palabras, contar cuántas empiezan con la letra “a”.

const array = ["aventura", "diamante", "almohada", "fuego", 
    "asombro", "galaxia", "arena", "viento"]

//paso 2: recorremos el array

const palabras = array.filter(palabra => palabra.startsWith("a")).length

console.log(palabras);
