var resultadosContainer = document.getElementById("resultados-container");

function calcularResultado() {
  var textoUsuario = document.getElementById("texto-usuario").value;

  // Cálculo de resultados
  var palabrasInicio = textoInicio.split(" ");
  var palabrasUsuario = textoUsuario.split(" ");

  var palabrasIncorrectas = palabrasInicio.filter(function (word, index) {
    return word !== palabrasUsuario[index];
  });

  var aciertos = caracteresCorrectos;

  var fallos = caracteresIncorrectos;
  var total = aciertos + fallos;
  var precision = (aciertos / total) * 100;

  var tiempoTranscurrido = calcularTiempo();
  var palabrasPorMinuto = aciertos / 5 / (tiempoTranscurrido / 60);

  // Mostrar resultados en un div con posición absoluta

  resultadosContainer.classList.remove("hidden");
  resultadosContainer.innerHTML = resultadosContainer.innerHTML = `
  <p>${aciertos}/${fallos}</p>
  <p>Precisión: ${precision.toFixed(2)}%</p>
  <p>Tiempo transcurrido ${tiempoTranscurrido.toFixed(2)}s</p>
  <p class="wpm">WPM: ${palabrasPorMinuto.toFixed(2)}</p>
  <div id="botonReset">
    <button id="reset" onclick="reiniciarPruebaResultado()">
      <span class="material-symbols-outlined"> chevron_right </span>
    </button>
    <button id="reset" onclick="reiniciarPruebaIgualResultado()">
      <span class="material-symbols-outlined"> sync </span>
    </button>
    <button id="botonCerrarResultados">
      <span class="material-symbols-outlined"> close </span>
    </button>
  </div>
`;

  // Agregar evento de clic al botón de cerrar
  var botonCerrarResultados = document.getElementById("botonCerrarResultados");
  botonCerrarResultados.addEventListener("click", function () {
    resultadosContainer.classList.add("hidden");
  });
}

var tiempoInicio = null;

document.getElementById("texto-usuario").addEventListener("input", function () {
  // Iniciar el temporizador si es la primera interacción del usuario y el texto no está vacío
  if (!tiempoInicio && this.value.trim() !== "") {
    tiempoInicio = Date.now();
  }
});

function calcularTiempo() {
  if (tiempoInicio) {
    var tiempoActual = Date.now();
    return (tiempoActual - tiempoInicio) / 1000; // Convertir a segundos
  } else {
    return 0; // Si el temporizador no ha iniciado, el tiempo es cero
  }
}

function reiniciarPruebaIgualResultado() {
  reiniciarPruebaIgual();
  resultadosContainer.classList.add("hidden");
}

function reiniciarPruebaResultado() {
  reiniciarPrueba();
  resultadosContainer.classList.add("hidden");
}
