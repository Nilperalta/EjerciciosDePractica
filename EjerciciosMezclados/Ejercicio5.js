
class Cuenta {
    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo= saldo;
    }

    depositar(monto){

        if (typeof monto !== "number" ) {
            throw new Error("el monto debe ser un número");   
        }

        if (monto <=0) {
            throw new Error("el monto no debe ser 0");   
        }

        this.saldo += monto
        return this.saldo;
    
    }
}

try {
    const cuenta1 = new Cuenta("Sara", 1500)
    console.log(cuenta1.depositar(500));
    console.log(cuenta1.depositar(200));     
} catch (error) {
    console.log(error.message);   
}


