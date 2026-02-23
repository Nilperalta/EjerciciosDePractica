
/*🟡 Ejercicio 4: Agregar propiedades con spread (objeto)
👉 Crea un nuevo objeto que:
tenga todas las propiedades de producto
y agregue categoria: "tecnología"
*/

const producto = {
  nombre: "Laptop",
  precio: 2500
};

const producto2 = {...producto, categoria: "tecnología"}
console.log(producto2);
