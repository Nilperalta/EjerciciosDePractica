
const productos = [
  { nombre: "Laptop", precio: 3000 },
  { nombre: "Mouse", precio: 50 },
  { nombre: "Teclado", precio: 150 },
  { nombre: "Monitor", precio: 1200 }
];

const productos2 = productos.map(producto => {
    if (producto.precio >100) {
        return producto.nombre.toUpperCase();
    }else{
        return producto.nombre
    }
})

console.log(productos2);
