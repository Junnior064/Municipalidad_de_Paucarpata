/* =====================================================
   seguridad.js — Seguridad Ciudadana
   Municipalidad Distrital de Paucarpata
   Requisitos cumplidos:
   - Tipos de datos: const, var, let
   - Arreglos unidimensionales y bidimensionales
   - Operadores lógicos y aritméticos
   - IF-ELSE, ELSE-IF, SWITCH-CASE
   - FOR, WHILE
   - Funciones con prompt, confirm, alert
   - DOM: getElementById, innerHTML, style, classList
   - Propiedades de navegación de nodos
===================================================== */

/* -------------------------------------------------- 
   1. TIPOS DE DATOS Y CONSTANTES
-------------------------------------------------- */
const TIPOS_INCIDENTE = ["Robo / Asalto", "Accidente de tránsito", "Pelea / Disturbio", "Ruido / Molestia", "Otro"];
const ESTADOS         = ["Pendiente", "En atención", "Resuelto"];
const MAX_INCIDENTES  = 20;


/* --------------------------------------------------
   CLASE: INCIDENTE
-------------------------------------------------- */
class Incidente {
  constructor(sector, tipo, fecha, estado) {
    this.sector = sector;
    this.tipo = tipo;
    this.fecha = fecha;
    this.estado = estado;
  }

  convertirAArreglo() {
    return [
      this.sector,
      this.tipo,
      this.fecha,
      this.estado
    ];
  }
}

/* --------------------------------------------------
   2. ARREGLO UNIDIMENSIONAL — Sectores del distrito
-------------------------------------------------- */
var sectoresDistrito = [
  "PJ Miguel Grau",
  "Urb. 15 de Agosto",
  "Pueblo Tradicional",
  "Av. Miguel Grau",
  "Sector Norte",
  "Urb. Las Flores",
  "PJ Los Ángeles"
];

/* --------------------------------------------------
   3. ARREGLO BIDIMENSIONAL — Incidentes iniciales
   Estructura: [sector, tipo, fecha, estado]
-------------------------------------------------- */
var arregloIncidentes = [
  ["PJ Miguel Grau",      "Robo / Asalto",          "2026-10-15", "Resuelto"],
  ["Av. Miguel Grau",     "Accidente de tránsito",  "2026-10-20", "Resuelto"],
  ["Pueblo Tradicional",  "Pelea / Disturbio",      "2026-11-01", "En atención"],
  ["Urb. 15 de Agosto",   "Ruido / Molestia",       "2026-11-05", "Pendiente"],
  ["Sector Norte",        "Robo / Asalto",          "2026-11-10", "En atención"]
];

// Copia del arreglo original para restaurar
var arregloOriginal = [];
for (var i = 0; i < arregloIncidentes.length; i++) {
  arregloOriginal.push(arregloIncidentes[i].slice());
}

/* --------------------------------------------------
   4. FUNCIÓN: DETERMINAR BADGE DE ESTADO (SWITCH-CASE)
-------------------------------------------------- */
function obtenerBadgeEstado(estado) {
  var claseCSS = "";
  switch (estado) {
    case "Pendiente":
      claseCSS = "badge badge-warning";
      break;
    case "En atención":
      claseCSS = "badge badge-info";
      break;
    case "Resuelto":
      claseCSS = "badge badge-success";
      break;
    default:
      claseCSS = "badge";
  }
  return '<span class="' + claseCSS + '">' + estado + '</span>';
}

/* --------------------------------------------------
   5. FUNCIÓN: DETERMINAR BADGE DE TIPO (IF-ELSE-IF)
-------------------------------------------------- */
function obtenerBadgeTipo(tipo) {
  var color = "";
  if (tipo === "Robo / Asalto") {
    color = "badge-danger";
  } else if (tipo === "Accidente de tránsito") {
    color = "badge-warning";
  } else if (tipo === "Pelea / Disturbio") {
    color = "badge-warning";
  } else if (tipo === "Ruido / Molestia") {
    color = "badge-info";
  } else {
    color = "badge";
  }
  return '<span class="badge ' + color + '">' + tipo + '</span>';
}

