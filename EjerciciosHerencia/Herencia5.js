
class Usuario {
    static tipo() {
        return "Usuario general"
    }
}

class Admin extends Usuario {
    
}


console.log(Usuario.tipo());
console.log(Admin.tipo()); //Me piden esto, esto esta heredado

