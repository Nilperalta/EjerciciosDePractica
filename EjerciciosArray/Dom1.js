
let input = document.getElementById("nombre");
let btn = document.getElementById("saludar");
let p = document.getElementById("mensaje");


btn.addEventListener(click , () => {

    const nombre = input.value;
    mensaje.textContent = "Hola, " + nombre;  //quiere decir que se mostrará en el <p></p>
}
)