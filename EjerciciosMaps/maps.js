
/*1️⃣3️⃣ Crea un Map con:
    "nombre" → tu nombre
    "edad" → tu edad
👉 Muestra el valor de "nombre".
    map acepta cualquier valor no solo string
*/

let map = new Map([
    ["nombre","Nilda"],
    ["edad", 26]
]);

console.log(map.get("nombre"));

//1️⃣4️⃣ Cambia el valor de "edad" y muéstralo.

console.log(map.set("edad", 28));
