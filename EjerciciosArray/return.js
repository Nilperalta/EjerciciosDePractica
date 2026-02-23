
// SIN RETORNO
function saludar() {
    console.log("Hola!");
}
let mensaje = saludar(); 
console.log(mensaje);


// CON RETORNO
function obtenerSaludo() {
    return "Hola!";
}
let mensajeReal = obtenerSaludo();
console.log(mensajeReal); // "Hola!"