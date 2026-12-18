---
asignatura: Software y Estándares para la Web
titulo: Control tipo test: Computación en el Cliente
resumen: Guía rápida con las claves y trampas de las 60 preguntas del control de Computación en el Cliente, seguida de 20 preguntas inéditas de práctica estilo examen con explicación.
---

# Control tipo test: Computación en el Cliente

## Contenido

- [Claves rápidas del control de Computación en el Cliente](#claves-rapidas-del-control-de-computacion-en-el-cliente)
- [Trampas y patrones clave del examen](#trampas-y-patrones-clave-del-examen)
- [20 preguntas nuevas estilo examen](#20-preguntas-nuevas-estilo-examen)

::: cifras
60 | preguntas reales analizadas
6 | fichas de repaso rápido
20 | preguntas inéditas estilo test
:::

## Claves rápidas del control de Computación en el Cliente {#claves-rapidas-del-control-de-computacion-en-el-cliente}

Esta guía condensa todas las reglas, definiciones literales y matices de las **60 preguntas** del control oficial de **Computación en el Cliente** para repasarlo en pocos minutos antes del examen.

### Trampas y patrones clave del examen {#trampas-y-patrones-clave-del-examen}

::: examen Cuidado con los literales del cuestionario oficial
- **API File de HTML5 (P13):** en el control del profesor la respuesta correcta es **las tres (`a`, `b` y `c`)**: maneja archivos locales y también archivos remotos con `XMLHttpRequest` / AJAX. No te quedes solo con «archivos locales».
- **TypeScript (P37):** respuesta correcta **`e` (todas incorrectas)**. En este examen **no** se considera un «dialecto de JavaScript», **sí** genera JavaScript y funciona en cualquier navegador (no solo en los de Microsoft).
- **`prototype` (P52):** el test da como buena la definición literal del temario: **«Es un constructor global para todos los objetos de ECMAScript»** (aunque a nivel técnico de especificación sea una propiedad/enlace de prototipo).
- **`bind()` (P5):** **`a`, `b` y `c` son correctas**: cuando se pasan callbacks como argumentos sin enlazar, `this` toma el valor de `Window`, y `bind()` enlaza `this` junto con una secuencia de argumentos separados por comas.
- **Palabra trampa «Solo / Solamente / Nunca»:** casi siempre hace falsa la opción (`<object>` solo ActiveX/Flash, arrays solo heterogéneos/dispersos, objetos creados solo con una vía, servicios Web solo JSON/XML/texto, `each()` solo tablas). **Excepción real:** **ActiveX** (P28), que **no se debe usar nunca** por motivos de seguridad.
- **Preguntas formuladas al revés (`eval()`, `WebRTC`, `ECMAScript`, `document`, `jQuery`):** lee dos veces si dicen «No permite…» o «Evalúa CSS/HTML». En el control, muchas tienen como correcta **`e` (todas incorrectas)**.
:::

::: ficha 1. Tecnologías cliente, HTTP/HTTPS y estándares (P6, P14, P16, P28, P34, P36, P37, P40, P41, P49)
- **Tecnología más usada en cliente Web:** los **Lenguajes de Script** (JavaScript/ECMAScript), por encima de Applets de Java o ActiveX.
- **`<object>` y ActiveX:** `<object>` no se aconseja por motivos de seguridad (y no es exclusivo de ActiveX ni de Flash). **ActiveX no se debe usar nunca** por seguridad (no lo salva ni firma W3C ni «Secure True», ni es de Linux o servidor).
- **HTTP sin estado:** cada petición de un cliente a un servidor **no está influenciada por transacciones previas** y no se limita al verbo `GET`. Un error en el servidor devuelve un `status` que empieza por **`5`** (`5xx`).
- **HTTPS:** el **nivel de cifrado depende del servidor remoto y del navegador del cliente**. Usa un puerto distinto de HTTP (`443` frente a `80`), sí se usa para usuario/contraseña y se emplea tanto en cliente como en servidor.
- **ECMAScript:** **sí es un estándar** (ECMA-262), no es un dialecto de JS ni una versión de JScript, y permite programación **procedural, orientada a objetos y funcional**.
- **TypeScript y WebAssembly:** en las preguntas del control sobre ambos, las opciones dadas (*es un dialecto de JS*, *no genera JS / genera JS*, *no es un estándar*, *solo navegadores Microsoft*) son **todas incorrectas**: TypeScript **sí genera JavaScript** y es multiplataforma; **WebAssembly sí es un estándar** y **no genera JavaScript** (es binario compilado).
:::

::: ficha 2. JavaScript: ámbito, funciones, `this`, objetos y colecciones (P2–P5, P8, P21, P23, P27, P29, P30, P32, P39, P43, P45, P47, P50, P52, P56, P59, P60)
- **Variables y depuración:** `let` da ámbito **local a un bloque**. `console.log("Hola")` escribe `"Hola"` en la **consola del depurador del navegador** (no modifica el DOM ni abre `alert`).
- **`Window`, `document` y predefinidos:** `Window` es **global a todos los objetos JS** y contiene propiedades como `document` y `navigator`. `document` sí se puede modificar con JS y no pertenece a Office. Los objetos **predefinidos** (como `Math`) **no necesitan crearse explícitamente**; a `Math` **lo construye el agente de usuario** (no `new Object()` ni constructoras).
- **Creación de objetos y `prototype`:** en JS los objetos **no** se crean *solo* con clases, *solo* con constructoras ni *solo* con `new Object()` (también hay literales `{}`). En el control, **`prototype`** se define como **constructor global para todos los objetos de ECMAScript**.
- **Arrays, `Map` y `RegExp`:** los arrays JS son **estáticos y dinámicos** (no *solo* heterogéneos ni *solo* dispersos). `Map` almacena pares **clave/valor**, se recorre con bucles y sus valores pueden ser objetos. Las **expresiones regulares** combinan caracteres simples y especiales y se crean con literal (`/patrón/`) o constructor `RegExp`.
- **Funciones, flecha y `toString()`:** las funciones en ECMAScript **son objetos** (`Function`, no `Array`/`Window`/`document`), no son todas anónimas y no exigen declarar tipo de retorno. `fn.toString()` devuelve un **string con el código fuente de la función**. Las **funciones flecha (`=>`) deben declararse antes de ser usadas** (y sí pueden ser anónimas y multilínea).
- **`eval()`:** evalúa código JavaScript arbitrario (no solo expresiones aritméticas/booleanas, ni CSS/HTML, ni depende de jQuery) y **se desaconseja por seguridad**.
- **`call()`, `apply()` y `bind()`:** los tres permiten invocar o enlazar funciones con un `this` distinto al objeto propietario. **`call()`** y **`bind()`** reciben argumentos separados por comas; **`apply()`** recibe un **array de argumentos**. Con **`bind()`** en callbacks se evita que `this` apunte a `Window`.
:::

::: ficha 3. Eventos HTML exactos en JavaScript (P19, P57)
| Evento | Elementos HTML definidos en el temario | Regla mnemotécnica rápida |
|---|---|---|
| **`onchange`** (P19) | `<input>`, `<select>` y `<textarea>` | Solo los **3 controles** con valor editable/seleccionable. |
| **`onblur`** (P57) | `<button>`, `<input>`, `<label>`, `<select>`, `<textarea>` y `<body>` | Los 3 anteriores **+ `<button>`, `<label>` y `<body>`**. |
:::

::: ficha 4. AJAX, `XMLHttpRequest`, JSON y servicios Web (P7, P10, P17, P18, P24, P31, P35, P51)
- **`XMLHttpRequest` y AJAX:** `XMLHttpRequest` es un **estándar del W3C** (no una API nueva de HTML5 ni de jQuery), un objeto **predefinido y global** en JS cliente que permite usar **AJAX**. AJAX usa `XMLHttpRequest` de forma **asíncrona**, puede invocarse desde jQuery, consume servicios Web y carga desde el servidor **XML, JSON y archivos de texto**.
- **JSON:** es un **formato de datos abiertos (*open data*)**, **no** deriva de XML ni es un estándar W3C ni binario. En JavaScript existe como **objeto predefinido (`JSON`)**, pero también lo soportan **Java, C#, Python** y muchos otros lenguajes.
- **Servicios Web:** los datos consumidos **no** están limitados a «solamente JSON», «solamente XML» ni «solamente texto» (pueden usar varios formatos).
:::

::: ficha 5. jQuery: constructor, selectores y métodos (P1, P9, P11, P12, P22, P42, P44, P46, P48, P53–P55)
- **Identidad y ventajas:** es la biblioteca JS **más utilizada** (frente a Angular, Bootstrap, Modernizr o Prototype). Permite recorrer el **árbol DOM y seleccionar elementos HTML**, garantiza **compatibilidad entre navegadores**, ofrece **efectos y animaciones**, soporta **AJAX** y eventos, y es extensible mediante **plug-ins**. Está escrita en JS (no PHP), no es estándar ECMAScript/W3C ni orientada a SGBD.
- **Constructor y selectores:** **`$`** es el **constructor de los objetos jQuery** (intercambiable con `jQuery`).
  - `$("*", document.body)` selecciona **todo el árbol DOM contenido en `body`**.
  - `$("h2:last")` selecciona el **último elemento `h2`**.
- **Métodos getter/setter duales (devuelven, definen y establecen):** **`text()`** (texto), **`attr()`** (atributos) y **`css()`** (una o más propiedades CSS).
- **Otros métodos del test:** **`after()`** inserta contenidos **después** de los elementos seleccionados. **`each()`** itera sobre los elementos seleccionados (no sirve para ocultar, eliminar ni se limita a tablas).
:::

::: ficha 6. APIs de HTML5 del estándar W3C (P13, P15, P20, P25, P26, P33, P38, P58)
Todas las APIs de HTML5 estudiadas **están dentro del estándar HTML5 del W3C** (no son bibliotecas externas ni librerías propias aisladas del navegador).

| API HTML5 | Qué hace exactamente en el control | Ojo con el distractor |
|---|---|---|
| **File API** (P13) | Maneja archivos locales y remotos (`XMLHttpRequest`/AJAX) | En el test son correctas **a, b y c** |
| **WebGL** (P15) | Permite crear **gráficos 3D** | No es arrastrar/soltar ni streaming |
| **Canvas** (P33) | Gráficos 2D usando **coordenadas `float`**; es estándar W3C | No es 3D (eso es WebGL) |
| **Geolocation** (P20, P38) | Propiedad de **`Navigator`** dentro del estándar HTML5 del W3C | No usa API de Google Maps ni rumbo |
| **Web Workers** (P25) | Permite procesar **tareas en segundo plano** | No es navegación offline ni multimedia |
| **WebRTC** (P26) | Comunicación en tiempo real entre navegadores | No es procesamiento de audio, portapapeles ni acceso a streaming |
:::

## 20 preguntas nuevas estilo examen {#20-preguntas-nuevas-estilo-examen}

::: test 01 · Sobre la palabra reservada `const` en JavaScript se puede decir:
a) Define variables cuyo ámbito es global a todo el script aunque estén dentro de un bloque
b) Especifica referencias con ámbito local a un bloque que deben inicializarse al declararse
c) Solo se puede utilizar para almacenar valores numéricos o cadenas de texto
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: b) Especifica referencias con ámbito local a un bloque que deben inicializarse al declararse.**
Al igual que `let`, `const` tiene ámbito de bloque (`{ ... }`), pero exige inicialización en la declaración y prohíbe reasignar la referencia (aunque un objeto o array declarado con `const` sí puede mutar su contenido interno).
:::

