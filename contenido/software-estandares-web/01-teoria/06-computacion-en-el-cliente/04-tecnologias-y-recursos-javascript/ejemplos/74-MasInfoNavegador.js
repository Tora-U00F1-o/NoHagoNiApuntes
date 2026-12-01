// 74-MasInfoNavegador.js
// Version 1.0. 04/11/2017. Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Version 1.1 23/10/2021 Informacoón estándar
// Version 1.2 24/10/2025 Eliminando document.write() 

"use strict";

// Crear sección
const seccion = document.createElement("section");

// Título
const titulo = document.createElement("h2");
titulo.textContent = "Otros datos del navegador";
seccion.appendChild(titulo);

// Párrafo con el agente
const parrafoAgente = document.createElement("p");
parrafoAgente.textContent = "Agente: " + infoNavegador.agente;
seccion.appendChild(parrafoAgente);

// Insertar la sección en el documento
document.body.appendChild(seccion);
