/*
🟡 Ejercicio 4: Métodos en clases
👉 Crea una clase Coche con:
marca
modelo
un método arrancar() que imprima algo en consola */


class Coche {

    constructor(marca, modelo) {
        this.marca = marca
        this.modelo = modelo
    }

    arrancar(){
        console.log(`Mi carro es marca ${this.marca} y modelo ${this.modelo}`);
    }
}

const coche1 = new Coche("Hyundai", "Tucson")
console.log(coche1.arrancar());