::: test 02 · Si el servidor responde a una petición con un código HTTP `status` que comienza por `4`, significa que:
a) La petición se completó con éxito en el servidor
b) Se produjo un error en el lado del cliente (por ejemplo, recurso no encontrado o sintaxis inválida)
c) El navegador debe reintentar automáticamente usando el protocolo FTP
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: b) Se produjo un error en el lado del cliente (por ejemplo, recurso no encontrado o sintaxis inválida).**
En HTTP, la familia `4xx` identifica errores del cliente (`400 Bad Request`, `401`, `403`, `404 Not Found`), mientras que la familia `5xx` corresponde a errores internos del servidor y `2xx` a respuestas satisfactorias.
:::

::: test 03 · Sobre la diferencia entre `call()` y `apply()` en JavaScript se puede decir:
a) `call()` invoca inmediatamente la función pasando los argumentos separados por comas
b) `apply()` invoca inmediatamente la función pasando los argumentos dentro de un array
c) Ambos métodos permiten fijar explícitamente el valor de `this` en el primer argumento
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Tanto `call()` como `apply()` ejecutan la función al instante recibiendo como primer parámetro el objeto que actuará como `this`; se diferencian únicamente en cómo reciben el resto de argumentos (lista separada por comas en `call()`, array en `apply()`). A diferencia de ambos, `bind()` devuelve una nueva función enlazada sin invocarla todavía.
:::

