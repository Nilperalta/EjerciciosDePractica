/*🔵 Ejercicio 5: Finally siempre se ejecuta
Crea un try que:
Puede fallar o no
Usa catch
Usa finally para mostrar:
"Proceso terminado"*/

try {
    console.log(resta);
    
} catch (error) {
    console.log(error.message);  
}finally{
    console.log("Proceso terminado");   
}