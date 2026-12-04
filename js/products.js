let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function actualizarContador() {
  const cantidad = carrito.reduce((total, servicio) => {
    return total + servicio.cantidad;
  }, 0);

  document.getElementById("contador-carrito").textContent = cantidad;
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarContador();
  mostrarCarrito();
}

function agregarAlCarrito(servicio) {
  const existente = carrito.find(item => item.id === servicio.id);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ ...servicio, cantidad: 1 });
  }

  guardarCarrito();
}

function cambiarCantidad(id, cambio) {
  const servicio = carrito.find(item => item.id === id);

  if (servicio && servicio.cantidad + cambio >= 1) {
    servicio.cantidad += cambio;
    guardarCarrito();
  }
}

function eliminarServicio(id) {
  carrito = carrito.filter(item => item.id !== id);
  guardarCarrito();
}

function mostrarCarrito() {
  const lista = document.getElementById("lista-carrito");
  const boton = document.getElementById("finalizar-compra");

  lista.textContent = "";

  if (carrito.length === 0) {
    lista.textContent = "Tu carrito está vacío.";
  }

  carrito.forEach(servicio => {
    const fila = document.createElement("article");
    fila.className = "carrito__item";

    fila.innerHTML = `
      <div>
        <h3></h3>
        <p class="carrito__precio"></p>
      </div>
      <div class="carrito__cantidad">
        <button type="button" class="restar btn btn-outline-secondary" aria-label="Reducir cantidad">-</button>
        <span></span>
        <button type="button" class="sumar btn btn-outline-secondary" aria-label="Aumentar cantidad">+</button>
      </div>
      <strong class="carrito__subtotal"></strong>
      <button type="button" class="carrito__eliminar btn btn-outline-danger">Eliminar</button>
    `;

    fila.querySelector("h3").textContent = servicio.nombre;
    fila.querySelector(".carrito__precio").textContent = "USD " + servicio.precio;
    fila.querySelector(".carrito__cantidad span").textContent = servicio.cantidad;
    fila.querySelector(".carrito__subtotal").textContent =
      "USD " + (servicio.precio * servicio.cantidad);

    fila.querySelector(".restar").disabled = servicio.cantidad === 1;

    fila.querySelector(".restar").addEventListener("click", () => {
      cambiarCantidad(servicio.id, -1);
    });

    fila.querySelector(".sumar").addEventListener("click", () => {
      cambiarCantidad(servicio.id, 1);
    });

    fila.querySelector(".carrito__eliminar").addEventListener("click", () => {
      eliminarServicio(servicio.id);
    });

    lista.appendChild(fila);
  });

  const total = carrito.reduce((suma, servicio) => {
    return suma + servicio.precio * servicio.cantidad;
  }, 0);

  document.getElementById("total-carrito").textContent = "USD " + total;
  boton.disabled = carrito.length === 0;
}

document.getElementById("finalizar-compra").addEventListener("click", () => {
  if (carrito.length === 0) return;

  if (confirm("¿Confirmás la contratación simulada?")) {
    carrito = [];
    guardarCarrito();

    document.getElementById("mensaje-carrito").textContent =
      "Solicitud simulada correctamente. No se realizó ningún cobro.";
  }
});

actualizarContador();
mostrarCarrito();

