---
asignatura: Software y Estándares para la Web
titulo: El lenguaje JavaScript — resumen
resumen: Síntesis de primera lectura sobre fundamentos de JavaScript, funciones, objetos, clases, eventos, colecciones, DOM, promesas y memoria.
fuente: 3-El-lenguaje-JavaScript.pdf
---

# El lenguaje JavaScript: resumen

**JavaScript** es un lenguaje estructurado, funcional y orientado a objetos con prototipos, clases y **tipos dinámicos** que conecta la lógica de una aplicación con el documento HTML, los eventos y los servicios del navegador. Los criterios docentes del curso exigen separar contenido (`.html`), presentación (`.css`) y computación (`.js`), estructurar el código mediante clases y objetos y emplear ECMAScript puro (*vanilla*). Para evitar consultar elementos antes de que existan, los archivos externos en cabecera se cargan con `defer`. ([Objetivos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#objetivos-y-criterios-del-curso) · [Scripts](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#scripts-y-primer-programa), [páginas 4–16](3-El-lenguaje-JavaScript.pdf#page=4)).

## Lenguaje, entorno, variables y operadores

Conviene distinguir los **objetos propios del lenguaje** (`Number`, `String`, `Math`, `Date`, `Array`, `Map`, `Set`, `RegExp`, `Promise`) de los **objetos aportados por el navegador** (`window`, `document`, `navigator`, `console`, `fetch`). Ambos conviven en la ejecución en cliente, pero pertenecen a planos distintos ([Objetos del lenguaje y del navegador](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#objetos-del-lenguaje-y-del-navegador), [páginas 20–28](3-El-lenguaje-JavaScript.pdf#page=20)).

| Declaración | Ámbito en el tema | Comportamiento frente a reasignación y cambio |
|---|---|---|
| `var` | Función (no aislado por bloque) | Reasignable; aparece en ejemplos históricos |
| `let` | Bloque | Variable reasignable |
| `const` | Bloque | No permite reasignar el identificador, pero **no vuelve inmutable** el interior de objetos o arrays |

El operador `typeof` consulta el tipo del valor en ejecución. La directiva `"use strict"` activa comprobaciones del lenguaje, sin convertir JavaScript en un lenguaje de tipos estáticos. En comparaciones, **`===` evita la conversión automática de tipos que realiza `==`** (`'1' === 1` es `false`), mientras que `+` suma números o concatena cuando interviene una cadena. En utilidades básicas destacan `MAX_SAFE_INTEGER` (`2 ** 53 - 1`, límite de enteros seguros) y `Date.prototype.getMonth()`, que devuelve meses entre `0` y `11`. ([Variables](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#variables-constantes-y-tipos) · [Operaciones](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#operaciones-y-conversiones), [páginas 29–47](3-El-lenguaje-JavaScript.pdf#page=29)).

## Funciones, clases, `this` y clonado

Las **funciones** son objetos (con `name`, `length` y `toString()`): pasar `miFuncion` referencia la función, mientras que `miFuncion()` la ejecuta. Las funciones clásicas disponen de `arguments`, y los **generadores** (`function*` con `yield`) suspenden y reanudan su ejecución manteniendo el estado entre llamadas a `.next()`. ([Funciones](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#funciones-y-argumentos) · [Generadores](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#generadores), [páginas 61–73](3-El-lenguaje-JavaScript.pdf#page=61)).

Los objetos se crean por literal, función constructora con `new`, `new Object()` o mediante **clases**, que encapsulan constructor, métodos de instancia, miembros privados con `#`, métodos `static` de clase y herencia con `extends` y `super`. El valor de **`this` depende de cómo se invoca la función**: `call` y `apply` invocan de inmediato fijando receptor (con argumentos sueltos o en array), y `bind` devuelve una nueva función con el receptor fijado para más adelante (por ejemplo en `setTimeout`). En cambio, las **funciones flecha** conservan el `this` de su entorno léxico —no es siempre `window`—, carecen de `arguments` propio, no sirven como constructores y solo tienen `return` implícito si su cuerpo es una expresión sin llaves. Para copiar estructuras de datos anidadas sin compartir referencias internas, el tema utiliza `structuredClone()`. ([Clases](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#clases-privacidad-static-y-herencia) · [This](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#this-bind-call-y-apply) · [Flechas y clonado](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#funciones-flecha-y-clonado), [páginas 90–120](3-El-lenguaje-JavaScript.pdf#page=90)).

## Eventos, colecciones, prototipos y excepciones

Un **evento** notifica una acción del usuario o del sistema y se atiende con un gestor. Entre las cuatro formas comparadas, `addEventListener("click", accion)` permite registrar múltiples oyentes sin mezclar lógica en el HTML y pasando la función sin paréntesis; `event.target` identifica el elemento concreto que originó el evento ([Eventos y gestores](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#eventos-y-gestores), [páginas 130–166](3-El-lenguaje-JavaScript.pdf#page=130)).

Los **arrays** son secuencias dinámicas indexadas desde `0`; `new Array(27)` reserva longitud 27 sin rellenar valores del 0 al 26, y un array disperso tiene `length` igual a una unidad más que su mayor índice (`maxIndex + 1`). Ordenar números requiere pasar una función comparadora a `sort`. Debajo de objetos y clases opera la **cadena de prototipos**: `Constructor.prototype` aporta miembros compartidos a las instancias, mientras `Object.getPrototypeOf(instancia)` (o el histórico `__proto__`) consulta el enlace de cada objeto. Sobre estas bases se encapsulan pilas LIFO, colas FIFO, `Map` (pares clave/valor de cualquier tipo en orden de inserción) y `Set` (valores únicos), cuyo recorrido natural es `for...of`, distinto de `for...in` (nombres de propiedades). ([Arrays](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#arrays-y-ordenacion) · [Prototipos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#prototipos-y-estructuras-de-datos) · [Map y Set](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#map-y-set), [páginas 168–209](3-El-lenguaje-JavaScript.pdf#page=168)).

Las **expresiones regulares** (`RegExp` o literales `/.../`) validan y extraen patrones con `test`, `exec`, `match`, `search`, `replace` o `split` y banderas `g`, `i`, `m`, `u`, `y`. Por su parte, `eval()` interpreta texto como código y se desaconseja con entradas de usuario; las excepciones se gestionan con `try / catch / finally`. ([Expresiones regulares](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#expresiones-regulares) · [Excepciones](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#eval-y-manejo-de-excepciones), [páginas 211–229](3-El-lenguaje-JavaScript.pdf#page=211)).

## DOM, asincronía y gestión de memoria

El **DOM** representa el HTML como un árbol de nodos (`ELEMENT_NODE` 1, `TEXT_NODE` 3, `DOCUMENT_NODE` 9), donde el texto interior también es un nodo hijo. Se seleccionan nodos con `querySelector`, `querySelectorAll`, `getElementById` o `getElementsBy*`, y se modifica la estructura mediante `createElement`, `createTextNode`, `appendChild`, `insertBefore`, `replaceChild`, `removeChild`, `cloneNode(true)` y la distinción entre `textContent` (texto literal) e `innerHTML` (marcado). ([DOM: estructura](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#dom-estructura-y-seleccion) · [DOM: modificación](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#dom-recorrido-y-modificacion), [páginas 231–252](3-El-lenguaje-JavaScript.pdf#page=231)).

![Fragmento HTML y árbol con document, html, head, body, title, h1, p, texto e i.](figuras/pagina-231-arbol-dom.png)

*Árbol DOM de la [página 231](3-El-lenguaje-JavaScript.pdf#page=231): diferencia entre nodos de etiqueta y nodos de texto.*

Las **promesas** coordinan operaciones asíncronas a través de tres estados (`pending`, `fulfilled`, `rejected`) y reacciones `.then()`, `.catch()` y `.finally()`. Cuando un `.then()` inicia otra operación asíncrona —como en el ejemplo de la pizzería o con `fetch`—, debe **devolver la nueva promesa** para que el siguiente eslabón espere su resolución. La sintaxis `async/await` expresa esa espera sin bloquear la interfaz del navegador ([Promesas y asincronía](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#promesas-y-asincronia) · [Pizzería](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#ejemplo-de-la-pizzeria), [páginas 254–270](3-El-lenguaje-JavaScript.pdf#page=254)).

![Tabla de los tres estados de una promesa: pending, fulfilled y rejected.](figuras/pagina-255-estados-promesa.png)

*Estados de una promesa en la [página 255](3-El-lenguaje-JavaScript.pdf#page=255).*

En gestión de memoria, el recolector libera objetos según su **alcanzabilidad**. `WeakRef`, `WeakMap` y `WeakSet` mantienen referencias débiles que no impiden la recolección si desaparecen las referencias fuertes (a diferencia de `Map` y `Set`, `WeakMap` y `WeakSet` no son iterables); sin embargo, asignar `null` vuelve al objeto recolectable, no garantiza una eliminación inmediata ni determinista ([Memoria y referencias débiles](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#memoria-y-referencias-debiles), [páginas 272–282](3-El-lenguaje-JavaScript.pdf#page=272)).

## Continuar el estudio

- [Apuntes completos de El lenguaje JavaScript](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript)
- [Claves de examen de la unidad](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript&vista=examen)
- [Cuestionario fácil (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-el-lenguaje-javascript--facil)
- [Cuestionario medio (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-el-lenguaje-javascript--medio)
- [Cuestionario difícil (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-el-lenguaje-javascript--dificil)
- [PDF original: 3-El-lenguaje-JavaScript.pdf](3-El-lenguaje-JavaScript.pdf)
