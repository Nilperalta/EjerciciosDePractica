
class Animal {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

}

class Perro extends Animal {
    constructor(nombre, edad, raza){
        super(nombre, edad); //llamo al constructor padre
        this.raza = raza
    }
}

const perro2 = new Perro("Zoro", 25, "pitbull");
console.log(perro2.nombre, perro2.edad, perro2.raza);
