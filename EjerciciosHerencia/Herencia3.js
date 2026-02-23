
class Animal {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    saludar() {
    console.log("Hola, soy un animal")
    }

}

class Perro extends Animal {
    constructor(nombre, edad, raza){
        super(nombre, edad); //llamo al constructor padre
        this.raza = raza
    }

    presentarse(){
        super.saludar();
        console.log("soy un perro");
        
    }
}

const perro2 = new Perro("Zoro", 25, "pitbull");
console.log(perro2.nombre, perro2.edad, perro2.raza);
perro2.presentarse()