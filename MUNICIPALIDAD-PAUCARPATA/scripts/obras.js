/* =====================================================
   obras.js — Obras y Proyectos
   Municipalidad Distrital de Paucarpata
===================================================== */

/* --------------------------------------------------
   1. ARREGLO BIDIMENSIONAL DE OBRAS
   [codigo, nombre, sector, inversion, estado, avance]
-------------------------------------------------- */
var catalogoObras = [
  ["OBR-001", "Construcción de áreas deportivas",      "PJ Miguel Grau",      "850,000",   "En ejecución", "75%"],
  ["OBR-002", "Modernización Av. Miguel Grau",         "Zona central",        "1,200,000", "Ejecutada",    "100%"],
  ["OBR-003", "Mejoramiento de parques distritales",   "Diversos sectores",   "620,000",   "En ejecución", "40%"],
  ["OBR-004", "Renovación Av. Jhon F. Kennedy",        "Urb. 15 de Agosto",   "980,000",   "Ejecutada",    "100%"],
  ["OBR-005", "Ampliación de red de agua potable",     "Sector norte",        "1,500,000", "Programada",   "0%"],
  ["OBR-006", "Construcción de polideportivo municipal","Pueblo Tradicional", "2,100,000", "Programada",   "0%"]
];

/* --------------------------------------------------
   2. FUNCIÓN: BADGE DE ESTADO (SWITCH-CASE)
-------------------------------------------------- */
function badgeEstadoObra(estado) {
  var clase = "";
  switch (estado) {
    case "En ejecución": clase = "badge-warning"; break;
    case "Ejecutada":    clase = "badge-success"; break;
    case "Programada":   clase = "badge-info";    break;
    default:             clase = "badge";
  }
  return '<span class="badge ' + clase + '">' + estado + '</span>';
}

/* --------------------------------------------------
   3. FUNCIÓN: FILTRAR TABLA POR ESTADO (FOR + IF)
-------------------------------------------------- */
function filtrarObras() {
  var select   = document.getElementById("filtroEstadoObra");
  var tbody    = document.getElementById("tablaObras");
  var totalEl  = document.getElementById("totalObras");
  if (!select || !tbody) return;

  var filtro   = select.value;
  var filas    = tbody.getElementsByTagName("tr");
  var visibles = 0;

  // FOR: recorrer filas
  for (var i = 0; i < filas.length; i++) {
    var estadoCelda = filas[i].getAttribute("data-estado") || "";

    // IF-ELSE: filtrar
    if (filtro === "todas" || estadoCelda === filtro) {
      filas[i].style.display = "";
      visibles++;
    } else {
      filas[i].style.display = "none";
    }
  }

  if (totalEl) {
    totalEl.textContent = "Mostrando " + visibles + " obra(s).";
  }
}

/* --------------------------------------------------
   4. FUNCIÓN: CONSULTAR OBRA POR CÓDIGO (SWITCH + FOR)
-------------------------------------------------- */
function consultarObra() {
  var inputCodigo  = document.getElementById("inputCodigoObra");
  var divResultado = document.getElementById("resultadoObra");
  if (!inputCodigo || !divResultado) return;

  var codigo = inputCodigo.value.trim().toUpperCase();

  // IF: validar entrada
  if (codigo === "") {
    alert("⚠ Ingrese un código de obra (Ej: OBR-001).");
    return;
  }

  // FOR: buscar en el arreglo
  var obraEncontrada = null;
  for (var i = 0; i < catalogoObras.length; i++) {
    if (catalogoObras[i][0] === codigo) {
      obraEncontrada = catalogoObras[i];
      break;
    }
  }

  // IF-ELSE: mostrar resultado
  if (obraEncontrada !== null) {
    var estado = obraEncontrada[4];
    var mensaje = "";

    // SWITCH-CASE para mensaje según estado
    switch (estado) {
      case "En ejecución":
        mensaje = "Esta obra está actualmente en ejecución. Avance: " + obraEncontrada[5] + ".";
        break;
      case "Ejecutada":
        mensaje = "Esta obra fue completada exitosamente al 100%.";
        break;
      case "Programada":
        mensaje = "Esta obra está programada para iniciar. Aún no ha comenzado.";
        break;
      default:
        mensaje = "Estado no definido.";
    }

    divResultado.innerHTML =
      "<strong>" + obraEncontrada[0] + " — " + obraEncontrada[1] + "</strong><br>" +
      "Sector: " + obraEncontrada[2] + " | " +
      "Inversión: S/ " + obraEncontrada[3] + "<br>" +
      badgeEstadoObra(estado) + " " + mensaje;
    divResultado.style.display = "block";
    divResultado.style.borderLeftColor = "var(--green)";
  } else {
    divResultado.textContent = "No se encontró ninguna obra con el código: " + codigo;
    divResultado.style.display = "block";
    divResultado.style.borderLeftColor = "var(--red)";
  }
}

/* --------------------------------------------------
   5. FUNCIÓN: ABRIR MODAL DE DETALLE DE OBRA 
-------------------------------------------------- */
function abrirModalObra(codigo, nombre, estado, avance, inversion, ubicacion) {
  var modal = document.getElementById("modalObra");
  if (!modal) return;

  document.getElementById("modalObraTitulo").textContent   = nombre;
  document.getElementById("modalObraCodigo").textContent   = codigo;
  document.getElementById("modalObraEstado").innerHTML     = badgeEstadoObra(estado);
  document.getElementById("modalObraAvance").textContent   = avance;
  document.getElementById("modalObraInversion").textContent = inversion;
  document.getElementById("modalObraUbicacion").textContent = ubicacion;

  modal.style.display = "flex";
}

function cerrarModalObra() {
  var modal = document.getElementById("modalObra");
  if (modal) modal.style.display = "none";
}

/* --------------------------------------------------
   6. INICIALIZACIÓN
-------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {

  // Filtro de estado
  var selectFiltro = document.getElementById("filtroEstadoObra");
  if (selectFiltro) selectFiltro.addEventListener("change", filtrarObras);

  // Botón consultar por código
  var btnConsultar = document.getElementById("btnConsultarObra");
  if (btnConsultar) btnConsultar.addEventListener("click", consultarObra);

  // Permitir consultar con Enter
  var inputCod = document.getElementById("inputCodigoObra");
  if (inputCod) {
    inputCod.addEventListener("keyup", function (e) {
      if (e.key === "Enter") consultarObra();
    });
  }

  // Cerrar modal de obra
  var btnClose = document.getElementById("modalObraClose");
  var btnCerrar = document.getElementById("modalObraCerrarBtn");
  if (btnClose)  btnClose.addEventListener("click", cerrarModalObra);
  if (btnCerrar) btnCerrar.addEventListener("click", cerrarModalObra);

  var modalObra = document.getElementById("modalObra");
  if (modalObra) {
    modalObra.addEventListener("click", function (e) {
      if (e.target === modalObra) cerrarModalObra();
    });
  }

  // Total inicial
  var totalEl = document.getElementById("totalObras");
  if (totalEl) totalEl.textContent = "Mostrando " + catalogoObras.length + " obra(s).";

  console.log("=== OBRAS.JS CARGADO ===");
  console.log("Total obras:", catalogoObras.length);
});
