const titulo = document.querySelector("h1");
titulo.textContent = "Florería flor de código 🌸";

let carrito = [];

//  Seleccionar el contetedor de productos
const contenedor = document.querySelector(".productos");


class producto {
    constructor(id, nombre, descripcion, precio, categoria,imagen){
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.categoria = categoria;
        this.imagen = imagen
    }
}

const productos = [
    new producto(
    
        1,
        "Ramo primavera",
        "Un hermoso ramo de flores frescas de temporada",
        18000,
        "flores",
        "https://via.placeholder.com/200"
    ),
    new producto(
        2,
        "Ramo romántico",   
        "Un hermoso ramo de flores para regalar a tu amada",
        18000,
        "Flores",
        "https://via.placeholder.com/200"
    ),
    new producto(
        3,
        "Macetero clásico",
        "Macetero blanco de cerámica",
        12000,
        "maceteros",
        "https://via.placeholder.com/200"
    ),
    new producto(
        4,
        "Regadera metálica",
        "Regadera de acero inoxidable",
        18500,
        "herramientas",
        "https://via.placeholder.com/200"
    )
];

function  crearCard(producto) {
    const card  = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
    <img src="${producto.imagen}" alt="${producto.nombre}">
    <h3>${producto.nombre}</h3>
    <p>${producto.descripcion}</p>
    <span class="precio">$${producto.precio.toLocaleString("es-CL")}</span>
    <button class="btn-agregar" data-id="${producto.id}">Agregar al carrito</button>
    `;

    return card;
}

productos.forEach(p => {
    contenedor.appendChild(crearCard(p));
});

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
    console.log(carrito);
}

// botones
const botones = document.querySelectorAll(".btn-agregar");

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        const id = boton.dataset.id; //leer el data-id
        agregarAlCarrito(parseInt(id));
    });
});