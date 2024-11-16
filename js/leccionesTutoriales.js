// Objeto con los nombres y títulos de los videos
var videos = [
  { nombre: "video1.mp4", titulo: "Título del Video 1" },
  {
    nombre: "GuiaTecladosMecanicos.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
  {
    nombre: "1.mp4",
    titulo: "Guía sobre teclados mecánicos",
  },
];

// Función para crear las tarjetas de los videos
function crearTarjetas() {
  var videosContainer = document.getElementById("videos-container");
  videos.forEach(function (video) {
    var card = document.createElement("div");
    card.classList.add("video-card");
    card.innerHTML = `
        <video width="200" height="150" controls>
          <source src="public/videos/${video.nombre}" type="video/mp4">
          Tu navegador no soporta el elemento de video.
        </video>
        <h3>${video.titulo}</h3>
        <button class="cerrar-videos">X</button>
      `;
    videosContainer.appendChild(card);
  });
}

// Agregar event listener al botón de Ajustes
document
  .getElementById("lecciones-button")
  .addEventListener("click", function () {
    var videosContainer = document.getElementById("videos-container");
    videosContainer.innerHTML = ""; // Limpiar el contenedor de videos
    crearTarjetas(); // Crear las tarjetas de los videos
    videosContainer.classList.toggle("hidden"); // Mostrar/ocultar contenedor de videos
  });

// Event listener para cerrar el contenedor de videos
document.addEventListener("click", function (event) {
  if (event.target && event.target.classList.contains("cerrar-videos")) {
    document.getElementById("videos-container").classList.add("hidden");
  }
});
