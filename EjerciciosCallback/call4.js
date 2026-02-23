
//4️⃣ Ejecutar varias veces

function repetir(veces, callback) {
    for (let i = 0; i < veces; i++) {
        callback()
    }
  
}

repetir(3, () => console.log("Hola"))

