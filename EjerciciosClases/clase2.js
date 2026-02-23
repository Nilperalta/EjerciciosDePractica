/* 
🟢 Ejercicio 2: Valores por defecto
👉 Crea una clase Usuario donde:
nombre por defecto sea "Anónimo"
edad por defecto sea 0
Crea un usuario pasando solo el nombre.
*/

class Usuario{

    constructor(nombre ="Anónimo", edad =0){
        this.nombre= nombre
        this.edad =edad
    }
}

//creamos el objeto
const usuario1 = new Usuario("Liz")
console.log(usuario1);

