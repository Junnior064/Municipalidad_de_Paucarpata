/* =====================================================
   nav.js — Menú hamburguesa responsivo compartido
   Municipalidad Distrital de Paucarpata
   Semana 14 · HTML + CSS + JavaScript
   Propiedades DOM: getElementById, classList, children,
   firstElementChild, nextElementSibling, parentElement
===================================================== */

/* --------------------------------------------------
   1. VARIABLES Y CONSTANTES
-------------------------------------------------- */
var paginaActual = window.location.pathname;      // Propiedad de navegación: pathname
var nombreArchivo = paginaActual.split("/").pop(); // Obtiene nombre del archivo actual
var tituloDocumento = document.title;             // Propiedad DOM: title del documento

/* --------------------------------------------------
   2. FUNCIÓN: MENÚ HAMBURGUESA RESPONSIVO
   Basado en el patrón del docente (Semana 14):
   function myFunction() {
     var x = document.getElementById("myTopnav");
     if (x.className === "topnav") { x.className += " responsive"; }
     else { x.className = "topnav"; }
   }
-------------------------------------------------- */
function toggleMenu() {
  var navLinks = document.getElementById("navLinks");
  var toggleBtn = document.getElementById("navToggle");

  // IF-ELSE: verificar estado del menú
  if (navLinks.classList.contains("nav-open")) {
    // Cerrar menú
    navLinks.classList.remove("nav-open");
    toggleBtn.textContent = "☰";
    toggleBtn.setAttribute("aria-expanded", "false");
  } else {
    // Abrir menú
    navLinks.classList.add("nav-open");
    toggleBtn.textContent = "✕";
    toggleBtn.setAttribute("aria-expanded", "true");
  }  
}

/* --------------------------------------------------
   3. FUNCIÓN: MARCAR ENLACE ACTIVO CON DOM
   Usa propiedades de navegación:
   children, firstElementChild, nextElementSibling
-------------------------------------------------- */
function marcarEnlaceActivo() {
  var contenedor = document.getElementById("navLinks");
  if (!contenedor) return;

  // Recorrer con firstElementChild y nextElementSibling
  var enlace = contenedor.firstElementChild;

  while (enlace !== null) {
    var href = enlace.getAttribute("href");

    // Limpiar clase active
    enlace.classList.remove("active");

    // IF-ELSE: verificar si coincide con la página actual
    if (href === nombreArchivo) {
      enlace.classList.add("active");
    } else if (nombreArchivo === "" && href === "index.html") {
      enlace.classList.add("active");
    }

    // Avanzar al siguiente hermano (nextElementSibling)
    enlace = enlace.nextElementSibling;
  }
}

/* --------------------------------------------------
   4. FUNCIÓN: CERRAR MENÚ AL HACER CLIC FUERA
   DOM: document.addEventListener, parentElement
-------------------------------------------------- */
function cerrarMenuAlClickFuera(event) {
  var nav = document.getElementById("navLinks");
  var toggle = document.getElementById("navToggle");

  if (!nav || !toggle) return;

  // IF-ELSE: si el clic fue fuera del menú y del botón
  if (!nav.contains(event.target) && !toggle.contains(event.target)) {
    if (nav.classList.contains("nav-open")) {
      nav.classList.remove("nav-open");
      toggle.textContent = "☰";
      toggle.setAttribute("aria-expanded", "false");
    }
  }
}

/* --------------------------------------------------
   5. FUNCIÓN: MOSTRAR INFO DEL NAVEGADOR (DOM)
   window.navigator — Propiedades de Navegación
-------------------------------------------------- */
function mostrarInfoNavegador() {
  // Propiedades de navegación del objeto window
  var infoNav = {
    navegador: window.navigator.userAgent,
    idioma:    window.navigator.language,
    plataforma: window.navigator.platform,
    ancho:     window.screen.width,
    alto:      window.screen.height
  };

  // Mostrar en consola (resultado por navegador)
  console.log("=== PROPIEDADES DE NAVEGACIÓN ===");
  console.log("Navegador:", infoNav.navegador);
  console.log("Idioma:", infoNav.idioma);
  console.log("Plataforma:", infoNav.plataforma);
  console.log("Pantalla:", infoNav.ancho + " x " + infoNav.alto);
  console.log("Página actual:", paginaActual);
  console.log("Archivo:", nombreArchivo);
  console.log("Título:", tituloDocumento);

  return infoNav;
}

/* --------------------------------------------------
   6. INICIALIZACIÓN — DOMContentLoaded
-------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {

  // Asignar evento al botón hamburguesa
  var toggleBtn = document.getElementById("navToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleMenu);
  }

  // Marcar enlace activo automáticamente
  marcarEnlaceActivo();

  // Cerrar menú al hacer clic fuera
  document.addEventListener("click", cerrarMenuAlClickFuera);

  // Cerrar menú al redimensionar ventana a escritorio
  window.addEventListener("resize", function () {
    var nav = document.getElementById("navLinks");
    var toggle = document.getElementById("navToggle");

    // IF-ELSE: si es escritorio, remover clase open
    if (window.innerWidth > 900) {
      if (nav) nav.classList.remove("nav-open");
      if (toggle) {
        toggle.textContent = "☰";
        toggle.setAttribute("aria-expanded", "false");
      }
    }
  });

  // Mostrar info del navegador en consola
  mostrarInfoNavegador();
});
