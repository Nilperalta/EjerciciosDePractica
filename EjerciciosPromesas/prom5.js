
new Promise((resolve, reject) => {
    
    resolve(10)
})

.then((result)=> {
    throw new Error("Algo salió mal")
})
.catch(error=> console.log(error))