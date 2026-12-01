// 116-Clonar.js
// Clonado profundo de objetos
// Versión 1.0. 08/11/2023. Juan Manuel Cueva Lovelle. Universidad de Oviedo
  
const setas1 = {
    amanita: ["muscaria", "virosa"],
    };

const setas2 = structuredClone(setas1);

setas2.amanita.push("pantherina");
setas1.amanita.pop();

console.log(setas2.amanita); // ["muscaria", "virosa", "pantherina"]
console.log(setas1.amanita); // ["muscaria"]

document.write("<p>" + setas2.amanita + "</p>")
document.write("<p>" + setas1.amanita + "</p>")


