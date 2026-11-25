/* =====================================================
   presupuesto.js — Presupuesto Participativo
   Municipalidad Distrital de Paucarpata
===================================================== */

/* --------------------------------------------------
   1. CONSTANTES Y ARREGLOS
-------------------------------------------------- */
const PUNTAJE_TIPO = {
  educacion:       25,
  salud:           30,
  infraestructura: 20,
  deporte:         15,
  ambiente:        18,
  seguridad:       22
};

// Arreglo de inscritos (unidimensional de objetos)
var arregloInscritos = [];

/* --------------------------------------------------
   2. FUNCIÓN: CALCULAR PRIORIDAD (IF-ELSE ANIDADO)
-------------------------------------------------- */
function calcularPrioridad() {
  var inputBenef  = document.getElementById("calcBeneficiarios");
  var inputCosto  = document.getElementById("calcCosto");
  var selectTipo  = document.getElementById("calcTipo");
  var divResult   = document.getElementById("resultadoCalculo");
  var nivelEl     = document.getElementById("nivelPrioridad");
  var detalleEl   = document.getElementById("detallePrioridad");
  var puntajeEl   = document.getElementById("puntajePrioridad");

  if (!inputBenef || !inputCosto || !selectTipo || !divResult) return;

  var beneficiarios = parseInt(inputBenef.value);
  var costo         = parseInt(inputCosto.value);
  var tipo          = selectTipo.value;

  // Validación IF-ELSE
  if (isNaN(beneficiarios) || beneficiarios <= 0) {
    alert("⚠ Ingrese un número válido de beneficiarios.");
    return;
  }
  if (isNaN(costo) || costo <= 0) {
    alert("⚠ Ingrese un costo estimado válido.");
    return;
  }
  if (tipo === "") {
    alert("⚠ Seleccione el tipo de proyecto.");
    return;
  }

  // Calcular puntaje por beneficiarios (operadores aritméticos)
  var puntajeBenef = 0;
  if (beneficiarios >= 5000) {
    puntajeBenef = 40;
  } else if (beneficiarios >= 2000) {
    puntajeBenef = 30;
  } else if (beneficiarios >= 1000) {
    puntajeBenef = 20;
  } else if (beneficiarios >= 500) {
    puntajeBenef = 10;
  } else {
    puntajeBenef = 5;
  }

  // Calcular puntaje por costo (IF-ELSE anidado)
  var puntajeCosto = 0;
  if (costo <= 100000) {
    puntajeCosto = 30;
  } else if (costo <= 500000) {
    puntajeCosto = 20;
  } else if (costo <= 1000000) {
    puntajeCosto = 10;
  } else {
    puntajeCosto = 5;
  }

  // Puntaje por tipo
  var puntajeTipo = PUNTAJE_TIPO[tipo] || 10;

  // Puntaje total
  var puntajeTotal = puntajeBenef + puntajeCosto + puntajeTipo;

  // Determinar nivel con IF-ELSE-IF
  var nivel = "";
  var descripcion = "";
  var colorFondo = "";

  if (puntajeTotal >= 80) {
    nivel       = "🏆 Prioridad ALTA";
    descripcion = "El proyecto tiene excelentes condiciones para ser aprobado. Alto impacto comunitario, costo razonable y categoría estratégica.";
    colorFondo  = "#e7f1eb";
  } else if (puntajeTotal >= 60) {
    nivel       = "⭐ Prioridad MEDIA-ALTA";
    descripcion = "El proyecto es viable y tiene buen impacto. Puede ser aprobado con ajustes menores en el sustento técnico.";
    colorFondo  = "#fff8df";
  } else if (puntajeTotal >= 40) {
    nivel       = "⚠ Prioridad MEDIA";
    descripcion = "El proyecto requiere mayor sustento. Revisa el número de beneficiarios o considera reducir el costo estimado.";
    colorFondo  = "#fff3cd";
  } else {
    nivel       = "❌ Prioridad BAJA";
    descripcion = "El proyecto necesita reevaluación. Considera ampliar el impacto o presentarlo en una categoría diferente.";
    colorFondo  = "#fdecea";
  }

  // Mostrar resultado en DOM
  nivelEl.textContent   = nivel;
  detalleEl.textContent = descripcion;
  puntajeEl.textContent = "Puntaje obtenido: " + puntajeTotal + " / 100 puntos";
  divResult.style.background = colorFondo;
  divResult.style.display    = "block";
}

