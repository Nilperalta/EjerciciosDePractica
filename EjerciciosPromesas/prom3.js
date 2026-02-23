
new Promise((resolve, reject) => {
    resolve(5);
})

.then((valor)=>{
    console.log(valor); 
    return valor*2;   
})
.then((suma)=>{
    console.log(suma);
    return suma+10;
})
.then((result)=>{
    console.log(result);
})