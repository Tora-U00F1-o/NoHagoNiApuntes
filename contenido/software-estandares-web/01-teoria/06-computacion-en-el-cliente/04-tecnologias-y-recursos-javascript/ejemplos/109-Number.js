// 109-Number.js
// Number y precisión
// Version 1.0. 07/11/2021. Juan Manuel Cueva Lovelle. Universidad de Oviedo
var numero = new Number(27);
document.write("<h1>" + "Raíz cuadrada de " + numero.toString() + "</h1>");

document.write("<p>" + Math.sqrt(numero).toPrecision(1)+ "</p>");
document.write("<p>" + Math.sqrt(numero).toPrecision(2)+ "</p>");
document.write("<p>" + Math.sqrt(numero).toPrecision(4)+ "</p>");
document.write("<p>" + Math.sqrt(numero).toPrecision(10)+ "</p>");
document.write("<p>" + Math.sqrt(numero).toPrecision(16)+ "</p>");
document.write("<p>" + Math.sqrt(numero).toPrecision()+ "</p>");