::: test 04 · Sobre el objeto `Set` en ECMAScript se puede decir:
a) Permite almacenar colecciones de valores únicos sin duplicados
b) Se puede recorrer mediante bucles como `for...of`
c) Puede contener valores de distintos tipos, incluidos objetos y primitivos
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
`Set` es una colección predefinida de ECMAScript que garantiza unicidad por valor, conserva el orden de inserción, admite cualquier tipo de dato e implementa iteración con `for...of` o `forEach()`.
:::

::: test 05 · Sobre los métodos del objeto predefinido `JSON` en JavaScript se puede decir:
a) `JSON.parse()` transforma una cadena con formato JSON válido en un valor u objeto JavaScript
b) `JSON.stringify()` serializa un valor u objeto JavaScript a una cadena de texto JSON
c) Ambos forman parte del objeto global `JSON` sin necesidad de librerías externas
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
El objeto nativo `JSON` proporciona exactamente esos dos métodos estándar para intercambiar estructuras de datos entre texto serializado (`stringify`) y objetos manipulables en memoria (`parse`).
:::

::: test 06 · Sobre los eventos `onfocus` y `onsubmit` en JavaScript y HTML se puede decir:
a) `onsubmit` está definido exclusivamente para el elemento `<body>`
b) `onfocus` solo se dispara cuando se pulsa el botón derecho del ratón sobre una imagen
c) Ninguno de los dos eventos puede usarse en formularios HTML
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: e) Las respuestas a, b y c son incorrectas.**
`onsubmit` se dispara sobre el elemento `<form>` al enviar el formulario (no en `<body>`), y `onfocus` se produce cuando un elemento interactivo (`<input>`, `<select>`, `<textarea>`, `<button>`, `<label>`, `<body>`) recibe el foco, ya sea por teclado o por ratón.
:::

