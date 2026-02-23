
try {
  console.log(apellido);
} catch (error) {
  console.log(error.message);
}


try {
  console.log("Todo bien");
} catch (error) {
  console.log("Error");
} finally {
  console.log("Fin del programa");
}