/* --------------------------------------------------
   6. FUNCIÓN: RENDERIZAR TABLA (FOR + DOM)
   Propiedades de nodo: innerHTML, children, parentElement
-------------------------------------------------- */
function renderizarTabla(datos) {
  var tbody = document.getElementById("tablaIncidentes");
  var contador = document.getElementById("contadorIncidentes");
  if (!tbody) return;

  // Limpiar tabla con DOM
  tbody.innerHTML = "";

  // Verificar si hay datos
  if (datos.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--muted)">No hay incidentes registrados.</td></tr>';
    if (contador) contador.textContent = "Total: 0 incidentes.";
    return;
  }

  // FOR: recorrer arreglo bidimensional y construir filas
  for (var i = 0; i < datos.length; i++) {
    var fila = datos[i];
    var sector = fila[0];
    var tipo   = fila[1];
    var fecha  = fila[2];
    var estado = fila[3];

    // Crear fila con innerHTML
    var tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + (i + 1) + "</td>" +
      "<td>" + sector + "</td>" +
      "<td>" + obtenerBadgeTipo(tipo) + "</td>" +
      "<td>" + fecha + "</td>" +
      "<td>" + obtenerBadgeEstado(estado) + "</td>";

    tbody.appendChild(tr);
  }

  // Actualizar contador
  if (contador) {
    contador.textContent = "Total registrado: " + datos.length + " incidente(s).";
  }
}

/* --------------------------------------------------
   7. FUNCIÓN: INGRESAR INCIDENTE (prompt + confirm)
-------------------------------------------------- */
function ingresarIncidente() {
  // Verificar límite con IF
  if (arregloIncidentes.length >= MAX_INCIDENTES) {
    alert("⚠ Se alcanzó el límite máximo de " + MAX_INCIDENTES + " incidentes.");
    return;
  }

  // Usar prompt para ingresar sector
  var sector = prompt("Ingrese el sector o urbanización:");
  if (sector === null || sector.trim() === "") {
    alert("Operación cancelada. El sector es obligatorio.");
    return;
  }

  // Usar prompt para ingresar tipo
  var opciones = "Tipos disponibles:\n";
  for (var i = 0; i < TIPOS_INCIDENTE.length; i++) {
    opciones += (i + 1) + ". " + TIPOS_INCIDENTE[i] + "\n";
  }
  var opcionStr = prompt(opciones + "\nIngrese el número del tipo (1-" + TIPOS_INCIDENTE.length + "):");

  // Validar con IF-ELSE
  var opcion = parseInt(opcionStr);
  var tipo = "";
  if (isNaN(opcion) || opcion < 1 || opcion > TIPOS_INCIDENTE.length) {
    alert("Número inválido. Se asignará 'Otro'.");
    tipo = "Otro";
  } else {
    tipo = TIPOS_INCIDENTE[opcion - 1];
  }

  // Fecha actual
  var hoy = new Date();
  var anio = hoy.getFullYear();
  var mes  = String(hoy.getMonth() + 1).padStart(2, "0");
  var dia  = String(hoy.getDate()).padStart(2, "0");
  var fecha = anio + "-" + mes + "-" + dia;

  // Confirmar antes de registrar
  var confirmacion = confirm(
    "¿Confirmar registro?\n\nSector: " + sector.trim() +
    "\nTipo: " + tipo +
    "\nFecha: " + fecha
  );

  if (confirmacion) {
    // Agregar al arreglo bidimensional
    var nuevoIncidente = new Incidente(
        sector.trim(), tipo, fecha, "Pendiente");
    arregloIncidentes.push(nuevoIncidente.convertirAArreglo());
    renderizarTabla(arregloIncidentes);
    alert("✔ Incidente registrado correctamente.");
  } else {
    alert("Registro cancelado.");
  }
}

