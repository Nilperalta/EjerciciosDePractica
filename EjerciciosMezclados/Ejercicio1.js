
function registrarUsuario(nombre, edad) {
    
    if(nombre === ""){
        throw new Error("El nombre no puede estar vacío");    
    }
    
    if(typeof edad !== "number"){
        throw new Error("La edad debe ser un número");  
    }
         
    if(edad<18){
        throw new Error("Debe ser mayor o igual a 18");  
    }

    return  {
        nombre: nombre,
        edad: edad,
        esMayor: true
    }
}

try {
    console.log(registrarUsuario("Sara", 15));
    
} catch (error) {
    console.log(error.message);    
}