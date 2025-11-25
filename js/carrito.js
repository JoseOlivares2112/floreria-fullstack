

// 1. Cargar carrito desde LocalStorage
let carrito  = JSON.parse(localStorage.getItem("carrito")) || [];

// Selección de elementos HTML
const tablaCarrito = document.getElementById("lista-carrito");
const totalTexto = document.getElementById("total");
const btnVaciar = document.getElementById("vaciar");

// =============
//   RENDER DEL CARRITO
// =============

function renderCarrito() {
    tablaCarrito.innerHTML = "";   

    let total = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${item.nombre}</td>
            <td>$${item.precio.toLocaleString("es-CL")}</td>
            <td>
                <button class="btn-restar" data-id="${item.id}">-</button>
                <span class="cantidad">${item.cantidad}</span>
                <button class="btn-sumar" data-id="${item.id}">+</button>
                </td>
                <td>$${subtotal.toLocaleString("es-CL")}</td>
                <td>
                <button class="btn-eliminar" data-id="${item.id}">Eliminar</button>
                </td>
        `;

        tablaCarrito.appendChild(fila);

    });
    totalTexto.textContent = "$" + total.toLocaleString("es-CL");

    guardarCarrito();
    activarBotones();
}

//=======================
// Funciones del carrito
//=======================

function sumar(id) {
    const item = carrito.find(p => p.id == id);
    item.cantidad++;
    renderCarrito();
}

function restar(id) {
    const item = carrito.find(p => p.id == id);

    if(item.cantidad > 1) {
        item.cantidad--;
    }else {
        carrito = carrito.filter(i => i.id !=id);
    }
    renderCarrito();
}


function eliminar(id) {
    carrito = carrito.filter(item => item.id != id);
    renderCarrito();
}


function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

//====================
// BOTONES DINÁMICOS
//====================
function activarBotones() {
    document.querySelectorAll(".btn-sumar").forEach(btn =>{
        btn.addEventListener("click", () => sumar (btn.dataset.id));
    });

    document.querySelectorAll(".btn-restar").forEach(btn =>{
        btn.addEventListener("click", () => restar(btn.dataset.id));
    });

    document.querySelectorAll(".btn-eliminar").forEach(btn =>{
        btn.addEventListener("click", () => eliminar(btn.dataset.id));
    });
}

    // VACIAR CARRITO
btnVaciar.addEventListener("click" , () => {
    carrito = [];
    renderCarrito();
});

//====================
// INICIALIZACIÓN
//====================

renderCarrito();
