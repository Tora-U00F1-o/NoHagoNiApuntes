---
asignatura: Software y Estándares para la Web
titulo: El lenguaje JavaScript
resumen: Fundamentos de JavaScript, funciones, objetos y clases, eventos, colecciones, expresiones regulares, DOM, promesas y referencias débiles.
fuente: 3-El-lenguaje-JavaScript.pdf
---

# El lenguaje JavaScript

## Contenido

- [Objetivos y criterios del curso](#objetivos-y-criterios-del-curso)
- [Scripts y primer programa](#scripts-y-primer-programa)
- [Objetos del lenguaje y del navegador](#objetos-del-lenguaje-y-del-navegador)
- [Variables, constantes y tipos](#variables-constantes-y-tipos)
- [Number, String, Math y Date](#number-string-math-y-date)
- [Control de flujo y operadores](#control-de-flujo-y-operadores)
- [Navigator, window y consola](#navigator-window-y-consola)
- [Funciones y argumentos](#funciones-y-argumentos)
- [Generadores](#generadores)
- [Creación de objetos y composición](#creacion-de-objetos-y-composicion)
- [Clases, privacidad, static y herencia](#clases-privacidad-static-y-herencia)
- [This, bind, call y apply](#this-bind-call-y-apply)
- [Funciones flecha y clonado](#funciones-flecha-y-clonado)
- [Mensajes emergentes y ámbito](#mensajes-emergentes-y-ambito)
- [Eventos y gestores](#eventos-y-gestores)
- [Arrays y ordenación](#arrays-y-ordenacion)
- [Prototipos y estructuras de datos](#prototipos-y-estructuras-de-datos)
- [Map y Set](#map-y-set)
- [Expresiones regulares](#expresiones-regulares)
- [Eval y manejo de excepciones](#eval-y-manejo-de-excepciones)
- [DOM: estructura y selección](#dom-estructura-y-seleccion)
- [DOM: recorrido y modificación](#dom-recorrido-y-modificacion)
- [Promesas y asincronía](#promesas-y-asincronia)
- [Ejemplo de la pizzería](#ejemplo-de-la-pizzeria)
- [Memoria y referencias débiles](#memoria-y-referencias-debiles)
- [DHTML y ejercicios propuestos](#dhtml-y-ejercicios-propuestos)
- [Repaso resuelto](#repaso-resuelto)
- [Referencias y cobertura](#referencias-y-cobertura)

## Objetivos y criterios del curso

JavaScript permite conectar la lógica de una aplicación con el documento HTML, los eventos y los servicios del navegador. El tema no se limita a añadir instrucciones a una página: desarrolla tipos y operadores, funciones, objetos y clases, estructuras de datos, manipulación del DOM, asincronía y memoria.

La introducción lo caracteriza como un lenguaje estructurado, funcional y orientado a objetos, con prototipos, clases y tipos dinámicos. Se parece a Java en parte de su sintaxis, pero no comparte por ello toda su semántica. Los ejemplos combinan objetos del lenguaje, objetos del navegador y programas definidos por el autor.

**Criterios docentes de la página 14:** separar contenido `.html`, presentación `.css` y computación `.js`; organizar las aplicaciones mediante clases y objetos; usar ECMAScript puro o *vanilla* salvo cuando se pida expresamente una biblioteca. Son criterios que el PDF establece para los trabajos de la asignatura. Por eso se conserva código histórico para comprenderlo sin confundirlo con la estructura exigida para una entrega nueva.

El material aconseja probar versiones estables de varios navegadores. Las diferencias entre implementaciones se estudian como contexto de compatibilidad; las capturas no garantizan resultados en cualquier versión. [Páginas 4–7 y 14](3-El-lenguaje-JavaScript.pdf#page=4).

Los archivos de ejemplos aportados están conservados junto al tema siguiente para evitar duplicarlos. El [inventario completo de ejemplos](../04-tecnologias-y-recursos-javascript/ejemplos.md) permite localizarlos; los enlaces de este tema apuntan a esos archivos reales.

## Scripts y primer programa

### Dónde y cuándo ejecutar

Un script puede estar incrustado entre etiquetas `script` o cargarse desde un archivo con `src`. La página 8 también enumera atributos de eventos y posiciones dentro de `head` o `body`.

Si el programa utiliza un elemento HTML, ese elemento tiene que existir cuando se consulte. El tema propone cargar el archivo en la cabecera con **`defer`**, de manera que la ejecución espere a que se haya analizado el documento:

```html title="Carga de archivo externo" origen="página 8; comillas normalizadas"
<script src="app.js" defer></script>
```

`app.js` es el nombre ilustrativo de la diapositiva. En los archivos adjuntos hay ejemplos concretos con sus propios nombres y dependencias.

### Un saludo que modifica el DOM

El primer programa crea un encabezado, le asigna texto y lo inserta al principio del cuerpo:

```javascript title="Saludo del PDF" origen="página 10"
const h1 = document.createElement("h1");
h1.textContent = "¡Hola a todos!";
document.body.insertBefore(h1, document.body.firstChild);
```

**`document` representa el documento**; `createElement` crea un nodo, `textContent` establece su texto y `insertBefore` lo incorpora a la estructura. Crear el objeto no basta para que aparezca: hay que insertarlo en el árbol. Si no hay primer hijo, la inserción con referencia `null` lo coloca al final, que en ese caso también es el principio.

La versión anterior con `document.write` aparece comentada y marcada como reemplazada en el propio PDF. Se puede consultar el [00Hola.html original](../04-tecnologias-y-recursos-javascript/ejemplos/00Hola.html). Las páginas 11–13 muestran el resultado y la inspección de su código.

### Saludo orientado a objetos

La siguiente versión encapsula el mensaje en una clase:

```javascript title="Saludo orientado a objetos" origen="115-Saludo-OO.js; fragmento original"
class Saludo {
    constructor(mensaje) {
        this.mensaje = mensaje;
    }
    saludar() {
        const parrafo = document.createElement("p");
        parrafo.textContent = this.mensaje;
        document.body.appendChild(parrafo);
    }
}
let hola = new Saludo("Hola a todos");
hola.saludar();
```

El constructor guarda estado; el método utiliza ese estado para producir un párrafo. La llamada `new Saludo(...)` crea el objeto y `hola.saludar()` ejecuta su comportamiento. El [HTML](../04-tecnologias-y-recursos-javascript/ejemplos/115-Saludo-OO.html), la CSS y el [JavaScript](../04-tecnologias-y-recursos-javascript/ejemplos/115-Saludo-OO.js) están separados. [Páginas 14–16](3-El-lenguaje-JavaScript.pdf#page=14).

## Objetos del lenguaje y del navegador

### Familias de objetos de las diapositivas

Las tablas de las páginas 20–28 agrupan recursos con finalidades distintas:

| Familia | Elementos que presenta el PDF | Utilidad |
|---|---|---|
| Datos | `Number`, `BigInt`, `String`, `Boolean`, `Symbol`, `Object` | Números, texto, valores lógicos, identidad y objetos |
| Colecciones | `Array`, `Map`, `Set`, `WeakMap`, `WeakSet` | Secuencias, correspondencias, conjuntos y referencias débiles |
| Utilidades | `Date`, `Math`, `JSON`, `RegExp` | Fechas, cálculos, intercambio de datos y patrones |
| Asincronía | `Promise`, generadores, funciones `async` | Resultados diferidos y control de ejecución |
| Errores | `Error`, `TypeError`, `ReferenceError`, `SyntaxError`, `RangeError` | Representación de fallos |
| Navegador | `window`, `document`, `console`, `fetch` | Ventana, documento, diagnóstico y peticiones |
| Recursos avanzados | `Function`, `Reflect`, `Proxy`, `Intl`, `Atomics` | Funciones, operaciones sobre objetos, intermediación, internacionalización y concurrencia |

La aparición de un nombre en la tabla no implica que el tema explique toda su API. `Reflect`, `Proxy` y `Atomics`, por ejemplo, se introducen por su finalidad, sin desarrollar un programa completo.

### El lenguaje y su entorno

**Explicación didáctica:** `Math` o `Array` pertenecen al lenguaje; `document` y la geolocalización pertenecen al entorno web. Las tablas del PDF los agrupan como recursos disponibles al programar en un navegador, pero no todos son la misma clase de mecanismo.

La tabla de `window` enumera `location`, `history`, `navigator`, `screen`, `localStorage`, `sessionStorage`, diálogos, temporizadores, `fetch`, `XMLHttpRequest`, `crypto`, `performance`, `matchMedia` y `Worker`. Esta enumeración permite localizar responsabilidades: navegación, almacenamiento, comunicación, consulta del entorno o trabajo en segundo plano. Los capítulos posteriores desarrollan solo parte de ellas.

## Variables, constantes y tipos

JavaScript distingue mayúsculas y minúsculas. Los nombres de variables no pueden coincidir con las palabras reservadas del lenguaje. El PDF enumera, entre otras, `class`, `const`, `function`, `return`, `if`, `for`, `try`, `catch`, `new`, `this`, `typeof`, `import`, `export` y `yield`.

| Declaración | Ámbito que interesa en el tema | Idea principal |
|---|---|---|
| `var` | Función, si se declara dentro de ella | El bloque de llaves no introduce por sí solo un ámbito propio para `var` |
| `let` | Bloque | Variable que puede reasignarse |
| `const` | Bloque | Identificador que no puede reasignarse |

**Explicación didáctica:** `const` impide sustituir el valor asociado al identificador; no convierte automáticamente en inmutable el contenido de un objeto o de un array. Esta distinción reaparece al estudiar arrays de tamaño usado como fijo.

El operador **`typeof`** permite observar el tipo de un valor. Las diapositivas ilustran `string`, `number`, `boolean` y `undefined`. Los tipos de una variable no se fijan mediante una declaración estática del estilo de otros lenguajes; el valor que tenga durante la ejecución es relevante.

Los comentarios pueden ser de una línea con `//` o de varias con `/* ... */`. El PDF trata el punto y coma como opcional en muchas sentencias; los fragmentos de estos apuntes lo emplean para facilitar la lectura. [Páginas 29–33](3-El-lenguaje-JavaScript.pdf#page=29).

::: aviso Declaraciones y modo estricto
El original contiene ejemplos antiguos con asignaciones sin declarar y frases que las describen como variables globales. Se estudian dentro de ese contexto: no se generaliza ese comportamiento a código estricto. La directiva `"use strict"` activa comprobaciones del lenguaje; el comentario «comprobación estricta de tipos» de `115-Saludo-OO.js` no significa que convierta JavaScript en un lenguaje de tipos estáticos.
:::

## Number, String, Math y Date

### Conversiones y propiedades numéricas

La página 30 ilustra conversiones mediante `Number`:

| Expresión | Resultado del ejemplo |
|---|---|
| `Number('123')` | `123` |
| `Number('12.3')` | `12.3` |
| `Number('123e-1')` | `12.3` |
| `Number(' ')` | `0` |
| `Number('0x11')` | `17` |
| `Number('0b11')` | `3` |
| `Number('0o11')` | `9` |
| `Number('unicornio')` o `Number(undefined)` | `NaN` |

`NaN` es el valor especial que representa un resultado numérico no válido. El tema cita `Number.isNaN`, `Number.isInteger`, `Number.parseFloat` y `Number.parseInt` para comprobación y conversión. El [ejemplo Number](../04-tecnologias-y-recursos-javascript/ejemplos/109-Number.html) reúne esas operaciones.

**Precisión:** `MAX_SAFE_INTEGER` vale `2 ** 53 - 1`, es decir, 9007199254740991. La diapositiva lo llama «número máximo representable», una descripción demasiado amplia: su nombre y su uso se refieren al límite de enteros seguros, no al mayor valor numérico de cualquier clase.

### Cadenas y miembros

Una propiedad se consulta con punto, como `objeto.propiedad`; un método se llama con sus paréntesis, como `objeto.metodo()`. El tema usa cadenas para mostrar nombres, generar mensajes y construir contenido.

**Erratas de la página 19:** `length` es una propiedad, de modo que se consulta como `texto.length`; no se llama `length()`. La escritura del método es `toUpperCase()`, con esa combinación de mayúsculas, no `ToUpperCase()`. La descripción que identifica cualquier cadena con un objeto `String` simplifica la diferencia entre el valor de texto y su envoltorio; los ejemplos de literales no requieren escribir `new String`.

### Cálculos con Math

`Math.PI` y `Math.E` son propiedades; `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `log`, `exp`, `pow`, `round`, `max`, `min` y `random` son operaciones utilizadas por el material. La página 38 combina constantes, trigonometría y números aleatorios en [18Math.html](../04-tecnologias-y-recursos-javascript/ejemplos/18Math.html).

La propia salida del ejemplo indica `0 <= valor aleatorio < 1`. Un número aleatorio no tiene una salida fija que deba coincidir con una captura. La aproximación de `Math.E` en la página 37 está mal escrita; conviene conservar la propiedad del programa como referencia, sin memorizar esa transcripción.

### Fecha y hora

`new Date()` representa la fecha y hora del momento del ejemplo. `getFullYear()` obtiene el año; **`getMonth()` usa valores 0–11**; `getDate()` obtiene el día del mes y `getDay()` el día de la semana. `getHours`, `getMinutes` y `getSeconds` extraen partes de la hora.

[03FechaHora.html](../04-tecnologias-y-recursos-javascript/ejemplos/03FechaHora.html) combina `Date`, arrays de nombres e instrucciones condicionales para generar un saludo y mostrar la fecha. [58Reloj.html](../04-tecnologias-y-recursos-javascript/ejemplos/58Reloj.html) repite la consulta mediante temporizadores. Las horas y fechas visibles en las diapositivas son las de su ejecución original. [Páginas 34–47](3-El-lenguaje-JavaScript.pdf#page=34).

## Control de flujo y operadores

### Condiciones y repeticiones

`if/else` escoge entre alternativas según una condición. `switch` compara una expresión con casos, puede usar `break` para terminar el caso y `default` para lo no contemplado. Los bucles permiten repetir una operación:

| Construcción | Organización |
|---|---|
| `while` | Comprobar la condición antes del cuerpo |
| `do ... while` | Ejecutar el cuerpo y comprobar después |
| `for` | Reunir inicialización, condición y actualización |
| `for ... in` | Recorrer nombres de propiedades del objeto |

**Explicación didáctica:** el `for ... in` del tema no debe confundirse con el `for ... of` que se usa al recorrer valores de Map y Set. Uno proporciona nombres de propiedades; el otro sigue los valores de un iterable.

El ejemplo [02EnterosBucleWhile.html](../04-tecnologias-y-recursos-javascript/ejemplos/02EnterosBucleWhile.html) incrementa un contador con `++` y crea párrafos mientras se cumpla la condición. La ubicación del incremento antes o después del uso afecta al valor observado en esa expresión.

### Operaciones y conversiones

El PDF enumera operadores aritméticos (`+`, `-`, `*`, `/`, `%`, `++`, `--`), asignación (`=`, `+=` y otras), comparación, lógica (`&&`, `||`, `!`), acceso (`.`, `[]`) y construcción (`new`). La igualdad estricta **`===` compara sin efectuar la conversión de tipo que muestran los ejemplos de `==`**.

```javascript title="Resultados de la página 45" origen="PDF; transcripción de expresiones"
1 === 1;          // true
'hello' === 'hello'; // true
'1' === 1;        // false
0 === false;      // false
2 + 2;            // 4
"2" + "2";        // "22"
"2" + 2;          // "22"
2 + "2";          // "22"
"a" + 2;          // "a2"
```

![Ejemplos de igualdad estricta y de suma o concatenación según los tipos de los operandos.](figuras/pagina-045-operadores-y-conversiones.png)

**Figura original, [página 45](3-El-lenguaje-JavaScript.pdf#page=45).** Los resultados muestran por qué no basta con mirar el signo `+`: los tipos importan. La parte derecha de la captura inferior ya está cortada en el PDF; las expresiones y resultados legibles se desarrollan en el bloque anterior.

El **ternario** `condicion ? valorSi : valorNo` aparece en la validación de edad de las páginas 70–71. Antes de decidir «menor» o «mayor», el programa comprueba si el dato no es numérico o queda fuera de 1–125. Es importante conservar ese orden: clasificar no sustituye a validar.

## Navigator, window y consola

`navigator` informa sobre el entorno del navegador. Los ejemplos 04, 05 y 06 consultan `appName`, `appVersion`, `appCodeName`, `platform`, `cookieEnabled`, `onLine`, `userAgent`, `language`, `vendor` y `product`.

La internacionalización de [61Internacionalizacion.html](../04-tecnologias-y-recursos-javascript/ejemplos/61Internacionalizacion.html) toma el idioma, recorta sus dos primeros caracteres y selecciona un saludo. El operador `||` permite intentar una propiedad alternativa; `userLanguage` aparece para navegadores antiguos. **Es un ejemplo de selección de mensajes, no una prueba exhaustiva de la identidad del navegador.**

`window` representa la ventana y proporciona servicios globales del entorno. Muchas llamadas se pueden escribir sin el prefijo `window`, como `console.log` o `setTimeout`. La frase del PDF que afirma que «todo» está contenido en `window` debe leerse en su contexto de objetos globales del navegador; no elimina los ámbitos de funciones y bloques.

La **consola** permite observar valores, código y errores sin escribirlos en el documento. `console.log` registra mensajes; las herramientas de desarrollo ofrecen además depuración. [117-Objeto-window.html](../04-tecnologias-y-recursos-javascript/ejemplos/117-Objeto-window.html) y [28LogConsola.html](../04-tecnologias-y-recursos-javascript/ejemplos/28LogConsola.html) ilustran ambas ideas. Las rutas de menú de las páginas 56–57 corresponden a las versiones fotografiadas. [Páginas 48–59](3-El-lenguaje-JavaScript.pdf#page=48).

## Funciones y argumentos

### Declaración, expresión y constructor

Una función agrupa instrucciones y puede devolver un resultado con `return`. Puede contener varias salidas, pero en una llamada concreta se ejecuta la primera que alcance. La página 61 distingue una declaración `function nombre(...)`, una expresión asignada a una variable y el constructor `new Function(...)`.

Las funciones pueden recibirse como argumentos y devolverse como resultados. Su carácter de objeto se observa en **`name`**, **`length`** y **`toString()`**: nombre, cantidad de parámetros esperados y representación del código. El ejemplo [102-Funciones-como-objetos.js](../04-tecnologias-y-recursos-javascript/ejemplos/102-Funciones-como-objetos.js) crea además una función producto con `new Function`.

**Distinción de la página 99:** `var x = miFuncion();` asigna a `x` el resultado de llamar; `var x = miFuncion;` guardaría la función. Los paréntesis cambian la operación.

### Recursividad y factorial

El ejemplo [11factorial.html](../04-tecnologias-y-recursos-javascript/ejemplos/11factorial.html) solicita una entrada con `prompt`, aplica factorial recursivamente y muestra el resultado con `alert`. El caso base `n == 0` devuelve 1 y el caso general multiplica por el factorial anterior.

La tabla de [41TablaFactorial.html](../04-tecnologias-y-recursos-javascript/ejemplos/41TablaFactorial.html) recorre de 1 a 25 y escribe una fila por número. **Discrepancia:** su función hace `if (n <= 1) return n`, que para cero daría 0. La tabla empieza en 1, por lo que su recorrido no pone a prueba esa diferencia. Ninguno de estos fragmentos debe presentarse como una validación completa de cualquier entrada o de la precisión de resultados grandes. [Páginas 62–67](3-El-lenguaje-JavaScript.pdf#page=62).

### Número variable de argumentos

El objeto **`arguments`** contiene los valores recibidos por una función clásica. El sumatorio del PDF recorre su longitud y acumula cada argumento. También `Math.max` y `Math.min` ilustran llamadas con varios valores.

```javascript title="Sumatorio del PDF" origen="página 68"
function sumatorio() {
    var suma = 0;
    for (var i = 0; i < arguments.length; i++) {
        suma += arguments[i];
    }
    return suma;
}
```

`sumatorio(1, 2, 3, 4, 5)` produce 15. El resultado depende del tipo de los argumentos, por el comportamiento de `+` explicado antes. El archivo [53FuncionesArgumentos.html](../04-tecnologias-y-recursos-javascript/ejemplos/53FuncionesArgumentos.html) conserva el ejemplo completo.

## Generadores

Un **generador** puede suspender su ejecución y reanudarla manteniendo el contexto. Se declara con `function*`; `yield` produce un valor sin terminar definitivamente la función. `.next()` devuelve un objeto con `value` y `done`.

```javascript title="Contador generador" origen="página 73"
function* contador() {
    let i = 0;
    while (true) {
        yield i++;
    }
}
const gen = contador();
console.log(gen.next().value); // 0
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
```

La variable `i` no se reinicia a cero en cada `.next()`: se conserva el estado de ese generador. El PDF explica que estos objetos son iterables y pueden participar en `for ... of` o en expansión. **El ejemplo es infinito**, por lo que no se debe interpretar como una colección que termine al recorrerla completa. [Páginas 72–73](3-El-lenguaje-JavaScript.pdf#page=72).

## Creación de objetos y composición

### Formas de creación

El tema presenta cuatro maneras: literal con propiedades iniciales, función constructora y `new`, `new Object()` seguido de asignaciones, e instancia de una clase.

```javascript title="Literal de persona" origen="página 77; declaración añadida para hacer explícito el ámbito"
const personaObj = {
    nombre: "Juan Manuel",
    apellidos: "Cueva Lovelle",
    edad: 49,
    colorOjos: "verdes"
};
```

**Errata de la página 76:** escribe `colorOjos="verdes"` dentro del literal, mientras la página siguiente utiliza correctamente `colorOjos:"verdes"`. El bloque anterior sigue esta segunda forma y explicita la declaración con `const`.

Una **función constructora** usa `this` para inicializar propiedades del nuevo objeto; `new` realiza la creación. El [constructor Persona](../04-tecnologias-y-recursos-javascript/ejemplos/08ConstructorObjetoPersona.html) contrasta con [la creación mediante Object](../04-tecnologias-y-recursos-javascript/ejemplos/07ObjetoPersona.html).

### Composición y acceso

Un objeto puede guardar otro objeto como propiedad. El ejemplo de personas y automóviles guarda una referencia al propietario: `coche1.propietario.nombre` recorre dos relaciones para llegar al nombre. **Componer objetos no es concatenar sus textos.**

El acceso por punto o por corchetes permite consultar miembros: `miCoche.color` y `miCoche["color"]` utilizan el mismo nombre de propiedad en el caso ilustrado. Los índices numéricos de los ejemplos son otra forma de clave; no debe interpretarse la tabla de la página 85 como si el uso de corchetes prohibiera acceder mediante nombres.

Un método es una función asociada al objeto. La asignación `objeto.nombreMetodo = nombreFuncion` guarda la función; `objeto.nombreMetodo(...)` la invoca. En [32ObjetosMetodos.html](../04-tecnologias-y-recursos-javascript/ejemplos/32ObjetosMetodos.html), el constructor asocia `verPersona` a las personas creadas. [Páginas 75–89](3-El-lenguaje-JavaScript.pdf#page=75).

## Clases, privacidad, static y herencia

### Constructor y métodos de instancia

Una **clase** reúne la inicialización de estado y los métodos de sus instancias. En el ejemplo `Perro`, cada objeto guarda un nombre y `ladra()` añade a la página un mensaje con ese nombre. `new Perro("Tom")` y `new Perro("Zar")` crean instancias diferentes de la misma clase. [Páginas 90–91](3-El-lenguaje-JavaScript.pdf#page=90).

### Miembros privados

La cuenta bancaria de las páginas 92–95 utiliza `#titular`, `#saldo` y un método `#auditar()`. Los métodos públicos consultan o modifican ese estado bajo ciertas condiciones.

```javascript title="Retirada en CuentaBancaria" origen="120-atributos-privados.html; fragmento original"
retirar(cantidad) {
    if (cantidad > 0 && cantidad <= this.#saldo) {
        this.#saldo -= cantidad;
        return `Retiro de ${cantidad.toFixed(2)}€ realizado.`;
    } else {
        return "Fondos insuficientes o cantidad inválida.";
    }
}
```

La demostración empieza con saldo 500, ingresa 150 y retira 100: el saldo final es **550**. `realizarAuditoria()` es público y llama a `#auditar()`, que permanece privado. La privacidad controla el acceso; no sustituye las condiciones de una retirada válida. Se conserva el [archivo de la cuenta](../04-tecnologias-y-recursos-javascript/ejemplos/120-atributos-privados.html).

### Métodos estáticos

En la clase `Punto`, `ver()` usa las coordenadas de la instancia. En cambio, **`static distancia(p1, p2)`** se llama mediante `Punto.distancia(origen, a)`. Calcula diferencias de coordenadas y aplica `Math.sqrt(dx*dx + dy*dy + dz*dz)`.

La distinción no depende de que ambos sean métodos: uno se dirige a un punto particular y el otro recibe los dos puntos que necesita. [Ejemplo original de static](../04-tecnologias-y-recursos-javascript/ejemplos/69-ES6-Ejemplo-uso-de-static.html), páginas 96–97.

### Herencia con extends y super

`Rectangulo` y `Circulo` extienden `Forma`. El constructor de la subclase llama a `super(nombre, x, y)` para inicializar lo común y añade ancho/alto o radio. El método `posicion()` reutiliza `super.posicion()` y amplía el texto.

El método heredado `mover(x, y)` modifica la posición, mientras las dimensiones propias se mantienen. El [ejemplo de herencia](../04-tecnologias-y-recursos-javascript/ejemplos/70-ES6-Ejemplo-herencia-de-clases-con-extends.html) permite seguir qué parte pertenece a la base y cuál a cada subclase. [Página 98](3-El-lenguaje-JavaScript.pdf#page=98).

## This, bind, call y apply

**`this` depende de cómo se invoque una función**. El PDF lo utiliza para acceder al estado de una instancia y muestra por qué hay que cuidarlo al entregar un método a un temporizador.

| Operación | Cuándo ejecuta | Cómo recibe argumentos | Finalidad del ejemplo |
|---|---|---|---|
| `funcion.bind(objeto, ...)` | Crea una función para invocarla después | Puede fijar argumentos iniciales | Conservar el objeto del cronómetro |
| `funcion.call(objeto, a, b)` | Invoca en ese momento | Argumentos individuales | Aplicar un método de una persona a otra |
| `funcion.apply(objeto, [a, b])` | Invoca en ese momento | Array de argumentos | Reutilizar un método o pasar un array a `Math.max` |

El [cronómetro orientado a objetos](../04-tecnologias-y-recursos-javascript/ejemplos/94-EC6-Ejemplo-clase-Cronometro.html) usa:

```javascript title="Callback del cronómetro" origen="página 105"
this.timeoutID = window.setTimeout(this.reloj.bind(this), 100);
```

Se pasa una función para el futuro, no el resultado de ejecutar `this.reloj()` inmediatamente. El identificador se guarda para poder cancelar el temporizador. El ejemplo vuelve a programar el temporizador incluso cuando el contador está parado; hay que separar el indicador lógico `stop` de la existencia del callback pendiente.

En [96-Clase-Persona-call.html](../04-tecnologias-y-recursos-javascript/ejemplos/96-Clase-Persona-call.html), `juan.ver.call(cris)` ejecuta el código de `ver` con `cris` como receptor. No cambia la identidad de Juan ni copia sus datos a Cristina. En [97-Ejemplo-apply.html](../04-tecnologias-y-recursos-javascript/ejemplos/97-Ejemplo-apply.html), `Math.max.apply(null, [1,2,3,4,5,6,7])` utiliza los valores del array como argumentos y da 7.

**Límites de los ejemplos:** el cálculo de edad mediante días divididos entre 365.256363004 es una aproximación del programa, no un algoritmo exacto de cumpleaños. Las frases que hacen que `this` sea siempre `window` se restringen al contexto de llamada utilizado: no son una regla universal. [Páginas 99–113](3-El-lenguaje-JavaScript.pdf#page=99).

## Funciones flecha y clonado

### Expresiones de función flecha

Las funciones flecha ofrecen una escritura breve y no crean un `this` ni un `arguments` propios. El tema introduce:

```javascript title="Ejemplos de flechas" origen="páginas 115 y 117"
const cuadrado = numero => numero ** 2;
const producto = (x, y) => x * y;
const miNombre = () => "Juan Manuel";
```

Con un cuerpo de expresión se devuelve directamente su resultado. Con un cuerpo entre llaves hay que escribir `return` cuando se quiera devolver un valor, como hace la función que separa una frase en palabras y construye una lista. Por eso la afirmación «siempre tienen return implícito» de la página 114 necesita ese matiz.

La función flecha conserva el `this` de su entorno; no se debe memorizar como «`this` siempre es `window`». El material también indica que no se usan como constructores. El [archivo de funciones flecha](../04-tecnologias-y-recursos-javascript/ejemplos/103-Funciones-flecha.js) compara varias llamadas.

### Copia profunda con structuredClone

`structuredClone()` se presenta como una función global que permite copiar profundamente los datos del ejemplo. El objeto de setas contiene un array: al añadir `pantherina` a la copia y eliminar el último elemento del original, ambos arrays terminan con contenidos diferentes.

```javascript title="Clonado del ejemplo" origen="página 119"
const setas1 = { amanita: ["muscaria", "virosa"] };
const setas2 = structuredClone(setas1);
setas2.amanita.push("pantherina");
setas1.amanita.pop();
```

El resultado descrito es `setas2.amanita = ["muscaria", "virosa", "pantherina"]` y `setas1.amanita = ["muscaria"]`. El ejemplo acredita la independencia de esos datos; no demuestra que se pueda copiar así cualquier objeto imaginable. [Páginas 114–120](3-El-lenguaje-JavaScript.pdf#page=114).

## Mensajes emergentes y ámbito

`window.alert` muestra un mensaje, `window.confirm` plantea una confirmación y `window.prompt` solicita una entrada con un texto y un posible valor inicial. El PDF advierte que los navegadores pueden restringirlos y que no conviene basar en ellos toda la interacción.

Las variables locales de una función se distinguen de las globales y de las declaradas en bloques con `let` y `const`. En el ejercicio de [58Reloj.html](../04-tecnologias-y-recursos-javascript/ejemplos/58Reloj.html), la solución del material identifica como locales las variables de `inicioReloj`, `diaDeLaSemana` y `ajusta0`, sin variables globales declaradas en ese ejemplo.

**Explicación didáctica:** ámbito y duración están relacionados, pero no son sinónimos. El capítulo de generadores y el de referencias muestran situaciones en las que un estado puede mantenerse mientras exista una referencia que lo haga accesible. Las frases generales sobre «valor que solo perdura dentro de la función» se entienden en el ejemplo inmediato. [Páginas 122–128](3-El-lenguaje-JavaScript.pdf#page=122).

## Eventos y gestores

### Qué es un evento

Un **evento** es un acontecimiento originado por el usuario o por el sistema: clic, carga, envío de formulario, movimiento del ratón, pulsación de tecla o cambio de foco. Un **gestor** es el código que responde.

| Grupo del PDF | Ejemplos y significado |
|---|---|
| Foco y edición | `focus`, `blur`, `change`, `select` |
| Ratón | `click`, `dblclick`, `mousedown`, `mouseup`, `mousemove`, `mouseover`, `mouseout` |
| Teclado | `keydown`, `keyup` y el ejemplo histórico `keypress` |
| Documento y ventana | `load`, `unload`, `resize` |
| Formulario | `submit`, `reset` |

Las tablas de las páginas 131–132 permiten relacionarlos con elementos. Los nombres con `on` son atributos o propiedades de gestión; al registrar mediante `addEventListener` se usa el nombre del evento sin `on`.

### Cuatro formas que compara el tema

| Forma | Ejemplo | Observación |
|---|---|---|
| Atributo HTML | `onclick="accion()"` | El PDF desaconseja mezclar el comportamiento con el marcado |
| Propiedad JS | `boton.onclick = accion` | Se asigna una función desde JavaScript |
| Atributo mediante JS | `boton.setAttribute("onclick", "accion()")` | Se establece texto de un atributo; no es la misma operación que pasar una función |
| Escucha de eventos | `boton.addEventListener("click", accion)` | Permite registrar varios gestores |

```javascript title="Registro de un gestor" origen="página 159; variable del ejemplo"
const button = document.querySelector("button");
const action = () => alert("Hello!");
button.addEventListener("click", action);
```

Pasar `action` registra la función. Escribir `action()` la ejecutaría en ese momento y entregaría su resultado. La página 160 añade dos listeners al mismo botón: uno muestra el mensaje y otro alterna una clase. Son dos reacciones a un solo evento.

### Ejemplos y datos del evento

El reloj de las páginas 137–140 usa `Date`, formato con ceros y `setTimeout` para renovar la información. Los ejemplos de ratón consultan `event.clientX` y `event.clientY`; los de teclado muestran `keyCode` y `String.fromCharCode` como técnicas del código histórico. El formulario comprueba campos obligatorios y utiliza `event.returnValue` en su versión original.

El menú [118-evento-menu.js](../04-tecnologias-y-recursos-javascript/ejemplos/118-evento-menu.js) registra un listener en la lista y consulta **`event.target`** para saber qué elemento produjo el clic. Ilustra cómo un gestor en un contenedor puede distinguir el elemento seleccionado.

Los ejemplos modernos del tema seleccionan elementos con `querySelector` y `querySelectorAll`; los archivos 110–114 conservan las variantes. Las advertencias sobre los atributos en línea expresan una decisión de organización del curso; **no significan que esos ejemplos dejen de ser sintaxis JavaScript por aparecer como desaconsejados**. [Páginas 130–166](3-El-lenguaje-JavaScript.pdf#page=130).

## Arrays y ordenación

### Secuencias dinámicas y heterogéneas

Un **array** es una secuencia ordenada de valores con posiciones numéricas llamadas índices. Los índices comienzan en **0**. Sus elementos pueden ser de tipos diferentes, incluidos objetos y otros arrays. No es necesario fijar previamente el tamaño para todos los usos: puede crecer durante la ejecución.

```javascript title="Formas de creación" origen="página 169; ejemplos con let"
let vacio = [];
let primos = [2, 3, 5, 7, 11];
let miscelanea = [1.7, true, "c"];
let reservado = new Array(27);
let valores = new Array(1, 9, 5, 8, 3, "más");
```

Un argumento numérico en `new Array(27)` establece la longitud; no produce automáticamente una secuencia con los valores 0 a 26. Con varios argumentos como en `valores`, estos son los elementos iniciales.

### Longitud y dispersión

Un array **disperso** tiene índices sin elemento asignado entre posiciones utilizadas. El ejemplo [52ArraysDispersos.html](../04-tecnologias-y-recursos-javascript/ejemplos/52ArraysDispersos.html) guarda valores en los índices 0, 25, 30, 40, 50 y 75.

**Errata de la página 168:** la longitud no es el mayor índice ocupado, sino que en ese ejemplo es **76**, una unidad más que 75. Tampoco es el número de valores asignados, que es seis. Un recorrido desde cero hasta `length - 1` encontrará huecos. El archivo evita mostrar ciertos valores con una comparación `!= null`; eso es una decisión del ejemplo, no una definición de los huecos.

El tema indica como mayor índice ordinario de array `2 ** 32 - 2`, es decir, 4294967294. Este límite no debe confundirse con `MAX_SAFE_INTEGER`, que pertenece a otra cuestión.

La página 179 llama **array estático** a un array que el programa mantiene con tamaño fijo evitando operaciones que lo cambian. Es una convención de uso: `const colores = [...]` impide sustituir el array, pero no bloquea por sí mismo `push` o `pop`.

### Ordenación y operaciones de extremos

`sort()` ordena cadenas en el ejemplo de automóviles. Para números, las páginas 173–174 proporcionan comparadores:

```javascript title="Comparación numérica" origen="páginas 173–174"
function comparacionNumericaAscendente(x, y) {
    return x - y;
}
function comparacionNumericaDescendente(x, y) {
    return y - x;
}
let misNumeros = [127, 5, 40, 27, 1, 25];
misNumeros.sort(comparacionNumericaAscendente);
```

El resultado ascendente es `[1, 5, 25, 27, 40, 127]`. Se entrega la función de comparación, sin llamarla en ese punto, para que `sort` la utilice al comparar pares. El [archivo de ordenación numérica](../04-tecnologias-y-recursos-javascript/ejemplos/39OrdenarArrayNumerico.html) muestra también el orden descendente.

| Operación utilizada en el material | Efecto |
|---|---|
| `push(valor)` | Añadir al final |
| `pop()` | Extraer del final |
| `unshift(valor)` | Añadir al principio |
| `shift()` | Extraer del principio |
| `reverse()` | Invertir el orden |
| `concat(...)` | Construir una concatenación |
| `join(separador)` | Construir una cadena con los elementos |

Los ejemplos 37–40 incorporan una clase `ElementoDOM` para presentar los valores como títulos y párrafos. Los arrays heterogéneos y dispersos se muestran en los ejemplos 51–52; la lista de complementos de `navigator` de las páginas 180–181 está expresamente marcada como obsoleta en el PDF. [Páginas 168–181](3-El-lenguaje-JavaScript.pdf#page=168).

## Prototipos y estructuras de datos

### Cadena de prototipos

Cuando se busca una propiedad, JavaScript mira primero el objeto; si no está allí, puede continuar por su prototipo. Ese prototipo puede tener a su vez otro prototipo: es la **cadena de prototipos**.

En el ejemplo de una función constructora `Persona`, `Persona.prototype.saludar` queda disponible para las instancias creadas con `new Persona(...)`. La propiedad del constructor y el enlace de una instancia no deben confundirse:

| Concepto | Papel en el ejemplo |
|---|---|
| `Persona.prototype` | Objeto que aporta miembros heredados a sus instancias |
| `Object.getPrototypeOf(juan)` | Consulta del prototipo de la instancia `juan` |
| `__proto__` | Forma de acceso al enlace que utiliza la explicación histórica |

![Tabla que distingue prototype como propiedad de funciones constructoras y __proto__ como acceso al prototipo de un objeto.](figuras/pagina-185-prototype-y-proto.png)

**Figura original, [página 185](3-El-lenguaje-JavaScript.pdf#page=185).** La diferencia relevante es entre el objeto utilizado como prototipo y el enlace desde una instancia. La explicación del PDF «cada función tiene prototype» es demasiado general: no se necesita esa afirmación para entender sus funciones constructoras. Tampoco es correcto llamar a `prototype` un «constructor global», como hace la página 189.

### Extender objetos estándar

Las páginas 186–192 muestran cómo añadir `ultimo()` a `Array.prototype`, una operación para capitalizar a `String.prototype` y métodos para mostrar o transformar arrays. El efecto se comparte entre instancias; no es una propiedad exclusiva de un solo array.

El propio PDF advierte de conflictos, sobrescritura de métodos y problemas con bibliotecas. [59ArrayPrototype.html](../04-tecnologias-y-recursos-javascript/ejemplos/59ArrayPrototype.html) es una demostración de ese alcance compartido. **Discrepancia del código:** mezcla `Array.prototype.nombre` con `Array.nombre`; una propiedad del constructor y una del prototipo no son la misma ubicación. El archivo se conserva sin alterar y no se utiliza esa mezcla para definir cómo debe guardarse el nombre de cada instancia.

### Pila, cola y lista de dos extremos

Las clases del final del bloque encapsulan arrays:

| Estructura | Métodos del ejemplo | Orden o capacidad |
|---|---|---|
| `PilaLIFO` | `apilar` usa `push`; `desapilar` usa `pop` | Sale lo último que entró |
| `ColaFIFO` | `encolar` usa `unshift`; `desencolar` usa `pop` | Sale lo primero que entró |
| `ListaDoble` | Inserta y elimina en cabeza y cola con `unshift`, `shift`, `push`, `pop` | Permite operar en ambos extremos y consultar posiciones |

**Explicación didáctica:** una cola no tiene que añadir necesariamente por el final. Añadir por un extremo y retirar por el opuesto produce el orden FIFO de este ejemplo.

La «lista doblemente encadenada» de la página 198 está implementada mediante **un array**, sin nodos con enlaces anterior/siguiente. Su nombre no demuestra que sea una implementación enlazada. Se estudian sus operaciones reales. Archivos: [Pila](../04-tecnologias-y-recursos-javascript/ejemplos/98-EC6-Ejemplo-clase-Pila.html), [Cola](../04-tecnologias-y-recursos-javascript/ejemplos/99-EC6-clase-Cola.html) y [ListaDoble](../04-tecnologias-y-recursos-javascript/ejemplos/100-EC6-clase-ListaDoble.html). [Páginas 182–198](3-El-lenguaje-JavaScript.pdf#page=182).

## Map y Set

### Correspondencias con Map

Un **Map** almacena pares clave/valor. En el modelo del tema, cualquier valor puede actuar como clave o como valor, incluidos objetos. La iteración respeta el orden de inserción y un `for ... of` permite obtener cada pareja `[clave, valor]`.

| Miembro | Operación |
|---|---|
| `set(clave, valor)` | Insertar o asociar el valor a la clave |
| `get(clave)` | Consultar el valor |
| `has(clave)` | Comprobar la presencia de la clave |
| `delete(clave)` | Borrar la pareja |
| `clear()` | Vaciar la colección |
| `size` | Número de parejas |
| `keys()`, `values()` | Recorrer claves o valores |

La clase [Correspondencia](../04-tecnologias-y-recursos-javascript/ejemplos/101-EC6-clase-Correspondencia.html) envuelve esas operaciones y usa números telefónicos como claves y nombres como valores. Su método `buscar` usa búsqueda sobre cadenas; aunque `Map` permita valores de cualquier tipo, **ese método concreto presupone que los valores aceptan `search`**. La capacidad de la estructura no se transmite automáticamente a cualquier operación escrita sobre ella. [Páginas 200–203](3-El-lenguaje-JavaScript.pdf#page=200).

### Conjuntos sin repeticiones

Un **Set** guarda valores únicos. Sus operaciones básicas del PDF son `add`, `delete`, `has`, `clear`, iteración y `size`. La expansión de un conjunto permite volver a un array.

```javascript title="Operaciones de conjuntos de las diapositivas" origen="páginas 206–209"
const numeros = [1, 2, 2, 3, 4, 4, 5];
const sinDuplicados = [...new Set(numeros)];
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);
const interseccion = new Set([...setA].filter(x => setB.has(x)));
const union = new Set([...setA, ...setB]);
const diferencia = new Set([...setA].filter(x => !setB.has(x)));
```

Los resultados son `[1,2,3,4,5]` sin duplicados; `{3,4}` en la intersección; `{1,2,3,4,5,6}` en la unión; y `{1,2}` en la diferencia A−B. **Errata de la página 208:** la explicación inferior repite la descripción de filtrar la intersección, pero el código de unión expande ambos conjuntos. El bloque sigue el código visible, no esa frase repetida. [Páginas 204–209](3-El-lenguaje-JavaScript.pdf#page=204).

## Expresiones regulares

### Patrones y creación

Una **expresión regular** describe un patrón para buscar combinaciones de caracteres en una cadena. Puede crearse mediante un literal, como `/ab+c/`, o mediante `new RegExp('ab+c')`.

| Elemento | Significado utilizado |
|---|---|
| `*` | Cero o más repeticiones |
| `+` | Una o más |
| `?` | Cero o una |
| `{3}`, `{1,5}`, `{2,}` | Cantidad exacta, intervalo o mínimo |
| `\d`, `\D` | Dígito y su complemento |
| `\s`, `\S` | Espacio en blanco y su complemento |
| `^`, `$` | Inicio y final de la cadena en el patrón ilustrado |
| `[A-Z]` | Rango de caracteres |
| `(...)`, `|` | Agrupación y alternativas |

**Errata de la página 214:** equipara `\w` con `[a-zA-Z]`. Esa equivalencia omite dígitos y guion bajo; no debe memorizarse así. La distinción general es entre caracteres de palabra y su complemento `\W`.

### Lectura de un patrón completo

La página 215 utiliza el siguiente literal equivalente a la cadena del constructor del PDF:

```javascript title="Patrón de matrículas del material" origen="página 215; forma literal para facilitar la lectura"
const er = /^[A-Z]{1,2}\s\d{4}\s([B-D]|[F-H]|[J-N]|[P-T]|[V-Z]){3}$/;
```

Se exige desde el inicio una o dos letras mayúsculas, espacio, cuatro dígitos, espacio y tres consonantes de los rangos indicados hasta el final. El objetivo es aprender a descomponer el patrón. **El ejemplo no constituye una comprobación jurídica o exhaustiva de los formatos de matrícula**. En un `RegExp` construido con cadena, las barras inversas del ejemplo aparecen duplicadas para atravesar primero la sintaxis de la cadena.

### Métodos y banderas

| Método | Resultado o finalidad descrita |
|---|---|
| `RegExp.exec` | Información de la coincidencia |
| `RegExp.test` | Booleano de coincidencia |
| `String.match` | Coincidencias o `null`, según el uso |
| `String.search` | Posición de coincidencia o −1 |
| `String.replace` | Sustitución según el patrón |
| `String.split` | División en partes |

Las banderas presentadas son `g` (global), `i` (sin distinguir mayúsculas), `m` (multilínea), `u` (tratamiento Unicode) y `y` (búsqueda desde la posición controlada por el patrón). Se escriben después de la barra de cierre del literal.

El ejemplo [50Sistema.html](../04-tecnologias-y-recursos-javascript/ejemplos/50Sistema.html) busca patrones en `navigator.userAgent`, identifica un sistema y consulta la presencia de API. Algunas comprobaciones contienen prefijos de fabricantes y nombres históricos. Ilustran patrones, condiciones y consultas de capacidades; no se convierten en un detector universalmente fiable de cualquier navegador. [Páginas 211–221](3-El-lenguaje-JavaScript.pdf#page=211).

## Eval y manejo de excepciones

### Evaluar texto como código

`eval()` interpreta una cadena como código JavaScript. La calculadora del tema toma la cadena de un campo y muestra el resultado de evaluarla. El PDF destaca su potencia y **desaconseja usarla con código introducido por usuarios**, porque ejecutar texto permite introducir instrucciones, no solo operaciones aritméticas.

Se conserva [48eval-calculadora.html](../04-tecnologias-y-recursos-javascript/ejemplos/48eval-calculadora.html) como ejemplo original de estudio. Escribir un campo con apariencia de calculadora no restringe por sí solo el lenguaje que acepta `eval`. [Páginas 223–225](3-El-lenguaje-JavaScript.pdf#page=223).

### Try, catch y finally

`try` delimita instrucciones que pueden lanzar una excepción; `catch` gestiona el error; `finally` permite un tramo final. El ejemplo [66-Try-Catch.html](../04-tecnologias-y-recursos-javascript/ejemplos/66-Try-Catch.html) rodea `eval(x)` y escribe un mensaje cuando falla.

```javascript title="Estructura de manejo de excepciones" origen="explicación didáctica a partir de páginas 227–229"
try {
    // Operación que puede fallar.
} catch (error) {
    // Gestión del error recibido.
} finally {
    // Trabajo final del bloque.
}
```

**Límite del original:** la página 227 incluye una variante `catch (error if condicion)` expresamente rotulada *non-standard*. No se utiliza como sintaxis común. Además, capturar errores no impide que `eval` ejecute instrucciones no deseadas que no produzcan excepción; son problemas diferentes.

## DOM: estructura y selección

### El documento como árbol

El **DOM**, Modelo Objeto Documento, representa el documento como una jerarquía de nodos. JavaScript utiliza esa estructura para consultar y modificar HTML. En el ejemplo, `document` es el nodo documento, `html` contiene `head` y `body`, y el cuerpo contiene un encabezado y un párrafo con texto y una cursiva.

![Fragmento HTML y árbol con document, html, head, body, title, h1, p, texto e i.](figuras/pagina-231-arbol-dom.png)

**Figura original, [página 231](3-El-lenguaje-JavaScript.pdf#page=231).** La cursiva es un elemento dentro del párrafo; los textos son nodos distintos de las etiquetas que los contienen. Esa diferencia explica por qué «primer hijo» no siempre significa «primer elemento HTML».

La historia del tema distingue DOM nivel 0, extensiones de Netscape e Internet Explorer y DOM estandarizado. `document.layers` y `document.all` aparecen como tecnologías obsoletas de ese contexto. Las fechas y la referencia a Element Traversal de la página 232 no se convierten aquí en una declaración de «última versión vigente» de todo el DOM.

### Node y sus propiedades

La interfaz **Node** aporta propiedades y operaciones comunes. El material distingue nodos de elemento, texto y documento y muestra la jerarquía de interfaces de la página 235.

| Propiedad o constante | Utilidad |
|---|---|
| `nodeName` | Nombre del nodo; no equivale al atributo `id` |
| `nodeType` | Clase de nodo |
| `Node.ELEMENT_NODE`, valor 1 | Identificar un elemento |
| `Node.TEXT_NODE`, valor 3 | Identificar texto |
| `Node.DOCUMENT_NODE`, valor 9 | Identificar el documento |
| `nodeValue` | Valor del nodo; en los ejemplos se aplica al texto |

**Aclaración de la página 236:** `innerHTML` se utiliza en elementos para leer o reemplazar marcado; no es una propiedad indistinta de cualquier nodo por el hecho de implementar `Node`.

### Seleccionar elementos

| Operación | Selección |
|---|---|
| `getElementById` | Un elemento por identificador |
| `getElementsByName` | Elementos por nombre |
| `getElementsByTagName` | Elementos por etiqueta |
| `getElementsByClassName` | Elementos por clase |
| `querySelector` | Primer elemento que coincide con un selector CSS |
| `querySelectorAll` | Conjunto de coincidencias del selector |

Las páginas 239–241 desaconsejan usar identificadores o nombres dentro del criterio docente, aunque numerosos ejemplos previos los utilizan. No significa que `getElementById` sea por ello una API inexistente. Los ejemplos de eventos de la parte final prefieren selectores.

**Erratas de nombres:** el texto escribe `getElementByName` y `getElementByTagName` en algunas páginas; la forma de las colecciones es `getElementsByName` y `getElementsByTagName`. La distinción singular/plural es relevante para copiar código. [Páginas 231–242](3-El-lenguaje-JavaScript.pdf#page=231).

## DOM: recorrido y modificación

### Relaciones y operaciones

| Relación | Significado |
|---|---|
| `firstChild`, `lastChild` | Primer y último hijo |
| `childNodes` | Colección de nodos hijos, incluidos los de texto |
| `previousSibling`, `nextSibling` | Hermano anterior y siguiente |

El PDF llama a `childNodes` un array en su descripción simplificada; lo relevante es que es una colección de nodos que se puede consultar, no asumir que incorpora todos los métodos de `Array`.

| Método | Modificación |
|---|---|
| `appendChild(nuevo)` | Añadir un hijo al final |
| `insertBefore(nuevo, referencia)` | Insertar antes de una referencia; con `null`, al final |
| `replaceChild(nuevo, antiguo)` | Sustituir un hijo |
| `removeChild(hijo)` | Quitar un hijo |
| `hasChildNodes()` | Comprobar si existen hijos |
| `cloneNode(true)` | Copiar el nodo y sus descendientes |

El parámetro de `cloneNode` permite distinguir copiar solo un nodo de copiar también sus hijos. No se debe confundir este método del DOM con `structuredClone`, explicado antes para los datos del objeto.

### Ejemplos completos del bloque

1. [33DOMocultarMostrar.html](../04-tecnologias-y-recursos-javascript/ejemplos/33DOMocultarMostrar.html) consulta casillas y modifica `style.visibility` entre `visible` y `hidden`. Se controla la presentación del elemento.
2. [34DOMmodificaTexto.html](../04-tecnologias-y-recursos-javascript/ejemplos/34DOMmodificaTexto.html) cambia `firstChild.nodeValue`. Presupone que ese primer hijo es el nodo de texto que se quiere modificar.
3. [35DOMincluyeTexto.html](../04-tecnologias-y-recursos-javascript/ejemplos/35DOMincluyeTexto.html) crea un nodo con `createTextNode`, lo añade al párrafo y vacía el campo de entrada.
4. [36documentWrite.html](../04-tecnologias-y-recursos-javascript/ejemplos/36documentWrite.html) muestra `title`, `URL`, `referrer` y `lastModified`, como información del documento.
5. [42DOMordenarArray.html](../04-tecnologias-y-recursos-javascript/ejemplos/42DOMordenarArray.html) añade texto a un array, lo ordena y usa `join("\n")` para mostrar las cadenas.

**Explicación didáctica:** `textContent` trata un texto como contenido textual; `innerHTML` interpreta una cadena como marcado; `createElement` y `createTextNode` crean nodos de clases distintas. Elegir entre ellos depende del resultado que se quiere producir, no solo de que todos permitan «escribir algo». [Páginas 237–252](3-El-lenguaje-JavaScript.pdf#page=237).

## Promesas y asincronía

Una **promesa** representa el resultado eventual de una operación asíncrona: puede terminar con un valor o con un error. El PDF la presenta como una forma de ordenar operaciones sin acumular callbacks anidados.

| Estado | Significado |
|---|---|
| `pending` | La operación todavía no ha terminado |
| `fulfilled` | Ha terminado satisfactoriamente |
| `rejected` | Ha terminado con rechazo o error |

![Tabla de los tres estados de una promesa: pending, fulfilled y rejected.](figuras/pagina-255-estados-promesa.png)

**Figura original, [página 255](3-El-lenguaje-JavaScript.pdf#page=255).** Una promesa pendiente no es todavía un éxito ni un error. Las reacciones se organizan para el resultado que llegue después.

### Crear, consumir y encadenar

`new Promise((resolve, reject) => {...})` recibe el código que inicia la operación. `resolve` satisface la promesa y `reject` la rechaza. Los ejemplos de las páginas 256–258 usan un temporizador para simular una espera.

| Método | Papel en el flujo del tema |
|---|---|
| `.then(...)` | Procesar un resultado satisfactorio y continuar |
| `.catch(...)` | Gestionar el rechazo de la cadena |
| `.finally(...)` | Ejecutar una acción final al asentarse la promesa |

**Explicación didáctica:** si un paso inicia otra operación asíncrona que debe esperarse, tiene que devolver su promesa para integrarla en la cadena. De lo contrario, escribir dos `.then` seguidos no basta para demostrar que el primero espere el trabajo que ha iniciado.

### Fetch y async/await

`fetch` realiza peticiones HTTP en el entorno web y devuelve una promesa. La respuesta se puede leer con `response.json()` en los ejemplos que reciben JSON. El esquema encadena la petición, la lectura del cuerpo y el uso de los datos.

El material relaciona las promesas con **`async/await`**, que permite expresar la espera de un resultado sin bloquear toda la interacción del navegador. «Esperar» se refiere a la continuación de esa operación asíncrona, no a hacer que la página entera deje de responder. El tema siguiente desarrolla `Response`, comprobación del estado y lectura de formatos. [Páginas 254–260](3-El-lenguaje-JavaScript.pdf#page=254).

## Ejemplo de la pizzería

El conjunto [122-Promesas-pizzeria.html](../04-tecnologias-y-recursos-javascript/ejemplos/122-Promesas-pizzeria.html) y [su archivo JavaScript](../04-tecnologias-y-recursos-javascript/ejemplos/122-Promesas-pizzeria.js) combina clase, selección del DOM, eventos y promesas.

### Estado y preparación del pedido

`Pizzeria` guarda el nombre y un menú con Barbacoa, Margarita y Tres Quesos. `pedirPizza(sabor)` muestra primero que se ha recibido el pedido, inicia una promesa y simula dos segundos de preparación. Si el sabor está en el menú, resuelve; si no está, rechaza.

```javascript title="Preparación de una pizza" origen="122-Promesas-pizzeria.js; método original"
pedirPizza(sabor) {
    const resultado = document.querySelector("p");
    resultado.textContent = `📞 Pedido recibido: ${sabor}`;
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (this.menu.includes(sabor)) {
                resolve(`🍕 Tu pizza de ${sabor} está lista`);
            } else {
                reject(`❌ Lo siento, no tenemos pizza de ${sabor}`);
            }
        }, 2000);
    });
}
```

El mensaje inicial es **inmediato**; no demuestra que la promesa ya esté satisfecha. La comprobación y el resultado ocurren dentro del callback programado.

### Entrega y secuencia

`entregarPizza(mensaje)` devuelve otra promesa con un segundo de espera. `procesarPedido(sabor)` encadena:

```javascript title="Cadena de preparación y entrega" origen="122-Promesas-pizzeria.js; fragmento original"
this.pedirPizza(sabor)
    .then((mensaje) => this.entregarPizza(mensaje))
    .then((confirmacion) => {
        resultado.textContent = confirmacion;
    })
    .catch((error) => {
        resultado.textContent = error;
    });
```

La primera flecha devuelve la promesa de entrega. Por eso el siguiente `.then` recibe la confirmación después de esa segunda operación. Para un sabor válido, la secuencia simula unos dos segundos más uno; los temporizadores no son una medida de precisión temporal. Para Piña, ausente del menú, el flujo va al rechazo sin entregar una pizza.

![Interfaz de la pizzería con Tres Quesos seleccionado y mensaje de entrega satisfactoria.](figuras/pagina-262-pizzeria-exito.png)

**Figura original, [página 262](3-El-lenguaje-JavaScript.pdf#page=262).** Las páginas 261 y 263 muestran el estado inicial y el rechazo. Se relacionan los mensajes con cada fase, en lugar de suponer que un clic produce instantáneamente la salida final.

El listener del botón lee `select.value` y llama al método de la instancia. Las funciones flecha conservan `this` al usar métodos desde callbacks. **Límite del ejemplo:** una misma zona de resultado recibe todos los mensajes; el código no coordina ni identifica pedidos concurrentes. Se estudia la secuencia de un pedido, sin inventar una garantía de orden entre varios clics rápidos. [Páginas 261–270](3-El-lenguaje-JavaScript.pdf#page=261).

## Memoria y referencias débiles

### Alcanzabilidad y recolección

JavaScript gestiona memoria mediante un **recolector de basura**. El PDF explica la alcanzabilidad: un objeto puede seguir vivo porque es accesible desde variables globales, llamadas activas u otros objetos alcanzables. Una variable que contiene un objeto mantiene una referencia a él; no es una copia independiente de todos sus datos.

La ausencia de una referencia fuerte puede hacer que un objeto sea recolectable. **Recolectable no significa eliminado en un instante que el programa pueda predecir.** Esta condición es esencial para interpretar las referencias débiles. [Página 272](3-El-lenguaje-JavaScript.pdf#page=272).

### WeakRef

`WeakRef` mantiene una referencia sin impedir por sí sola la recolección del objeto. `.deref()` permite consultar el objeto si sigue disponible. El ejemplo de la página 274 crea un objeto, lo envuelve en una referencia débil y después asigna `null` a la variable que lo referenciaba fuertemente.

```javascript title="Referencia débil del PDF" origen="página 274; comentario final aclarado"
let objeto = { mensaje: "Hola mundo" };
let referenciaDebil = new WeakRef(objeto);
console.log(referenciaDebil.deref());
objeto = null;
// Más adelante deref() podría devolver undefined si el objeto se recolecta.
```

No se garantiza que la siguiente llamada ya devuelva `undefined`. El material advierte que no debe basarse una lógica crítica en que el objeto siga siempre disponible. Se mencionan cachés y datos temporales como motivación. [Páginas 273–275](3-El-lenguaje-JavaScript.pdf#page=273).

### WeakMap y WeakSet

El bloque utiliza **objetos como claves de WeakMap** y **objetos como valores de WeakSet**. La relación débil permite que la colección no mantenga por sí sola vivo al objeto cuando ya no existe otra referencia fuerte.

| Estructura | Relación que guarda en los ejemplos | Recorrido |
|---|---|---|
| `Map` | Clave y valor | Iterable |
| `Set` | Valor único | Iterable |
| `WeakMap` | Datos asociados a un objeto clave | No se enumera mediante `for ... of` |
| `WeakSet` | Pertenencia de un objeto | No se enumera mediante `for ... of` |

La página 277 asocia datos a un objeto usuario con `WeakMap.set` y los consulta con `get`. La página 282 añade un usuario a un `WeakSet` y verifica `has(usuario)`. Asignar `null` a la variable fuerte permite explicar la posibilidad de recolección, sin afirmar cuándo ocurrirá.

**Límites del original:** este capítulo dice «solo objetos», mientras el tema de Lenguajes de Script menciona símbolos en mecanismos débiles al hablar de nuevas ediciones. Los ejemplos presentes usan objetos y ese es el alcance que se desarrolla, sin convertir la descripción introductoria en una regla universal para toda edición. Asociar datos en un `WeakMap` tampoco demuestra por sí solo que sean secretos o que la memoria se borre de forma segura: la utilidad mostrada es la relación débil y la ausencia de enumeración. Las páginas 278–280 repiten el mismo contenido y se integran una sola vez. [Páginas 276–282](3-El-lenguaje-JavaScript.pdf#page=276).

## DHTML y ejercicios propuestos

El PDF llama **DHTML** a la combinación histórica de HTML, CSS, JavaScript y DOM extendido por fabricantes. Las versiones incompatibles de Microsoft y Netscape se estudian como contexto de la estandarización. La página 284 marca esas variantes como obsoletas; no se necesita incorporar sus extensiones particulares a una aplicación nueva.

Las páginas 296–297 proponen dos ejercicios **optativos**:

1. **Formulario con JavaScript:** HTML5 validado, varios tipos de entrada y comprobaciones que aporten lógica JavaScript. Se valoran presentación, complejidad, originalidad, creatividad y elementos del lenguaje. Los ejemplos de correo, URL y DNI son sugerencias del enunciado, no una afirmación de que HTML no compruebe nunca ciertos formatos.
2. **Aplicación libre con JavaScript:** HTML5 validado y computación obligatoria en JavaScript; se valoran los mismos aspectos de calidad.

Ambos enunciados piden JavaScript puro y excluyen bibliotecas como jQuery para esos ejercicios concretos. Los ejercicios son contenido del material; su mención no ejecuta ni entrega una práctica en nombre del usuario.

## Repaso resuelto

::: pregunta Un array solo tiene asignados los índices 0 y 75. ¿Su longitud es dos o 75?
Ninguna de las dos: en ese caso es 76. Hay dos posiciones con valor asignado, pero la longitud incluye el intervalo hasta una posición después del índice mayor. Es la distinción que ilustra el array disperso.
:::

::: pregunta ¿Por qué no se escribe addEventListener("click", accion()) para registrar accion?
Porque `accion()` llama a la función en ese momento. El registro necesita recibir la función que se ejecutará al ocurrir el evento, como `accion` o una función flecha.
:::

::: pregunta ¿En qué se diferencian call, apply y bind?
`call` y `apply` invocan la función con un receptor indicado; reciben los argumentos individualmente o mediante un array. `bind` crea una función con el receptor fijado para una llamada posterior.
:::

::: pregunta ¿Qué operación de la pizzería hace que el segundo then espere la entrega?
La primera reacción devuelve `this.entregarPizza(mensaje)`, que es una promesa. La cadena sigue el resultado de esa operación antes de ejecutar la reacción que presenta la confirmación.
:::

::: pregunta ¿Cambiar this.#saldo desde retirar equivale a hacer pública la propiedad?
No. El método es la interfaz pública y controla las condiciones de la modificación; el campo privado sigue siendo interno a la clase.
:::

::: pregunta ¿Un objeto deja de existir inmediatamente al asignar null a una variable?
No se deduce eso. Puede seguir alcanzable por otras referencias; si no lo está, puede ser recolectable, pero el momento de recolección no se fija con esa asignación.
:::

## Referencias y cobertura

El tema conecta **estado, comportamiento e interacción**: los objetos guardan datos; métodos y funciones los procesan; eventos inician acciones; el DOM representa sus efectos visibles; las promesas organizan resultados que llegan después; las referencias determinan qué datos siguen siendo alcanzables.

Referencias que el PDF cita, sin incorporar teoría externa:

- [Documentación JavaScript de MDN](https://developer.mozilla.org/es/docs/Web/JavaScript), [precedencia de operadores](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_Precedence) y [DOM del W3C](https://www.w3.org/DOM/).
- [Ejemplos docentes originales](https://web.dptoinformatica.uniovi.es/cueva/JavaScript/CursoJavaScript.html) y [tutorial de Lenguaje JS](https://lenguajejs.com/javascript/).
- Bibliografía de las páginas 289–294: Stefanov, *Object-Oriented JavaScript* (2008); Flanagan, *JavaScript: The Definitive Guide*, 6.ª edición (2011); Gauchat, *El gran libro de HTML5, CSS3 & Javascript* (2019 en este PDF); Ballard y Moncur, *JavaScript in 24 Hours*, 6.ª edición (2015); Resig y Bibeault, *JavaScript Ninja* (2013); Truman, *HTML5, CSS3 and JavaScript* (2022). El original advierte de las limitaciones de las obras que se quedan en versiones antiguas.

**Cobertura:** se revisan las 298 páginas, incluidas las tablas y el código en imágenes, la jerarquía DOM, los estados de promesas, las demostraciones de clases y referencias débiles, bibliografía y ejercicios. Se integran cinco figuras originales y se enlazan los archivos adjuntos reales. Las páginas de índice y las repeticiones se agrupan; cada bloque temático tiene desarrollo, ejemplos y referencias. Se señalan erratas, simplificaciones y diferencias entre código antiguo y criterios docentes. Las aclaraciones o adaptaciones de fragmentos se identifican; los archivos originales se mantienen sin cambios. No se han ejecutado peticiones externas ni se han añadido resultados de servicios o navegadores no probados.
