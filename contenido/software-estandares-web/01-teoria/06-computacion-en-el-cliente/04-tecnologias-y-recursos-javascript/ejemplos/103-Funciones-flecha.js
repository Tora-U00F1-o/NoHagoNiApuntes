// 103-Funciones-flecha.js
// Versión 1.0 11/noviembre/2018. Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Version 1.1 23/10/2021 
const cuadrado = número => número **2;
document.getElementById("cuadrado").innerHTML = cuadrado(5);

const producto = (x, y) => x * y;
document.getElementById("producto").innerHTML = producto(5, 5);

var miNombre = () =>"Juan Manuel";
document.getElementById("nombre").innerHTML = miNombre();

let frase2palabras = frase =>{
    var palabras = frase.split(" ");
    var lista = ""
    for (var i in palabras)
        lista += "<li>"+palabras[i]+"</li>";
    return lista;
}
        
document.getElementById("miListaPalabras").innerHTML = frase2palabras("Las vacas pastan por los prados");

function miFunciónThis() {
    return this;
}

var x = miFunciónThis();
document.getElementById("miThis").innerHTML = x;

//El valor de this depende del contexto de ejecución
const flechaThis = () => this;
document.getElementById("miFlechaThis").innerHTML = flechaThis();