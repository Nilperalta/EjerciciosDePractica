
class Cuenta {
    constructor(monto, saldo) {
        this.monto= monto;
        this.saldo = saldo;
    }

    retirar(){
        if (this.monto > this.saldo) {
            throw new Error("El monto no debe ser mayor al saldo");            
        }    
            
        this.saldo -= this.monto;
        return this.saldo;

        } 
}


try {
    const cuenta1 = new Cuenta(1500, 500);
    const nuevoSaldo = cuenta1.retirar(); // en de vez de esto console.log(cuenta1.retirar());
                                        // ya que sirve para guardar los datos para cosas futuras
    console.log(nuevoSaldo);

} catch (error) {
    console.log(error.message);
    
}