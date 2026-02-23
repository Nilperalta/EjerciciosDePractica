

class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    sonido(){
        console.log("Hace un sonido");
        
    }
}

class Perro extends Animal {
    
}

const perro1 = new Perro("Chopper")

console.log(perro1.nombre);
perro1.sonido();

