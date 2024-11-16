document.addEventListener("DOMContentLoaded", function () {
  const ajustesButton = document.getElementById("ajustes-button");
  const ajustesDiv = document.getElementById("ajustes-div");
  const textColorInput = document.getElementById("text-color");
  const backgroundColorInput = document.getElementById("background-color");
  const fontSizeInput = document.getElementById("font-size");
  const fontFamilySelect = document.getElementById("font-family");
  const cerrarAjustesButton = document.getElementById("cerrar-ajustes-button");

  ajustesButton.addEventListener("click", function () {
    ajustesDiv.style.display = "flex";
  });

  cerrarAjustesButton.addEventListener("click", function () {
    ajustesDiv.style.display = "none";
  });

  textColorInput.addEventListener("input", function () {
    const color = textColorInput.value;
    document.getElementById("texto-inicio").style.color = color;
    resaltarTextoInicio();
  });

  backgroundColorInput.addEventListener("input", function () {
    const color = backgroundColorInput.value;
    document.body.style.backgroundColor = color;
  });

  fontSizeInput.addEventListener("input", function () {
    const fontSize = fontSizeInput.value + "px";
    texto = document.getElementById("texto-inicio");
    texto.style.fontSize = fontSize;
  });

  fontSizeInput.addEventListener("input", function () {
    const fontSize = fontSizeInput.value;
    numeroScroll = fontSize * 1.5;
    const maxHeight = 4.5 * fontSize;

    texto = document.getElementById("texto-inicio");
    texto.style.fontSize = fontSize + "px";
    texto.style.maxHeight = maxHeight + "px";
  });

  fontFamilySelect.addEventListener("change", function () {
    const fontFamily = fontFamilySelect.value;
    document.getElementById("texto-inicio").style.fontFamily = fontFamily;
  });
});

// Obtener referencias a los inputs de color
var inputColorCorrecto = document.getElementById("color-correcto");
var inputColorIncorrecto = document.getElementById("color-incorrecto");

// Variables para almacenar los colores
var colorCorrecto = inputColorCorrecto.value;
var colorIncorrecto = inputColorIncorrecto.value;

// Event listener para el input de color correcto
inputColorCorrecto.addEventListener("input", function (event) {
  colorCorrecto = event.target.value;
  // Actualizar el texto resaltado
  resaltarTextoInicio();
});

// Event listener para el input de color incorrecto
inputColorIncorrecto.addEventListener("input", function (event) {
  colorIncorrecto = event.target.value;
  // Actualizar el texto resaltado
  resaltarTextoInicio();
});
