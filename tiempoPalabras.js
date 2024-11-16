var tiempoPalabras = 10;

function generarStringAleatorioTiempo() {
  modo = "tiempo";
  tiempoPalabras = document.getElementById("numeroTiempo").value;
  // Selecciona 50 palabras al azar
  const palabrasAleatorias = [];
  for (let i = 0; i < tiempoPalabras * 2; i++) {
    const indice = Math.floor(Math.random() * palabrasMasUsadas.length);
    palabrasAleatorias.push(palabrasMasUsadas[indice]);
  }

  // Concatena las palabras en un string separadas por espacios
  const conjuntoPalabrasAleatorias = palabrasAleatorias.join(" ");

  ponerPruebaReinicio(conjuntoPalabrasAleatorias);
}

var intervalo;

function cuentaAtras(segundos) {
  intervalo = setInterval(function () {
    segundos--;
    console.log(segundos); // Puedes eliminar esta línea si no deseas mostrar el contador en la consola

    if (segundos === 0) {
      clearInterval(intervalo);
      calcularResultado();
    }
  }, 1000);
}
