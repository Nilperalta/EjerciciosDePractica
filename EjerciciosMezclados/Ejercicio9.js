
class Vehiculo {
    constructor(marca, velocidad) {
        this.marca = marca;
        this.velocidad = velocidad;
    }

    acelerar(){
        this.velocidad +=10
        return this.velocidad
    }

    mostrarVelocidad(){
        return this.velocidad;
    }
}


class Auto extends Vehiculo {
    constructor(marca, velocidad) {
        super(marca,velocidad);
    }

    acelerar(){
        this.velocidad +=20
        return this.velocidad;
    }
}


const vehiculo1 = new Vehiculo("AUDI", 50)
console.log(vehiculo1.acelerar());

const auto1 = new Auto("Toyota", 50)
console.log(auto1.acelerar());
