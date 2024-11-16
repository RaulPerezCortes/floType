// Función para cargar las lecciones en el select
var selectLecciones = document.getElementById("lecciones");
function cargarLecciones() {
  lecciones.forEach(function (leccion) {
    var option = document.createElement("option");
    option.value = leccion.id;
    option.textContent = leccion.nombre;
    selectLecciones.appendChild(option);
  });
}

var selectPractica = document.getElementById("practica");
// Función para cargar las prácticas de una lección en el select
function cargarPracticas(idLeccion) {
  var leccion = lecciones.find(function (l) {
    return l.id === idLeccion;
  });
  if (leccion) {
    selectPractica.innerHTML = ""; // Limpiar select
    leccion.hijos.forEach(function (practica) {
      var option = document.createElement("option");
      option.value = practica.id;
      option.textContent = practica.nombre;
      selectPractica.appendChild(option);
    });
  }
}

cargarLecciones();

// Event listener para cambiar las prácticas al cambiar la lección seleccionada
document.getElementById("lecciones").addEventListener("change", function () {
  modo = "lecciones";
  var selectedLeccionId = parseInt(this.value);
  var leccion = lecciones.find(function (l) {
    return l.id === selectedLeccionId;
  });
  cargarPracticas(selectedLeccionId);
  ponerPruebaReinicio(leccion.texto);
  ultimoElementoId = selectedLeccionId;
});

// Event listener para mostrar el texto de la lección/práctica al seleccionar una opción
document.getElementById("practica").addEventListener("change", function () {
  modo = "lecciones";
  var selectedPracticaId = parseInt(this.value);
  var leccionSeleccionadaId = parseInt(
    document.getElementById("lecciones").value
  );
  var leccion = lecciones.find(function (l) {
    return l.id === leccionSeleccionadaId;
  });
  var practica = leccion.hijos.find(function (p) {
    ultimoElementoId = selectedPracticaId;
    return p.id === selectedPracticaId;
  });

  ponerPruebaReinicio(practica.texto);
});

var ultimoElementoId = 1; // Variable para almacenar el último ID seleccionado
var mayorId = encontrarIdMasGrande();

// Función para buscar el siguiente elemento con un ID consecutivo al último seleccionado
function siguientePractica() {
  ultimoElementoId += 1;
  ponerPruebaReinicio(encontrarTextoPorId(ultimoElementoId));
  var numLeccion = encontrarPadrePorId(ultimoElementoId);
  var leccion = lecciones.find(function (l) {
    return l.id === numLeccion;
  });
  selectLecciones.value = leccion.id;
  cargarPracticas(leccion.id);
  if (ultimoElementoId >= mayorId) {
    var practica = leccion.hijos.find(function (p) {
      return p.id === mayorId;
    });
    alert(practica.id);
    selectPractica.value = practica.id;
  }
  if (numLeccion != ultimoElementoId) {
    var practica = leccion.hijos.find(function (p) {
      return p.id === ultimoElementoId;
    });
    selectPractica.value = practica.id;
  }
}

function encontrarTextoPorId(id) {
  var elemento = null;

  // Busca en las lecciones
  for (var i = 0; i < lecciones.length; i++) {
    if (lecciones[i].id === id) {
      elemento = lecciones[i];
      break;
    } else {
      // Busca en las prácticas de la lección actual
      for (var j = 0; j < lecciones[i].hijos.length; j++) {
        if (lecciones[i].hijos[j].id === id) {
          elemento = lecciones[i].hijos[j];
          break;
        }
      }
    }
  }

  if (elemento) {
    return elemento.texto;
  } else {
    return "Enhorabuena!!! Ya has terminado las lecciones";
  }
}

function encontrarPadrePorId(id) {
  var elementoPadreId = null;

  // Busca en las lecciones
  for (var i = 0; i < lecciones.length; i++) {
    // Verifica si el ID de la lección es menor o igual al ID dado
    if (lecciones[i].id <= id) {
      elementoPadreId = lecciones[i].id;
    } else {
      // Si el ID de la lección es mayor que el ID dado, termina la búsqueda
      break;
    }
  }

  return elementoPadreId;
}

function encontrarIdMasGrande() {
  var maxId = 0;

  // Recorrer el arreglo de lecciones y prácticas
  lecciones.forEach(function (leccion) {
    // Comparar el ID de la lección actual con el máximo actual
    if (leccion.id > maxId) {
      maxId = leccion.id;
    }

    // Recorrer las prácticas de la lección actual
    leccion.hijos.forEach(function (practica) {
      // Comparar el ID de la práctica actual con el máximo actual
      if (practica.id > maxId) {
        maxId = practica.id;
      }
    });
  });

  return maxId;
}