::: test 07 · Sobre los objetos `navigator`, `location` y `screen` del entorno del navegador se puede decir:
a) Son propiedades accesibles a través del objeto global `Window`
b) `location` permite consultar o modificar la URL actual del documento
c) `screen` ofrece información sobre las dimensiones de la pantalla del usuario
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
El BOM (*Browser Object Model*) cuelga de `window`: `window.navigator` expone datos del agente de usuario (y `geolocation`), `window.location` gestiona la dirección web y `window.screen` describe la resolución y profundidad de pantalla.
:::

::: test 08 · Sobre el almacenamiento web (`localStorage` y `sessionStorage`) de HTML5 se puede decir:
a) `sessionStorage` persiste de forma indefinida incluso tras cerrar por completo el navegador y reiniciar el equipo
b) `localStorage` solo puede almacenar archivos binarios de más de 5 GB
c) Ambos obligan a enviar todas las claves y valores en cada petición HTTP como las cookies
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: e) Las respuestas a, b y c son incorrectas.**
Es justo al revés: `localStorage` persiste entre sesiones del navegador (hasta que se borre), mientras que `sessionStorage` se limita a la pestaña/sesión actual; ambos guardan pares clave-valor en texto (cadenas) en el cliente y **no** se envían automáticamente en las cabeceras HTTP como las cookies.
:::

