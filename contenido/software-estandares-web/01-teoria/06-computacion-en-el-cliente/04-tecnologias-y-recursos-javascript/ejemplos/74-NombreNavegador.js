/* 74-NombreNavegador.js */
// Version 1.0. 04/11/2017. Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Version 1.1 23/10/2021 Con uso de <p>
// Version 1.2 24/10/2025 Se elimina document.write()

const parrafo = document.createElement("p");
parrafo.textContent = "Nombre: " + infoNavegador.nombre;
document.body.appendChild(parrafo);
