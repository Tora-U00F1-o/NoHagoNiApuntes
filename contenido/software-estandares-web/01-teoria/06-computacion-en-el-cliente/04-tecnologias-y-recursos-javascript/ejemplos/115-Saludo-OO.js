// 115-Saludo-OO.js
// Saludo orientado a objetos
// Versión 1.0. 07/11/2023. Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Versión 1.1. 24/10/2025. Se elimina document.write()
  
"use strict"; //comprobación estricta de tipos
        
class Saludo {
	constructor (mensaje){
		this.mensaje = mensaje;
	}
	saludar(){
		// Crear un elemento <p> y añadirlo al <body>
        const parrafo = document.createElement("p");
        parrafo.textContent = this.mensaje;
        document.body.appendChild(parrafo);
	}
}
let hola = new Saludo("Hola a todos");
hola.saludar();


