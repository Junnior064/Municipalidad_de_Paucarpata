/* =====================================================
  transparencia.js — Portal de Transparencia
  Municipalidad Distrital de Paucarpata
===================================================== */

/* --------------------------------------------------
  1. ARREGLO BIDIMENSIONAL DE DOCUMENTOS
  [nombre, categoria, año, formato]
-------------------------------------------------- */
var documentos = [
  ["Plan de Desarrollo Concertado",         "Planificación",   "2026", "PDF"],
  ["Presupuesto Institucional de Apertura", "Presupuesto",     "2026", "PDF"],
  ["Memoria Anual de Gestión",              "Gestión",         "2025", "PDF"],
  ["Reglamento de Organización y Funciones","Normativa",       "2024", "PDF"],
  ["TUPA — Procedimientos Administrativos", "Trámites",        "2024", "PDF"],
  ["Plan de Seguridad Ciudadana",           "Seguridad",       "2026", "PDF"],
  ["Informe de Obras Ejecutadas",           "Infraestructura", "2026", "PDF"],
  ["Ejecución Presupuestal Trimestral",     "Presupuesto",     "2026", "PDF"]
];

/* --------------------------------------------------
  2. ARREGLO DE INDICADORES
  [titulo, valor, descripcion]
-------------------------------------------------- */
var indicadores = [
  ["Documentos publicados",   "8",     "Documentos disponibles en el portal"],
  ["Presupuesto ejecutado",   "72%",   "Del presupuesto institucional 2026"],
  ["Obras reportadas",        "6",     "Obras registradas en el distrito"],
  ["Solicitudes atendidas",   "1,240", "Solicitudes de información respondidas"]
];

/* --------------------------------------------------
  3. FUNCIÓN: GENERAR INDICADORES CON DOM (FOREACH)
-------------------------------------------------- */
function generarIndicadores() {
  var grid = document.getElementById("indicadoresGrid");
  if (!grid) return;

  grid.innerHTML = "";

  // FOREACH: recorrer cada elemento del arreglo
  indicadores.forEach(function(ind, indice) {
    var card = document.createElement("div");
    card.className = "value-card";

    card.innerHTML = 
      "<h3 style='font-size:28px;color:var(--green)'>" + ind[1] + "</h3>" +
      "<p><strong>" + ind[0] + "</strong></p>" +
      "<p style='color:var(--muted);font-size:13px'>" + ind[2] + "</p>";

    grid.appendChild(card);

    console.log("Indicador " + (indice + 1) + ": " + ind[0]);
  });
}
/* --------------------------------------------------
  4. FUNCIÓN: BUSCAR DOCUMENTOS (FOR + IF + DOM)
-------------------------------------------------- */
function buscarDocumentos() {
  var input    = document.getElementById("buscadorDoc");
  var resultado = document.getElementById("resultadoBusqueda");
  var tbody    = document.getElementById("cuerpoTablaDoc");

  if (!input || !tbody) return;

  var termino = input.value.trim().toLowerCase();
  var filas   = tbody.getElementsByTagName("tr");
  var encontrados = 0;

  // FOR: recorrer filas de la tabla con DOM
  for (var i = 0; i < filas.length; i++) {
    var textoFila = filas[i].getAttribute("data-nombre") || "";

    // IF-ELSE: mostrar u ocultar fila
    if (termino === "" || textoFila.indexOf(termino) !== -1) {
      filas[i].style.display = "";
      encontrados++;
    } else {
      filas[i].style.display = "none";
    }
  }

  // Mostrar resultado
  if (resultado) {
    if (termino === "") {
      resultado.textContent = "Mostrando todos los documentos (" + filas.length + ").";
    } else {
      resultado.textContent = "Se encontraron " + encontrados + " documento(s) para: \"" + input.value.trim() + "\".";
    }
  }
}

/* --------------------------------------------------
  5. FUNCIÓN: LIMPIAR BÚSQUEDA
-------------------------------------------------- */
function limpiarBusqueda() {
  var input    = document.getElementById("buscadorDoc");
  var resultado = document.getElementById("resultadoBusqueda");
  var tbody    = document.getElementById("cuerpoTablaDoc");

  if (input) input.value = "";
  if (resultado) resultado.textContent = "";

  // Mostrar todas las filas con WHILE
  if (tbody) {
    var filas = tbody.getElementsByTagName("tr");
    var i = 0;
    while (i < filas.length) {
      filas[i].style.display = "";
      i++;
    }
  }
}

/* --------------------------------------------------
  6. INICIALIZACIÓN
-------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  generarIndicadores();

  var btnBuscar  = document.getElementById("btnBuscar");
  var btnLimpiar = document.getElementById("btnLimpiar");
  var inputDoc   = document.getElementById("buscadorDoc");

  if (btnBuscar)  btnBuscar.addEventListener("click", buscarDocumentos);
  if (btnLimpiar) btnLimpiar.addEventListener("click", limpiarBusqueda);

  // Buscar en tiempo real al escribir
  if (inputDoc) {
    inputDoc.addEventListener("keyup", function () {
      buscarDocumentos();
    });
  }

  console.log("=== TRANSPARENCIA.JS CARGADO ===");
  console.log("Total documentos:", documentos.length);
  console.log("Indicadores generados:", indicadores.length);
});
