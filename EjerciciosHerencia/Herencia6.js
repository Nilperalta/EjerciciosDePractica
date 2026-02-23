
class Persona {

    constructor(nombre,edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    info(){
        console.log(`Mi nombre es ${this.nombre} y mi edad es ${this.edad}`);
    }
}


class Empleado extends Persona {

    constructor(nombre,edad, salario) {
        super(nombre,edad);
        this.salario = salario;
    }

    infoCompleta(){
        super.info();
        console.log(`Mi salario es ${this.salario}`);
        
    }
}

const empleado1 = new Empleado("San", 20, 1500)

console.log(empleado1.edad);
empleado1.infoCompleta()

