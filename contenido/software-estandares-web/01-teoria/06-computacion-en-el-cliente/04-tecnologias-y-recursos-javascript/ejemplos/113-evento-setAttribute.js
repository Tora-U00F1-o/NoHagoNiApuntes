// 113-evento-setAttribute.js
// Manejo de eventos
// Utilizando la propiedad onclick del elemento <button>
// Versión 1.0. 06/11/2023. Juan Manuel Cueva Lovelle. Universidad de Oviedo

const boton = document.querySelector("button");

function random(numero) {
  return Math.floor(Math.random() * (numero + 1));
}

function cambiarColorFondo() {
  const randColor = `rgb(${random(255)}, ${random(255)}, ${random(255)})`;
  document.body.style.backgroundColor = randColor;
}

boton.setAttribute("onclick","cambiarColorFondo()");   
