
/*🟢 Ejercicio 1: Clase básica
👉 Crea una clase Libro con:
titulo
autor
anio
Crea dos objetos distintos y muéstralos en consola.*/

//Creando la clase

class Libro {

    constructor(titulo, autor, año) {
        this.titulo = titulo
        this.autor = autor
        this.año = año
    }
}

//Creando el objeto
const libro1 = new Libro("1984", "George orwell", 1958);
const libro2 = new Libro("Indigno", "ozamu dazai", 1948);

console.log(libro1, libro2);

