
class CuentaBancaria {
    constructor(titular, saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(monto){
        this.saldo += monto
        return this.saldo;
    }

    retirar(monto){
        if(this.saldo>=monto){
            this.saldo -=monto
            return this.saldo
        }else{
            return "No hay saldo suficiente para retirar";   
        }
    }

    mostrarSaldo(){
        return `su saldo actual es ${this.saldo}`;
    }
}


class CuentaPremium extends CuentaBancaria {
    constructor(titular, saldo) {
        super(titular, saldo )
    }

    retirar(monto){
        this.saldo -= monto;

         // 2️⃣ Si queda en negativo, aplicamos penalización del 5%
        if (this.saldo < 0) {
            const penalizacion = Math.abs(this.saldo) * 0.05; //Math.abs, para valor absoluto
            this.saldo -= penalizacion;
        }

        return this.saldo;
    }

}

//const cuenta1 = new CuentaBancaria("Nil", 1500)
const premium1 = new CuentaPremium("Sara", 1000)

console.log(premium1);
console.log(premium1.retirar(1500));





//console.log(cuenta1);
//console.log(cuenta1.depositar(100));
//console.log(cuenta1.retirar(500));
//console.log(cuenta1.mostrarSaldo());
//console.log(premium1.retirar(1000));
