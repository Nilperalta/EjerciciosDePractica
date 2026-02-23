
const ventas = [
  { producto: "Laptop", cantidad: 2, precio: 3000 },
  { producto: "Mouse", cantidad: 5, precio: 50 },
  { producto: "Teclado", cantidad: 3, precio: 150 }
];

const total = ventas.reduce((acum, objeto) => {
    return (acum + objeto.cantidad*objeto.precio)
},0)

console.log(total);
