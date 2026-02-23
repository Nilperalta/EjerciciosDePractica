//3️⃣ Operación matemática

function operar(a, b, operacion) {
  return operacion(a,b)  
}

console.log(operar(4, 2, (x, y) => x + y));
console.log(operar(4, 2, (x, y) => x * y));

/** 6
8
*/