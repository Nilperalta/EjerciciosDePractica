
class Empleado {
    constructor(nombre, salario) {
        this.nombre =nombre;
        this.salario =salario;
    }

    aumentarSalario(porcentaje){
        if (typeof porcentaje !== "number" ) {
            throw new Error("El porcentaje debe ser un número");
        }

        if (porcentaje<=0) {
            throw new Error("El porcentaje debe ser mayor a 0");
        }

        this.salario += (this.salario*porcentaje)/100
        return this.salario;
    }

}

class Gerente extends Empleado {
    constructor(nombre, salario, bono) {
        super(nombre,salario)
        this.bono = bono;
    }

    aumentarSalario(porcentaje) {
        // 1️⃣ primero suma el bono
        this.salario += this.bono;

        // 2️⃣ luego usa la lógica del padre
        return super.aumentarSalario(porcentaje);
    }

}


try {
    const gerente1 = new Gerente("Daniel", 1000, 150)
    console.log(gerente1.aumentarSalario(15));
} catch (error) {
    console.log(error.message);
    
}
