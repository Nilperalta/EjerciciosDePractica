
//Calcular el total a pagar aplicando el descuento si existe.

const carrito = [
  { producto: "Laptop", precio: 3000, descuento: 0.1 },
  { producto: "Mouse", precio: 50, descuento: 0 },
  { producto: "Teclado", precio: 150, descuento: 0.05 }
];

const sum = carrito.reduce((acum, objeto) =>{

    if(objeto.descuento>0){
        return acum + (objeto.precio - (objeto.precio*objeto.descuento))
    }
    else{
        return acum + objeto.precio;
    }
},0)

console.log(sum);




/*try {
    console.log(sum());
} catch (error) {
    console.log(error.message);
    
}*/