/* --------------------------------------------------
   3. FUNCIÓN: ABRIR/CERRAR MODAL DE INSCRIPCIÓN
-------------------------------------------------- */
function abrirModalInscripcion() { 
  var modal = document.getElementById("modalInscripcion");
  if (modal) modal.style.display = "flex";
}

function cerrarModalInscripcion() {
  var modal = document.getElementById("modalInscripcion");
  if (modal) modal.style.display = "none";
  var form = document.getElementById("formInscripcion");
  if (form) form.reset();
}

/* --------------------------------------------------
   4. FUNCIÓN: VALIDAR DNI (WHILE + operadores)
-------------------------------------------------- */
function validarDNI(dni) {
  var valido = true;
  var i = 0;

  // WHILE: verificar que todos los caracteres sean dígitos
  while (i < dni.length) {
    var codigo = dni.charCodeAt(i);
    // Operadores lógicos: && y ||
    if (codigo < 48 || codigo > 57) {
      valido = false;
      break;
    }
    i++;
  }

  // IF-ELSE: verificar longitud exacta
  if (valido && dni.length === 8) {
    return true;
  } else {
    return false;
  }
}

/* --------------------------------------------------
   5. FUNCIÓN: PROCESAR FORMULARIO DE INSCRIPCIÓN
-------------------------------------------------- */
function procesarInscripcion(e) {
  e.preventDefault();

  var nombre    = document.getElementById("ins-nombre").value.trim();
  var dni       = document.getElementById("ins-dni").value.trim();
  var sector    = document.getElementById("ins-sector").value.trim();
  var correo    = document.getElementById("ins-correo").value.trim();
  var propuesta = document.getElementById("ins-propuesta").value.trim();
  var acepto    = document.getElementById("ins-acepto").checked;

  // Validaciones IF-ELSE
  if (nombre === "") {
    alert("⚠ El nombre es obligatorio.");
    return;
  }
  if (!validarDNI(dni)) {
    alert("⚠ El DNI debe tener exactamente 8 dígitos numéricos.");
    return;
  }
  if (sector === "") {
    alert("⚠ El sector es obligatorio.");
    return;
  }
  if (correo === "" || correo.indexOf("@") === -1) {
    alert("⚠ Ingrese un correo electrónico válido.");
    return;
  }
  if (!acepto) {
    alert("⚠ Debe aceptar los términos para inscribirse.");
    return;
  }

  // Verificar DNI duplicado con FOR
  var duplicado = false;
  for (var i = 0; i < arregloInscritos.length; i++) {
    if (arregloInscritos[i].dni === dni) {
      duplicado = true;
      break;
    }
  }

  if (duplicado) {
    alert("⚠ El DNI " + dni + " ya está registrado en el proceso.");
    return;
  }

  // Agregar al arreglo
  arregloInscritos.push({ nombre: nombre, dni: dni, sector: sector, correo: correo, propuesta: propuesta });

  cerrarModalInscripcion();
  alert("✔ Inscripción registrada exitosamente.\n\nParticipante: " + nombre + "\nDNI: " + dni + "\n\nTotal inscritos: " + arregloInscritos.length);
}

/* --------------------------------------------------
   6. INICIALIZACIÓN
-------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {

  // Calculadora
  var btnCalc = document.getElementById("btnCalcular");
  if (btnCalc) btnCalc.addEventListener("click", calcularPrioridad);

  // Modales de inscripción
  var btnAbrir1  = document.getElementById("btnAbrirModal");
  var btnAbrir2  = document.getElementById("btnAbrirModal2");
  var btnClose   = document.getElementById("modalInscripcionClose");
  var btnCancelar = document.getElementById("btnCancelarInscripcion");
  var formIns    = document.getElementById("formInscripcion");

  if (btnAbrir1)  btnAbrir1.addEventListener("click", abrirModalInscripcion);
  if (btnAbrir2)  btnAbrir2.addEventListener("click", abrirModalInscripcion);
  if (btnClose)   btnClose.addEventListener("click", cerrarModalInscripcion);
  if (btnCancelar) btnCancelar.addEventListener("click", cerrarModalInscripcion);
  if (formIns)    formIns.addEventListener("submit", procesarInscripcion);

  // Cerrar modal al hacer clic fuera
  var modal = document.getElementById("modalInscripcion");
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) cerrarModalInscripcion();
    });
  }

  console.log("=== PRESUPUESTO.JS CARGADO ===");
  console.log("Sistema de inscripción listo. Inscritos:", arregloInscritos.length);
});
