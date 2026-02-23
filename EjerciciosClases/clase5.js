
/**🟡 Ejercicio 5: Propiedad privada
👉 Crea una clase Cuenta con:
una propiedad privada #saldo
un método mostrarSaldo() que lo muestre en consola
⚠️ No intentes acceder directamente a #saldo. */

class Cuenta {

    #saldo

    constructor(saldo) {
        this.#saldo = saldo
    }

    mostrarSaldo(){
        console.log(`Mi saldo es ${this.#saldo}`);
     
    }
}

const cuenta1 = new Cuenta(1500);
cuenta1.mostrarSaldo()
