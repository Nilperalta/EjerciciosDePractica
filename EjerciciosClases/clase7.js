/**🔵 Ejercicio 7: Setter
👉 Agrega un set saldo(nuevoSaldo) que:
permita cambiar el saldo
no devuelva nada*/

class Cuenta {

    #saldo

    constructor(saldo) {
        this.#saldo = saldo
    }

    /*get saldo(){   ----> agrego el get si quiero mostrar lo que cambié
        return this.#saldo  /en el set
    }*/

    set saldo(nuevoSaldo){
        this.#saldo= nuevoSaldo;
    }
   
}

const cuenta1 = new Cuenta(1500);
cuenta1.saldo = 11111111; 
console.log(cuenta1.saldo);
