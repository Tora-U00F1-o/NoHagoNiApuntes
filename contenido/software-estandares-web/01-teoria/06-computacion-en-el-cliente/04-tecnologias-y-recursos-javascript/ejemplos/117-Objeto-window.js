// 117-Objeto-window.js
// Objeto window. Representa la ventana del navegador
// Es un objeto global
// Tiene propiedades y métodos que pueden ser utilizados para realizar interacciones con el navegador  
// El objeto window implementa la interfaz Window, que a su vez hereda de la interfaz AbstractView
// Se coloca el nombre del objeto window a los objetos y métodos globales para resaltar su presencia
// NO ES OBLIGATORIO NI NECESARIO poner window debido a que por defecto todo está contenido por el objeto global window
// Versión 1.0. 19/12/2023. Juan Manuel Cueva Lovelle. Universidad de Oviedo

window.console.log("window.document.title = " + window.document.title);
window.document.write("<p>window.document.title = " + window.document.title + "</p>")

window.console.log("window.document.characterSet = " + window.document.characterSet);
window.document.write("<p>window.document.characterSet = "+window.document.characterSet +"</p>")

window.console.log("window.document.lastModified = " + window.document.lastModified);
window.document.write("<p>window.document.lastModified = "+window.document.lastModified +"</p>")

window.console.log("window.document.location.href = " + window.document.location.href);
window.document.write("<p>window.document.location.href = "+window.document.location.href +"</p>")

window.console.log("window.document.location.hostname = " + window.document.location.hostname);
window.document.write("<p>window.document.location.hostname = "+window.document.location.hostname +"</p>")

window.console.log("window.document.location.pathname = " + window.document.location.pathname);
window.document.write("<p>window.document.location.pathname = "+window.document.location.pathname +"</p>")

window.console.log("window.document.location.protocol = " + window.document.location.protocol);
window.document.write("<p>window.document.location.protocol = "+window.document.location.protocol +"</p>")

window.console.log("window.innerWidth = " + window.innerWidth + "px");
window.document.write("<p>window.innerWidth = "+window.innerWidth + "px</p>")

window.console.log("window.innerHeight = " + window.innerHeight + "px");
window.document.write("<p>window.innerHeight = "+window.innerHeight + "px</p>")

window.console.log("window.screen.width = " + window.screen.wdth + "px");
window.document.write("<p>window.screen.width = "+window.screen.width + "px</p>")

window.console.log("window.screen.height = " + window.screen.height + "px");
window.document.write("<p>window.screen.height = "+window.screen.height + "px</p>")

window.console.log("window.screen.availWidth = " + window.screen.availWidth + "px");
window.document.write("<p>window.screen.availWidth = "+window.screen.availWidth + "px</p>")

window.console.log("window.screen.availHeight = " + window.screen.availHeight + "px");
window.document.write("<p>window.screen.availHeight = "+window.screen.availHeight + "px</p>")

x = 7 //x es una variable global
window.console.log("x = " + x );
window.console.log(typeof x);
window.document.write("<p>x = "+ x + "</p>")

// A la misma variable se puede acceder como una propiedad del objeto window
window.console.log("window.x = " + window.x );
window.document.write("<p>window.x = "+window.x + "</p>")

window.console.log("window.navigator.userAgent = " + window.navigator.UserAgent );
window.document.write("<p>window.navigator.userAgent = " + window.navigator.userAgent + "</p>")

window.a=2
window.console.log("window.a = " + window.a );
window.document.write("<p>window.a = "+ window.a + "</p>")

window.b="7"
window.console.log("window.b = " + window.b );
window.document.write("<p>window.b = "+ window.b + "</p>")

window.console.log("window.a + window.b = " + window.a + window.b);
window.document.write("<p>window.a + window.b= "+ window.a + window.b + "</p>")
