//🟡 Ejercicio 4: Referencia (la parte importante)
/*👉 Haz lo siguiente:
    Cambia el nombre usando persona2
    Muestra persona1.nombre
    Responde con tus palabras:
    ¿Por qué también cambió en persona1? */

const persona1 = {
  nombre: "Ana"
};

const persona2 = persona1;

persona2.nombre= "Maria";
console.log(persona1);
