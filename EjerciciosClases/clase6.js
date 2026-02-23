/**🔵 Ejercicio 6: Getter
👉 Modifica Cuenta para:
    usar get saldo()
    leer el saldo desde fuera*/


class Cuenta {

    #saldo

    constructor(saldo) {
        this.#saldo = saldo
    }

    get saldo(){
        return this.#saldo
    }

   
}

const cuenta1 = new Cuenta(1500);
console.log(cuenta1.saldo);
