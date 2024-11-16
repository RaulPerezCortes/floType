// Agregar un event listener al documento para escuchar las pulsaciones de teclado
document.addEventListener("keydown", function (event) {
  // Obtener el código de la tecla pulsada
  var codigoTecla = event.keyCode;

  // Verificar si se ha presionado la tecla "Enter" (código 13)
  if (codigoTecla === 27) {
    // Enfocar el input oculto
    document.getElementById("texto-usuario").focus();
  }
});

document.getElementById("texto-usuario").focus();

// Función para seleccionar un texto al azar
function seleccionarTextoAleatorio(textos) {
  return textos[Math.floor(Math.random() * textos.length)];
}

// Texto de práctica inicial
var textoInicio = seleccionarTextoAleatorio(textosPractica);

document
  .getElementById("texto-usuario")
  .addEventListener("input", function (event) {
    resaltarTextoInicio();
    var textoUsuario = event.target.value;
    if (textoUsuario.length === textoInicio.length) {
      calcularResultado();
    }
  });

var caracteresSuma = [];

function inicializarCaracteresSuma() {
  var lineas = [];
  var caracteresEnLinea = 0;

  for (var i = 0; i < textoInicio.length; i++) {
    var caracter = textoInicio[i];

    // Contar caracteres y hacer saltos de línea si se excede el límite de 50 caracteres
    if (caracter === " " && caracteresEnLinea >= 50) {
      lineas.push(caracteresEnLinea + 1); // Guardar la longitud de la línea
      caracteresEnLinea = 0; // Reiniciar el contador
    } else {
      caracteresEnLinea++;
    }
  }

  // Agregar la última línea al array de líneas
  lineas.push(caracteresEnLinea);

  // Calcular la suma acumulativa de caracteres de las líneas
  var suma = 0;
  for (var j = 0; j < lineas.length; j++) {
    suma += lineas[j];
    caracteresSuma.push(suma);
  }
}

// Llamar a la función de inicialización al cargar la página
window.onload = function () {
  inicializarCaracteresSuma();
};

var colorTextoUsuario = "black";
var colorCorrecto = "#00FF00"; // Color verde para correcto
var colorIncorrecto = "#FF0000"; // Color rojo para incorrecto
var numeroScroll = 48;

var textoUsuarioAnterior = "";
var caracteresCorrectos = 0;
var caracteresIncorrectos = 0;
var vecesActualizado = 0;

var PrimeraVez = true;
var textoResaltado = "";

// Función para resaltar el texto inicial
function resaltarTextoInicio() {
  if (PrimeraVez) {
    textoResaltado = "";
  }
  var textoUsuario = document.getElementById("texto-usuario").value;
  var textoInicioElement = document.getElementById("texto-inicio");
  textoAnterior = textoInicioElement;

  var caracteresEnLinea = 0;

  if (textoUsuarioAnterior == "" && textoUsuario != "") {
    tiempoInicio = Date.now();
    if (modo == "tiempo") {
      cuentaAtras(tiempoPalabras);
    }
  }
  if (textoUsuario > textoUsuarioAnterior) {
    if (
      textoUsuario[textoUsuario.length - 1] ==
      textoInicio[textoUsuario.length - 1]
    ) {
      caracteresCorrectos += 1;
      document.getElementById(
        "letra" + (textoUsuario.length - 1).toString()
      ).style.background = colorCorrecto;
    } else {
      caracteresIncorrectos += 1;
      document.getElementById(
        "letra" + (textoUsuario.length - 1).toString()
      ).style.background = colorIncorrecto;
    }
  } else {
    try {
      document.getElementById(
        "letra" + textoUsuario.length.toString()
      ).style.background = "transparent";
    } catch {}
  }

  textoUsuarioAnterior = textoUsuario;

  if (PrimeraVez) {
    for (var i = 0; i < textoInicio.length; i++) {
      var caracter = textoInicio[i];

      // Agregar el caracter al texto resaltado con el estilo correspondiente
      textoResaltado += '<span id="letra' + i + '">' + caracter + "</span>";

      // Contar caracteres y hacer saltos de línea si se excede el límite de 50 caracteres
      if (caracter === " " && caracteresEnLinea >= 50) {
        textoResaltado += "<br>"; // Agregar un salto de línea
        caracteresEnLinea = 0; // Reiniciar el contador
      } else {
        caracteresEnLinea++;
      }
    }
  }

  // Actualizar el HTML del elemento "texto-inicio"
  if (PrimeraVez) {
    PrimeraVez = false;
    textoInicioElement.innerHTML = textoResaltado;
  }

  // Si el número de caracteres en el texto del usuario coincide con alguno de los valores de caracteresSuma (excepto el primero), hacer scroll hacia abajo
  for (var k = 1; k < caracteresSuma.length; k++) {
    if (caracteresSuma[k] === textoUsuario.length) {
      textoInicioElement.scrollTop += numeroScroll; // Cambiar el valor según sea necesario
      caracteresSuma.splice(k, 1); // Eliminar el valor del array
      break; // Salir del bucle una vez se haya hecho el scroll
    }
  }
}

var textoAnterior = "";
var modo = "texto";

function reiniciarPrueba() {
  if (modo == "texto") {
    textos();
  } else if (modo == "palabras") {
    generarStringAleatorio();
  } else if (modo == "tiempo") {
    generarStringAleatorioTiempo();
  } else if (modo == "lecciones") {
    siguientePractica();
  }
}

function textos() {
  modo = "texto";
  var nuevoTexto = "";

  // Seleccionar un nuevo texto al azar hasta que sea diferente al texto anterior
  do {
    nuevoTexto = seleccionarTextoAleatorio(textosPractica);
  } while (nuevoTexto === textoAnterior);
  ponerPruebaReinicio(nuevoTexto);

  // Asignar el nuevo texto y actualizar el texto anterior
}

resaltarTextoInicio(); // Para que el texto resaltado se muestre desde el principio

function ponerPruebaReinicio(texto) {
  PrimeraVez = true;
  clearInterval(intervalo);
  textoInicio = texto;
  textoAnterior = texto;

  // Limpiar el área de texto y los resultados anteriores
  document.getElementById("texto-usuario").value = "";
  document.getElementById("resultado").innerHTML = "";
  textoUsuarioAnterior = "";
  caracteresCorrectos = 0;
  caracteresIncorrectos = 0;

  // Reinicializar caracteresSuma
  caracteresSuma = [];

  // Reinicializar el texto de inicio resaltado
  resaltarTextoInicio();

  // Reiniciar el tiempo de inicio
  tiempoInicio = Date.now();

  // Reiniciar el scroll
  var textoInicioElement = document.getElementById("texto-inicio");
  textoInicioElement.scrollTop = 0;

  // Volver a calcular caracteresSuma
  inicializarCaracteresSuma();

  // Enfocar el input
  document.getElementById("texto-usuario").focus();
}

function reiniciarPruebaIgual() {
  ponerPruebaReinicio(textoInicio);
}