::: test 09 · En jQuery, los métodos `html()` y `val()`:
a) Sirven únicamente para leer valores y lanzan un error si se les pasa un argumento
b) Solo funcionan cuando se seleccionan elementos mediante identificador `#id`
c) Son exclusivos de la API Canvas de HTML5
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: e) Las respuestas a, b y c son incorrectas.**
Igual que `text()`, `attr()` y `css()`, en jQuery `html()` y `val()` son métodos duales (getter/setter): sin argumentos devuelven el contenido HTML o el valor del campo de formulario, y con argumento lo establecen sobre los elementos seleccionados con cualquier selector válido.
:::

::: test 10 · En jQuery, sobre los métodos de inserción en el DOM `before()`, `append()` y `prepend()` se puede decir:
a) `before()` inserta contenido justo antes de los elementos seleccionados (como hermano previo)
b) `append()` inserta contenido al final dentro de los elementos seleccionados (como último hijo)
c) `prepend()` inserta contenido al principio dentro de los elementos seleccionados (como primer hijo)
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Es importante distinguir inserción exterior (`before()` / `after()` colocan contenido fuera del elemento seleccionado) de inserción interior (`prepend()` / `append()` colocan contenido dentro, al principio o al final).
:::

::: test 11 · En jQuery, la diferencia entre `remove()` y `empty()` es que:
a) `remove()` elimina los elementos seleccionados junto con sus hijos del DOM, mientras que `empty()` vacía solo su contenido interior conservando el elemento padre
b) `empty()` borra el documento entero y `remove()` únicamente oculta los párrafos con CSS
c) Ambos métodos hacen exactamente lo mismo y son simples alias
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: a) `remove()` elimina los elementos seleccionados junto con sus hijos del DOM, mientras que `empty()` vacía solo su contenido interior conservando el elemento padre.**
Si ejecutas `$("#lista").empty()`, `<ul id="lista"></ul>` permanece en el documento sin `<li>` dentro; con `$("#lista").remove()`, desaparece el `<ul>` completo.
:::

::: test 12 · En jQuery, ¿qué selecciona la expresión `$("p:first")`?
a) Todos los párrafos `<p>` cuya clase CSS sea `first`
b) El primer párrafo `<p>` encontrado en la selección
c) Todos los párrafos excepto el primero
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: b) El primer párrafo `<p>` encontrado en la selección.**
Al igual que `:last` selecciona el último elemento coincidente (como `$("h2:last")`), el pseudo-selector de filtro `:first` en jQuery devuelve únicamente la primera coincidencia del selector.
:::

::: test 13 · Sobre `$(document).ready(funcion)` en jQuery se puede decir:
a) Ejecuta el código pasado como argumento cuando el árbol DOM está cargado y listo para manipularse
b) Permite evitar manipular nodos HTML antes de que el navegador los haya construido
c) Puede abreviarse como `$(funcion)`
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
`$(document).ready(...)` (y su forma corta `$(...)`) espera a que el DOM esté listo sin necesidad de esperar a que terminen de descargarse todas las imágenes externas, facilitando el registro seguro de manejadores y selectores.
:::

::: test 14 · Sobre el ciclo de vida de una petición con `XMLHttpRequest` en JavaScript se puede decir:
a) El método `open()` configura el tipo de petición (por ejemplo `GET` o `POST`), la URL y si es asíncrona
b) El método `send()` envía la petición preparada al servidor
c) La propiedad `readyState` indica el estado de avance de la petición hasta completarse (`4`)
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
El patrón clásico de `XMLHttpRequest` instancia el objeto, asocia un callback a `onreadystatechange` comprobando `readyState === 4` y `status === 200`, llama a `open(...)` y finalmente lanza la solicitud con `send(...)`.
:::