/* --------------------------------------------------
   8. FUNCIÓN: BUSCAR INCIDENTE (FOR + IF)
-------------------------------------------------- */
function buscarIncidente() {
  var termino = prompt("Ingrese el sector a buscar:");
  if (termino === null || termino.trim() === "") {
    alert("Búsqueda cancelada.");
    return;
  }

  var resultados = [];
  var terminoLower = termino.trim().toLowerCase();

  // FOR: recorrer y filtrar
  for (var i = 0; i < arregloIncidentes.length; i++) {
    if (arregloIncidentes[i][0].toLowerCase().indexOf(terminoLower) !== -1) {
      resultados.push(arregloIncidentes[i]);
    }
  }

  // IF-ELSE: mostrar resultado
  if (resultados.length > 0) {
    renderizarTabla(resultados);
    var divResultado = document.getElementById("resultadoBusqueda");
    var tituloR = document.getElementById("tituloBusqueda");
    var detalleR = document.getElementById("detalleBusqueda");
    if (divResultado) {
      tituloR.textContent = "Resultados para: \"" + termino.trim() + "\"";
      detalleR.textContent = "Se encontraron " + resultados.length + " incidente(s).";
      divResultado.style.display = "block";
    }
  } else {
    alert("No se encontraron incidentes para: \"" + termino.trim() + "\".");
    renderizarTabla(arregloIncidentes);
  }
}

/* --------------------------------------------------
   9. FUNCIÓN: MOSTRAR ARREGLO ORIGINAL (FOR)
-------------------------------------------------- */
function mostrarOriginal() {
  // Restaurar desde la copia original
  arregloIncidentes = [];
  for (var i = 0; i < arregloOriginal.length; i++) {
    arregloIncidentes.push(arregloOriginal[i].slice());
  }
  renderizarTabla(arregloIncidentes);

  var divResultado = document.getElementById("resultadoBusqueda");
  if (divResultado) divResultado.style.display = "none";

  alert("ℹ Se restauró la lista original con " + arregloIncidentes.length + " incidente(s).");
}

/* --------------------------------------------------
   10. FUNCIÓN: ORDENAR POR SECTOR (BURBUJA)
    Algoritmo de ordenamiento burbuja
    Estructura repetitiva FOR anidada
-------------------------------------------------- */
function ordenarIncidentes() {
  var n = arregloIncidentes.length;
  var temp;

  // FOR externo
  for (var i = 0; i < n - 1; i++) {
    // FOR interno (burbuja)
    for (var j = 0; j < n - i - 1; j++) {
      // Comparar sector (índice 0)
      if (arregloIncidentes[j][0] > arregloIncidentes[j + 1][0]) {
        // Intercambiar
        temp = arregloIncidentes[j];
        arregloIncidentes[j] = arregloIncidentes[j + 1];
        arregloIncidentes[j + 1] = temp;
      }
    }
  }

  renderizarTabla(arregloIncidentes);
  alert("✔ Incidentes ordenados alfabéticamente por sector.");
}

/* --------------------------------------------------
   11. FUNCIÓN: ELIMINAR ÚLTIMO (WHILE + DOM)
-------------------------------------------------- */
function eliminarUltimo() {
  if (arregloIncidentes.length === 0) {
    alert("⚠ No hay incidentes para eliminar.");
    return;
  }

  var ultimo = arregloIncidentes[arregloIncidentes.length - 1];
  var conf = confirm("¿Eliminar el último incidente?\n\nSector: " + ultimo[0] + "\nTipo: " + ultimo[1]);

  if (conf) {
    arregloIncidentes.pop();
    renderizarTabla(arregloIncidentes);
    alert("✔ Incidente eliminado. Quedan " + arregloIncidentes.length + " incidente(s).");
  }
}

/* --------------------------------------------------
   12. FUNCIÓN: LLAMAR EMERGENCIA (alert + switch)
-------------------------------------------------- */
function llamarEmergencia() {
  var opcion = prompt(
    "EMERGENCIAS - Seleccione:\n" +
    "1. Serenazgo (054-465646)\n" +
    "2. PNP (105)\n" +
    "3. Bomberos (116)\n" +
    "4. SAMU (106)\n\n" +
    "Ingrese el número (1-4):"
  );

  var numero = "";
  switch (opcion) {
    case "1":
      numero = "054-465646 (Serenazgo)";
      break;
    case "2":
      numero = "105 (PNP)";
      break;
    case "3":
      numero = "116 (Bomberos)";
      break;
    case "4":
      numero = "106 (SAMU)";
      break;
    default:
      alert("Opción no válida.");
      return;
  }

  alert("📞 Llame al: " + numero + "\n\nEsta es una demostración. En caso real marque el número directamente.");
}

