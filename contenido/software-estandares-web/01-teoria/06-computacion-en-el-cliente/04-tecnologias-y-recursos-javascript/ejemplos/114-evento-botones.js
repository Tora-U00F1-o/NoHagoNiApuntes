// 114-evento-botones.js
// Manejo de eventos con varios botones
// Versión 1.0 06/11/2023 Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Versión 1.1 26/10/2025 addEventListener("click", mostrarMensaje)
// Asocia la función al evento de clic de forma modular y segura
// sin mezclar HTML con JavaScript. 
  
const botones = document.querySelectorAll("button"); //Array

function mostrarMensaje(evento) {
    window.alert("Has pulsado: " + evento.target.textContent);
}

for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", mostrarMensaje);
}
