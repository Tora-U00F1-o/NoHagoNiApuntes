// 110-addEventListener.js
// Manejo de eventos
// Versión 1.0. 05/11/2023. Juan Manuel Cueva Lovelle. Universidad de Oviedo

const boton = document.querySelector("button");

function random(numero) {
  return Math.floor(Math.random() * (numero + 1));
}

boton.addEventListener("click", () => {
  const rndColor = `rgb(${random(255)}, ${random(255)}, ${random(255)})`;
  document.body.style.backgroundColor = rndColor;
});