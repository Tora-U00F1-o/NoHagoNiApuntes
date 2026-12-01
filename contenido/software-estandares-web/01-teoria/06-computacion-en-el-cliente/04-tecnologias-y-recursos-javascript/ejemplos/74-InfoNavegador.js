// 74-InfoNavegador.js
// Informacion del navegador
// Version 1.0. 04/11/2017. Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Version 1.1 23/10/2021
// Version 2.0 24/10/2025 
// Propiedades obsoletas appName, appVersion, platform 
// ver https://developer.mozilla.org/en-US/docs/Web/API/Navigator

"use strict";

let infoNavegador = {};

const agente = navigator.userAgent;
let nombre = "Desconocido";

// Detección ordenada y sin ambigüedades
if (agente.includes("Edg/")) {
  nombre = "Microsoft Edge";
} else if (agente.includes("OPR") || agente.includes("Opera")) {
  nombre = "Opera";
} else if (agente.includes("Chrome") && !agente.includes("Edg") && !agente.includes("OPR")) {
  nombre = "Google Chrome";
} else if (agente.includes("Firefox")) {
  nombre = "Mozilla Firefox";
} else if (agente.includes("Safari") && !agente.includes("Chrome") && !agente.includes("Edg") && !agente.includes("OPR")) {
  nombre = "Apple Safari";
}

infoNavegador.nombre = nombre;
infoNavegador.agente = agente;
infoNavegador.idioma = navigator.language;
