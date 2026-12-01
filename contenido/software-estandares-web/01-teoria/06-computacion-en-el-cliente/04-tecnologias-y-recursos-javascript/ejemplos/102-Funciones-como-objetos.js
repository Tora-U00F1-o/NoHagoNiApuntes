// 102-Funciones-como-objetos.js
// Versión 1.0 10/noviembre/2018. Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Version 1.1 23/10/2021 
function miFuncion() {
  return "Hola";
}

document.write("<h2>Llamada a la función</h2>");
document.write("<p>")
document.write(miFuncion()); //llamada a la función
document.write("</p>");

document.write("<h2>Nombre de la función</h2>");
document.write("<p>"+miFuncion.name+"</p>"); //nombre de la función

document.write("<h2>Código de la función</h2>");
document.write("<p>"+miFuncion.toString()+"</p>"); //código de la función

document.write("<h2>Número de argumentos de la función</h2>");
document.write("<p>"+miFuncion.length+"</p>"); //Número de argumentos de la función

document.write("<h2>Tipo de la función</h2>");
document.write("<p>"+typeof miFuncion+"</p>"); //Tipo de la función

document.write("<h2>Creación de funciones con un constructor</h2>");
var miFuncionProducto = new Function("a", "b", "return a * b");

document.write("<p>"+miFuncionProducto.toString()+"</p>"); //código de la función

document.write("<h2>Número de argumentos de miFuncionProducto</h2>");
document.write("<p>"+miFuncionProducto.length+"</p>"); //Número de argumentos de la función

document.write("<h2>Llamada a miFuncionProducto(4,3)</h2>");
document.write("<p>")
document.write(miFuncionProducto(4, 3));//llamada a la función
document.write("</p>");