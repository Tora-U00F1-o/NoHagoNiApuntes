// 118-evento-menu.js
// Manejo de eventos con menú
// Versión 1.0 25/10/2025 Juan Manuel Cueva Lovelle. Universidad de Oviedo

const menu = document.querySelector("nav ul");

menu.addEventListener("click", function(evento) {
  if (evento.target.tagName === "LI") {
    window.alert("Has seleccionado: " + evento.target.textContent);
  }
});
 
