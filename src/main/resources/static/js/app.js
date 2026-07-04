let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

/* =========================
   AGREGAR AL CARRITO
========================= */
function agregarAlCarrito(boton) {

    const nombre = boton.getAttribute("data-nombre");
    const precio = boton.getAttribute("data-precio");

    carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    localStorage.setItem("carrito", JSON.stringify(carrito));

    actualizarContador();
}

/* =========================
   CONTADOR DEL CARRITO
========================= */
function actualizarContador() {

    const contador = document.getElementById("contador-carrito");

    if (!contador) return;

    const carritoActual = JSON.parse(localStorage.getItem("carrito")) || [];

    contador.textContent = carritoActual.length;
}

/* =========================
   MOSTRAR CARRITO
========================= */
function renderCarrito() {

    const listaCarrito = document.getElementById("lista-carrito");

    if (!listaCarrito) return;

    const carritoLocal = JSON.parse(localStorage.getItem("carrito")) || [];

    listaCarrito.innerHTML = "";

    if (carritoLocal.length === 0) {

        listaCarrito.innerHTML = `
            <tr>
                <td colspan="2" class="text-center text-muted">
                    El carrito está vacío
                </td>
            </tr>
        `;

        document.getElementById("cantidad-productos").textContent = 0;
        document.getElementById("total-carrito").textContent = 0;

        return;
    }

    let total = 0;

    carritoLocal.forEach(producto => {

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${producto.nombre}</td>
           <td>$${producto.precio}</td>
<td>
    <button class="btn btn-danger btn-sm"
            onclick="eliminarProducto('${producto.nombre}')">
        Eliminar
    </button>
</td>
        `;

        listaCarrito.appendChild(fila);

        total += Number(producto.precio);
    });

    document.getElementById("cantidad-productos").textContent = carritoLocal.length;
    document.getElementById("total-carrito").textContent = total;
}

/* =========================
   ELIMINAR PRODUCTO
========================= */
function eliminarProducto(nombre) {

    carrito = carrito.filter(producto => producto.nombre !== nombre);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    renderCarrito();
    actualizarContador();
}

/* =========================
   VACIAR CARRITO
========================= */
function vaciarCarrito() {

    carrito = [];

    localStorage.removeItem("carrito");

    renderCarrito();
    actualizarContador();
}

/* =========================
   FINALIZAR COMPRA
========================= */
function finalizarCompra() {

    const usuario = localStorage.getItem("usuario");

    if (!usuario) {

        document.getElementById("mensaje-error").style.display = "block";

        setTimeout(() => {
            window.location.href = "/login";
        }, 2000);

        return;
    }

    document.getElementById("mensaje-error").style.display = "none";

    document.getElementById("btn-realizar-pago").style.display = "inline-block";
}

/* =========================
   REALIZAR PAGO
========================= */
function realizarPago() {

    document.getElementById("metodos-pago").style.display = "block";
}

/* =========================
   MÉTODOS DE PAGO
========================= */
document.addEventListener("change", function (e) {

    if (e.target.id === "mercadopago") {

        document.getElementById("datos-transferencia").style.display = "block";

    } else if (
        e.target.id === "visa" ||
        e.target.id === "mastercard" ||
        e.target.id === "transferencia"
    ) {

        document.getElementById("datos-transferencia").style.display = "none";
    }
});

/* =========================
   CONFIRMAR PAGO
========================= */
function confirmarPago() {

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    const pedido = {
        usuario: usuario.username,
        total: Number(document.getElementById("total-carrito").textContent)
    };

    fetch("/pedidos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(pedido)
    });

    carrito = [];

    localStorage.setItem("carrito", JSON.stringify(carrito));

    renderCarrito();
    actualizarContador();

    document.getElementById("metodos-pago").style.display = "none";
    document.getElementById("btn-realizar-pago").style.display = "none";

    document.getElementById("mensaje-compra").style.display = "block";
}

/* =========================
   INICIALIZACIÓN
========================= */
document.addEventListener("DOMContentLoaded", () => {

    renderCarrito();
    actualizarContador();
});
document.addEventListener("DOMContentLoaded", () => {

    const buscador = document.getElementById("buscador");

    if (!buscador) return;

    buscador.addEventListener("keyup", function () {

        const filtro = this.value.toLowerCase();
        const productos = document.querySelectorAll(".col-md-4");

        productos.forEach(p => {

            const texto = p.innerText.toLowerCase();

            if (texto.includes(filtro)) {
                p.style.display = "";
            } else {
                p.style.display = "none";
            }


        });

    });

});