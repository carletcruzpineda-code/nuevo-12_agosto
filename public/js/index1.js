import { postProduct,getProduct,deleteProduct,putProduct } from "../services/services.js";

const nombre = document.getElementById('nombre');
const precio = document.getElementById('precio');
const stock = document.getElementById('stock');
const btnGuardar = document.getElementById('btnGuardar');

btnGuardar.addEventListener("click",async function () {
    const producto = { 
        nombreP:nombre.value,
        precioP: precio.value,
        stockP : stock. value
    };



})