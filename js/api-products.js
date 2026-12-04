const API_URL = "https://6b121be4346a7b14ea74a6d7.mockapi.io/api/v1/servicios";
const listaServicios = document.getElementById("lista-servicios");

async function cargarServicios() {
  try {
    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) {
      throw new Error("Error al consultar los servicios");
    }

    const servicios = await respuesta.json();
    listaServicios.textContent = "";

    servicios.forEach(servicio => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "servicio-card";

      tarjeta.innerHTML = `
        <div class="servicio-card__imagen">
          <img width="640" height="360">
        </div>
        <div class="servicio-card__cuerpo">
          <h3 class="servicio-card__titulo"></h3>
          <p class="servicio-card__descripcion"></p>
          <p class="servicio-card__precio"></p>
          <button type="button" class="servicio-card__agregar">Agregar al carrito</button>
        </div>
      `;

      const imagen = tarjeta.querySelector("img");
      imagen.src = servicio.imagen;
      imagen.alt = servicio.nombre;

      tarjeta.querySelector("h3").textContent = servicio.nombre;
      tarjeta.querySelector(".servicio-card__descripcion").textContent = servicio.descripcion;
      tarjeta.querySelector(".servicio-card__precio").textContent = "USD " + servicio.precio;

      tarjeta.querySelector(".servicio-card__agregar").addEventListener("click", () => {
        agregarAlCarrito(servicio);
      });

      listaServicios.appendChild(tarjeta);
    });
  } catch (error) {
    listaServicios.textContent = "No se pudieron cargar los servicios.";
    console.error(error);
  }
}

cargarServicios();