/* --------------------------------------------------
   13. MODAL: REGISTRAR INCIDENTE (DOM)
-------------------------------------------------- */
function abrirModalIncidente() {
  var modal = document.getElementById("modalIncidente");
  if (modal) modal.style.display = "flex";
}

function cerrarModalIncidente() {
  var modal = document.getElementById("modalIncidente");
  if (modal) modal.style.display = "none";
  var form = document.getElementById("formIncidente");
  if (form) form.reset();
}

/* --------------------------------------------------
   14. INICIALIZACIÓN — DOMContentLoaded
-------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {

  // Renderizar tabla inicial
  renderizarTabla(arregloIncidentes);

  // Botones de la barra de herramientas JS
  var btnIngresar = document.getElementById("btnIngresarIncidente");
  var btnBuscar   = document.getElementById("btnBuscarIncidente");
  var btnOriginal = document.getElementById("btnMostrarOriginal");
  var btnOrdenar  = document.getElementById("btnOrdenarIncidentes");
  var btnEliminar = document.getElementById("btnEliminarUltimo");
  var btnEmerg    = document.getElementById("btnLlamarEmergencia");
  var btnRegistrar = document.getElementById("btnRegistrarIncidente");

  if (btnIngresar) btnIngresar.addEventListener("click", ingresarIncidente);
  if (btnBuscar)   btnBuscar.addEventListener("click", buscarIncidente);
  if (btnOriginal) btnOriginal.addEventListener("click", mostrarOriginal);
  if (btnOrdenar)  btnOrdenar.addEventListener("click", ordenarIncidentes);
  if (btnEliminar) btnEliminar.addEventListener("click", eliminarUltimo);
  if (btnEmerg)    btnEmerg.addEventListener("click", llamarEmergencia);
  if (btnRegistrar) btnRegistrar.addEventListener("click", abrirModalIncidente);

  // Modal de incidente
  var btnClose   = document.getElementById("modalIncidenteClose");
  var btnCancelar = document.getElementById("btnCancelarIncidente");
  var formInc    = document.getElementById("formIncidente");

  if (btnClose)   btnClose.addEventListener("click", cerrarModalIncidente);
  if (btnCancelar) btnCancelar.addEventListener("click", cerrarModalIncidente);

  if (formInc) {
    formInc.addEventListener("submit", function (e) {
      e.preventDefault();
      var sector = document.getElementById("inc-sector").value.trim();
      var tipo   = document.getElementById("inc-tipo").value;
      var fecha  = document.getElementById("inc-fecha").value;

      // Validación IF-ELSE
      if (sector === "" || tipo === "" || fecha === "") {
        alert("⚠ Complete todos los campos obligatorios.");
        return;
      }

      // Mapear valor del select a texto
      var tipoTexto = "";
      switch (tipo) {
        case "robo":      tipoTexto = "Robo / Asalto"; break;
        case "accidente": tipoTexto = "Accidente de tránsito"; break;
        case "pelea":     tipoTexto = "Pelea / Disturbio"; break;
        case "ruido":     tipoTexto = "Ruido / Molestia"; break;
        default:          tipoTexto = "Otro";
      }

      var nuevoIncidente = new Incidente(
      sector, tipoTexto, fecha, "Pendiente");
      arregloIncidentes.push(nuevoIncidente.convertirAArreglo());
      renderizarTabla(arregloIncidentes);
      cerrarModalIncidente();
      alert("✔ Incidente registrado correctamente.");
    });
  }

  // Cerrar modal al hacer clic fuera
  var modalInc = document.getElementById("modalIncidente");
  if (modalInc) {
    modalInc.addEventListener("click", function (e) {
      if (e.target === modalInc) cerrarModalIncidente();
    });
  }

  // Resultado de búsqueda
  console.log("=== SEGURIDAD.JS CARGADO ===");
  console.log("Sectores del distrito:", sectoresDistrito);
  console.log("Total incidentes iniciales:", arregloIncidentes.length);
});
