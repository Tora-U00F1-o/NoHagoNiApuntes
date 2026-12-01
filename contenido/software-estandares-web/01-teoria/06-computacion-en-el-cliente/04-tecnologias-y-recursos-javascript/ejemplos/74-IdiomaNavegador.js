// 74-IdiomaNavegador.js
// Version 1.0. 04/11/2017. Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Version 1.1 23/10/2021 
// Version 1.2 24/10/2025 Eliminando document.write()

"use strict";

const parrafoIdioma = document.createElement("p");
parrafoIdioma.textContent = "Idioma: " + infoNavegador.idioma;
document.body.appendChild(parrafoIdioma);
