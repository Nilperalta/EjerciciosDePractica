
let palindromo = "oso";

let invertida = palindromo.split("").reverse().join("");

if (palindromo == invertida){
    console.log("Es palíndromo");  
}else{
    console.log("No es palíndromo"); 
}