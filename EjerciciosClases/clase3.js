/**
🟡 Ejercicio 3: Acceso y modificación
👉 Usando una clase Producto:
crea un producto
accede a una propiedad con punto
accede a una propiedad con corchetes
modifica una propiedad
 */

class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre
        this.precio = precio
    }
}

const producto1 = new Producto("shampoo", 35)
console.log(producto1.nombre);
console.log(producto1["nombre"]);

producto1.nombre = "acondicionador";
console.log(producto1);
