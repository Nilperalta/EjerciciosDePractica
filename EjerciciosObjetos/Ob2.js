/*
🟢 Ejercicio 2: for...in (claves y valores)
👉 Usa for...in para:
    Mostrar SOLO las claves
    Mostrar SOLO los valores
    Mostrar algo así:
*/

const producto = {
  nombre: "Laptop",
  precio: 2500,
  stock: 10
};

for (let key in producto) {
    //console.log(key);
    //console.log(producto[key]);
    console.log(`${key} : ${producto[key]}`);  
}