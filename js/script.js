const titulo = document.querySelector("h1");
titulo.textContent = "Florería flor de código 🌸";

let carrito = [];

//  Seleccionar el contetedor de productos
const contenedor = document.querySelector(".productos");

///=================================
/// CARGAR PRODUCTOS DESDE FLASK
///=================================

async function cargarProductos() {
    try {
        const respuesta = await fetch("http://127.0.0.1:5000/api/productos");
        const productos = await respuesta.json();

        console.log("Productos recibidos desde flask");
        console.table(productos);

        mostrarProductos(productos);
        activarBotones();
    } catch (error) {
        console.error("Error al conectar al backend:", error);
    }
}

///===================
/// Renderizar Cards
///===================

function mostrarProductos(productos) {
    contenedor.innerHTML = ""; //Limpiar

    productos.forEach(producto => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion}</p>
            <span class="precio">$${producto.precio.toLocaleString("es-CL")};</span>
            <button class="btn-agregar" data-id="${producto.id}">Agregar al carrito</button>
        `;

        contenedor.appendChild(card);
    })
}
//=====================
// CARRITO
//=====================

function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);

    // Si ya existe -> aumentar cantidad
    const item = carrito.find(i =>i.id === id);
    
    if (item) {
        item.cantidad++;
    } else {
        carrito.push({...producto, cantidad: 1 });
    }
    console.log("Carrito actualizado: ");
    console.table(carrito);

    mostrarCarrito();
}

function mostrarCarrito() {
    const lista = document.querySelector(".lista-carrito");
    const totalTexto = document.querySelector(".total");

    lista.innerHTML = "";

    let total = 0;

    carrito.forEach(item => {
        total += item.precio * item.cantidad;

        const list = document.createElement("li");
        list.textContent = `${item.nombre} x${item.cantidad} - $${(item.precio * item.cantidad).toLocaleString("es-CL")}`;
        lista.appendChild(list);
    });

    totalTexto.textContent = "Total: $" + total.toLocaleString("es-CL");

}

// botones
const botones = document.querySelectorAll(".btn-agregar");

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        const id = boton.dataset.id; //leer el data-id
        agregarAlCarrito(parseInt(id));
    });
});

document.getElementById("vaciar").addEventListener("click", () => {
    carrito = [];
    mostrarCarrito();
})