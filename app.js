// 1. Definición de la Clase (POO)
class Aplicacion {
  constructor(nombre, desarrollador, tamanio, estado) {
    this.id = Date.now() + Math.random(); // Identificador único para cada instancia
    this.nombre = nombre;
    this.desarrollador = desarrollador;
    this.tamanio = parseFloat(tamanio);
    this.estado = estado; // "Instalada" o "No instalada"
  }

  // Método propio de la clase para cambiar su estado
  cambiarEstado() {
    this.estado = this.estado === "Instalada" ? "No instalada" : "Instalada";
  }
}

// 2. Estado de la aplicación (Arreglo de objetos Aplicacion)
let tiendaApps = [
  new Aplicacion("Visual Studio Code", "Microsoft", 95.4, "Instalada"),
  new Aplicacion("Spotify", "Spotify AB", 140.0, "No instalada")
];

// 3. Referencias al DOM
const formApp = document.getElementById("form-app");
const listaApps = document.getElementById("lista-apps");
const btnContar = document.getElementById("btn-contar");
const resultadoContador = document.getElementById("resultado-contador");

// 4. Función para renderizar las tarjetas en el HTML
function renderizarAplicaciones() {
  listaApps.innerHTML = "";

  tiendaApps.forEach((app) => {
    const esInstalada = app.estado === "Instalada";

    // Crear elemento tarjeta
    const tarjeta = document.createElement("article");
    tarjeta.className = `tarjeta-app ${esInstalada ? "instalada" : ""}`;

    tarjeta.innerHTML = `
      <div>
        <h3>${app.nombre}</h3>
        <p><strong>Desarrollador:</strong> ${app.desarrollador}</p>
        <p><strong>Tamaño:</strong> ${app.tamanio} MB</p>
        <span class="badge ${esInstalada ? "instalada" : "no-instalada"}">
          ${app.estado}
        </span>
      </div>
      <div class="acciones-tarjeta">
        <button class="btn-estado" data-id="${app.id}">
          ${esInstalada ? "Desinstalar" : "Instalar"}
        </button>
        <button class="btn-eliminar" data-id="${app.id}">
          Eliminar
        </button>
      </div>
    `;

    listaApps.appendChild(tarjeta);
  });
}

// 5. Evento para agregar una nueva aplicación desde el formulario
formApp.addEventListener("submit", (e) => {
  e.preventDefault(); // Evita que la página se recargue

  const nombre = document.getElementById("nombre").value.trim();
  const desarrollador = document.getElementById("desarrollador").value.trim();
  const tamanio = document.getElementById("tamanio").value;
  const estado = document.getElementById("estado").value;

  // Instanciar nuevo objeto de la clase Aplicacion
  const nuevaApp = new Aplicacion(nombre, desarrollador, tamanio, estado);
  tiendaApps.push(nuevaApp);

  formApp.reset();
  renderizarAplicaciones();
});

// 6. Delegación de eventos en las tarjetas (Cambiar estado y Eliminar)
listaApps.addEventListener("click", (e) => {
  const idBoton = Number(e.target.dataset.id);
  if (!idBoton) return;

  // Botón Cambiar Estado
  if (e.target.classList.contains("btn-estado")) {
    const appEncontrada = tiendaApps.find((app) => app.id === idBoton);
    if (appEncontrada) {
      appEncontrada.cambiarEstado(); // Llamada al método del objeto
      renderizarAplicaciones();
    }
  }

  // Botón Eliminar
  if (e.target.classList.contains("btn-eliminar")) {
    tiendaApps = tiendaApps.filter((app) => app.id !== idBoton);
    renderizarAplicaciones();
  }
});

// 7. Evento para contar aplicaciones instaladas
btnContar.addEventListener("click", () => {
  const instaladas = tiendaApps.filter((app) => app.estado === "Instalada").length;
  resultadoContador.textContent = `Instaladas: ${instaladas} de ${tiendaApps.length}`;
});

// Carga inicial al abrir la página
renderizarAplicaciones();