::: test 15 · Sobre el API HTML5 Drag and Drop se puede decir:
a) Facilita arrastrar y soltar elementos dentro de la página Web o desde el entorno del usuario
b) Utiliza eventos específicos como `dragstart`, `dragover` y `drop`
c) Forma parte de las APIs de HTML5 estandarizadas por el W3C
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
En el temario se diferencia claramente esta API (arrastrar y soltar en la Web) de WebGL (gráficos 3D) o Web Workers (hilos en segundo plano). Requiere marcar elementos con `draggable="true"` y cancelar el comportamiento por defecto en `dragover` para aceptar el `drop`.
:::

::: test 16 · Sobre el API Geolocation de HTML5 se puede decir:
a) Permite obtener la posición actual puntual mediante `navigator.geolocation.getCurrentPosition()`
b) Permite seguir cambios continuos de posición mediante `navigator.geolocation.watchPosition()`
c) Requiere el permiso explícito del usuario en el navegador por motivos de privacidad
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
`navigator.geolocation` pertenece al estándar HTML5 del W3C, expone `getCurrentPosition()` y `watchPosition()` con callbacks de éxito y error, y el navegador solicita autorización antes de entregar coordenadas al script.
:::

::: test 17 · Sobre la comparación entre el API Canvas de HTML5 y SVG se puede decir:
a) Canvas dibuja gráficos mediante píxeles (ráster) usando JavaScript y coordenadas `float`
b) SVG describe gráficos vectoriales mediante elementos XML integrados en el árbol DOM
c) Ambos permiten representar gráficos 2D en el navegador dentro de estándares W3C
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Mientras SVG crea nodos DOM escalables e inspeccionables por CSS/eventos individuales, Canvas ofrece un lienzo inmediato en el que un script JS pinta primitivas 2D (o un contexto 3D si se usa WebGL).
:::

::: test 18 · Sobre WebAssembly (Wasm) se puede decir:
a) Es un formato de código binario ejecutable en navegadores modernos a velocidad cercana a la nativa
b) Es un estándar del W3C complementario a JavaScript en la plataforma Web
c) Permite compilar código escrito en lenguajes como C, C++ o Rust para ejecutarlo en el cliente
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
WebAssembly no es un dialecto de JS ni genera código JavaScript; es un bytecode portable estandarizado por el W3C que convive con JS en el navegador para tareas intensivas de cálculo o motores gráficos.
:::

::: test 19 · Sobre el uso de funciones tradicionales (`function`) frente a funciones flecha (`=>`) en JavaScript se puede decir:
a) Las funciones declaradas con `function nombre() {}` sufren elevación (*hoisting*) y pueden invocarse antes de su línea de definición
b) Las expresiones asignadas a variables con función flecha (`const f = () => {}`) deben declararse antes de ser invocadas
c) Las funciones flecha pueden tener tanto una sola expresión como un cuerpo multilínea entre llaves `{ ... }`
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Esto explica directamente la pregunta del control sobre funciones flecha: al definirse como expresiones asignadas (habitualmente a `const`/`let`), no están disponibles antes de ejecutarse su declaración, pero sí admiten varias líneas y ser anónimas.
:::

::: test 20 · Sobre el API HTML5 Web Audio se puede decir:
a) Permite procesar y sintetizar audio directamente en el navegador
b) Es la API específica de HTML5 para trabajar con hojas de cálculo en el servidor
c) Sirve exclusivamente para acceder a archivos locales con `XMLHttpRequest`
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: a) Permite procesar y sintetizar audio directamente en el navegador.**
En el cuestionario oficial, el distractor «permite procesamiento de audio» aparecía en la pregunta de **WebRTC** para hacerlo falso, precisamente porque el procesamiento de audio en HTML5 corresponde a **Web Audio API**, no a WebRTC.
:::
