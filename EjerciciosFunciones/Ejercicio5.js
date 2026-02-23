
/*🔹 6️⃣ Parámetros por defecto
    Ejercicio 9
    Crea una función que:
    reciba un nombre
    si no se envía nombre, muestre:Hola invitado
*/

function saludo(name="invitado") {
    console.log(`Hola ${name}`);
};

saludo();

/*
🔹 7️⃣ Funciones anidadas
    Ejercicio 🔟
    Crea una función que:
    tenga dentro otra función
    la función interna muestre: Función interna ejecutada
*/


function externa() {
    function interna() {
        console.log("Función interna ejecutada");
    };
    interna();
};

externa();
