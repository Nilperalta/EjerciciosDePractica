
let edad = -5;

try {
  if (edad < 0) {
    throw new Error("La edad no puede ser negativa");
  }
  console.log("Edad válida");
} catch (error) {
  console.log(error.message);
}
