
async function postProduct ( productos) {
    try{
        const response = await fetch("http://localhost:3001/productos" , {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json'
         },   
         body: JSON.stringify(productos)

        });

        const users = await response.json();
        return users;
    }   catch (error) {
        console.error("hay un error al crear los usuarios", error);
        throw error;
    }
}

async function getusers() {
    
}









export { postProduct,getProduct,deleteProduct,putProduct  };
