---
asignatura: Software y Estándares para la Web
titulo: Lenguajes de Script — claves de examen
resumen: Distinciones, reglas de ámbito y pila, lectura de WAT y JS, errores frecuentes y límites de Lenguajes de Script.
fuente: 2-Lenguajes-de-Script.pdf
---

# Lenguajes de Script: claves de examen

Guía orientada al repaso activo de definiciones, distinciones conceptuales, trazas de código y reservas del tema. Amplía cada bloque en los [apuntes completos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script).

## Separación de responsabilidades y orígenes de ECMAScript

[Objetivos y aplicaciones](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#objetivos-y-aplicaciones) · [Ejecución y separación de responsabilidades](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#ejecucion-y-separacion-de-responsabilidades) · [Evolución y estandarización](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#evolucion-y-estandarizacion)

- **Qué saber:** La organización recomendada separa `.html` (contenido/estructura), `.css` (presentación) y `.js` (computación/comportamiento). JavaScript surge en **1995** (Brendan Eich, Netscape; nombres previos **Mocha** y **LiveScript**); en **1996** Internet Explorer 3 incorpora **VBScript** y **JScript**. **ECMAScript** es el estándar **ECMA-262** (adoptado como **ISO/IEC 16262**), iniciado en noviembre de 1996 y aprobado en junio de 1997 para asegurar interoperabilidad.
- **Qué distinguir:**
  - **Especificación vs. implementación vs. extensión:** la especificación fija la norma común; la implementación la materializa en un motor concreto; la extensión añade funciones propias que pueden no ser portables a otros navegadores.
  - **Definir vs. llamar una función:** declarar una función al analizar un script no la ejecuta; se ejecuta al invocarse o al dispararse un evento.
  - **JavaScript vs. Java:** el cambio de nombre coincidió con la llegada de Java al navegador, pero no convierte a JavaScript en una extensión de Java.
- **Error frecuente y motivo:** Suponer que declarar compatibilidad con ECMAScript garantiza que todas las características de un navegador funcionen en los demás. Falla porque existen extensiones propietarias no estandarizadas.

## Ediciones de ECMAScript y novedades del PDF

[Ediciones de ECMAScript](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#ediciones-de-ecmascript) · [Novedades concretas que ilustra el PDF](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#novedades-concretas-que-ilustra-el-pdf)

- **Qué saber:** ES4 fue desechada por desacuerdos de diseño; ES6/ES2015 introduce clases, módulos, flechas, iteradores, generadores, datos binarios y colecciones; ES2016 añade `**` y `includes`; ES2021 incluye `replaceAll`, `Promise.any`, separadores numéricos (`1_000_000_000_000`) y asignación lógica (`&&=`, `||=`, `??=`).
- **Qué distinguir:** `array.sort()` ordena mutando el array original (misma identidad de objeto), mientras que `array.toSorted()` (ES2023) devuelve un **nuevo** array ordenado sin mutar el original. Los guiones bajos en `1_000_000_000_000` mejoran la legibilidad y no forman parte del valor (`10 ** 12`). `Promise.any()` resuelve con la primera promesa cumplida y falla solo si ninguna se cumple.
- **Qué no está demostrado / erratas y límites:**
  - La cronología del PDF no es normativa inequívoca: asocia `Temporal` a ES2025 (pág. 27) y su traslado a ES2027 (pág. 28); atribuye el modo estricto a ES5.1 frente a ES5 en el tema de JavaScript; y vuelve a listar módulos en ES2020 tras mencionarlos en ES2015.
  - Métodos como `Math.sumPrecise()`, `Error.isError()`, `Array.fromAsync()`, `getOrInsert()`, `rawJSON()` y conversiones base64/hex de `Uint8Array` aparecen solo citados en la página 28 **sin desarrollo de parámetros, contratos ni garantías**.

## Paradigmas, ámbito, cierres y cronómetro

[Paradigmas del lenguaje](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#paradigmas-del-lenguaje) · [Objetos, prototipos y clases](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#objetos-prototipos-y-clases)

- **Qué saber:** Lenguaje imperativo, estructurado y de tipado dinámico (el tipo depende del valor en ejecución). Las funciones son de **primera clase** (pueden pasarse como argumento, devolverse y tratarse como objetos) y forman **cierres** al conservar acceso a su entorno léxico de creación.
- **Qué regla aplicar:**
  - **`var` vs. `let`/`const`:** `var` tiene **ámbito de función** (ignora bloques `{}` como `if` o `for`); `let` y `const` tienen **ámbito de bloque** desde ES6.
  - **Criterio docente de encapsulación:** la señal «Prohibido» sobre las funciones globales del cronómetro expresa la preferencia por encapsular en métodos de clase/objeto, no una prohibición sintáctica del lenguaje.
- **Cómo interpretar el ejemplo del cronómetro:** La clase agrupa estado (`decimas`, `segundos`, `minutos`, `horas`, `stop`) y métodos (`reset`, `parar`, `mostrar`, `arrancar`, `reloj`). Al pasar `this.reloj.bind(this)` al temporizador, `bind` fija qué objeto actuará como `this` en la ejecución diferida.
- **Error frecuente y motivo:** Confundir «parar el contador» con «cancelar todos los temporizadores»: en el ejemplo del PDF, `reloj()` vuelve a programar el temporizador al final aunque `stop` impida incrementar el tiempo, mientras que `reset()` es el método que cancela el identificador guardado. Tampoco debe llamarse «operador cierre» a `()` como definición completa, pues los paréntesis también invocan y agrupan.

## Motores, extensiones históricas y preprocesadores

[Implementaciones, motores y dialectos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#implementaciones-motores-y-dialectos) · [Extensiones y preprocesadores](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#extensiones-y-preprocesadores)

- **Qué distinguir:**
  - **Motor de script vs. motor de maquetado vs. navegador:** el motor del lenguaje ejecuta JS (p. ej. V8); el motor de maquetado/representación combina contenido y estilos (Gecko, Trident, Blink, WebKit); el navegador integra ambos con la interfaz. Varios navegadores pueden compartir motor.
  - **Preprocesador vs. extensión:** una extensión (como las obsoletas **E4X** / ECMA-357 para XML nativo o **ES-CP** / ECMA-327 para dispositivos limitados) exige soporte directo del motor del cliente; un **preprocesador** (TypeScript, CoffeeScript, Dart, Elm, Opa, Amber Smalltalk, Nim, Axe) se escribe en un lenguaje distinto y se compila a ECMAScript estándar antes de ejecutarse en navegador o Node.js.
- **Qué saber sobre TypeScript:** Creado por Anders Hejlsberg y mantenido por Microsoft, añade comprobación estática de tipos en tiempo de diseño para detectar errores antes de ejecutar.
- **Qué no está demostrado:** Las capturas de **Statcounter** (págs. 93–94) muestran cuotas de uso históricas (mundial y España), pero **no prueban compatibilidad técnica** ni permiten extrapolar porcentajes a otras fechas; del mismo modo, las tablas de navegadores mezclan productos actuales e históricos.

## WebAssembly: arquitectura, pila y memoria

[WebAssembly y su arquitectura](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#webassembly-y-su-arquitectura) · [Máquina de pila, tipos y memoria](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#maquina-de-pila-tipos-y-memoria)

- **Qué saber:** Wasm es un formato binario portable basado en **máquina de pila** que **complementa** a JavaScript en cálculo intensivo (desde C, C++, Rust o Go) sin reemplazar su acceso a HTML, CSS y DOM. Sus componentes son **Core Specification** (formato `.wasm`, tipos, instrucciones, validación y ejecución), **JavaScript API** (carga, compilación e instanciación), **Web API** (integración en navegador y compilación en streaming) y **WASI** (acceso controlado fuera del navegador). El PDF cita W3C 1.0 (2019), 2.0, 3.0 y el **Modelo de Componentes** como evolución ante el coste de enlace con JS, sin implementarlo.
- **Qué distinguir:** **WAT** es la representación textual legible por humanos; **`.wasm`** es el binario compilado (traducido en el PDF con `wat2wasm` de WABT).
- **Cómo interpretar la traza de pila y la memoria `(100, 4)`:**
  - Cada instrucción toma operandos de la cima de la pila y deja el resultado encima: `i32.const 10` → `[10]`; `i32.const 20` → `[10, 20]`; `i32.add` → `[30]`; `i32.const 3` → `[30, 3]`; `i32.mul` → `[90]`; `i32.const 2` → `[90, 2]`; `i32.div_s` → **`[45]`**.
  - Los tipos básicos son `i32`, `i64`, `f32` y `f64`. Al **no existir `string` nativo** en este nivel, `"Hola"` se almacena como bytes UTF-8 `[72, 111, 108, 97]` desde la dirección `100` y se pasa como `(100, 4)` (puntero y longitud), figura ilustrativa que omite la declaración de memoria.
- **Errata crítica del PDF:** En las páginas 70–71, el comentario final de la traza escribe `46` (y `46.0` en `f64`) cuando `90 / 2` es **45** (`45.0`). El error está en el comentario, no en las instrucciones.

## Lectura crítica de `500-suma` y `501-factorial`

[Ejemplo completo de suma](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#ejemplo-completo-de-suma) · [Ejemplo de factorial y límites](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#ejemplo-de-factorial-y-limites)

- **Cómo interpretar los ejemplos:**
  - En [500-suma.wat](ejemplos/500-suma.wat), `$suma` es el identificador interno de la función y `"suma"` el nombre exportado a JavaScript; `local.get $a`, `local.get $b`, `i32.add` dejan la suma en la pila.
  - En [500-suma.js](ejemplos/500-suma.js), `initWasm()` descarga `./500-suma.wasm` con `fetch`, comprueba `resp.ok`, extrae `ArrayBuffer` e instancia con `WebAssembly.instantiate`, aceptando tanto `Instance` directo como `{ instance }`. La función exportada `suma(a, b)` busca `ex.suma ?? ex._suma` y ejecuta `fn(a | 0, b | 0)`.
  - En [500-suma.html](ejemplos/500-suma.html), un módulo importa `suma` y muestra `suma(5, 7) = 12`; otro bloque usa `fetch('./500-suma.wat')` solo para imprimir el texto fuente en `<div id="contenido">`. Abrir el HTML como archivo local (`file://`) no reproduce el entorno HTTP necesario para `fetch`.
  - En [501-factorial.wat](ejemplos/501-factorial.wat) y [501-factorial.html](ejemplos/501-factorial.html), el caso base `n == 0` retorna `1` y el recursivo calcula `n * factorial(n - 1)` en `i32`, evaluando `5` (`120`), `7` (`5040`), `9` (`362880`), `10` (`3628800`) y `27`.
- **Qué distinguir y límites del código:**
  - **Conversión `| 0` vs. validación:** `a | 0` fuerza la conversión a entero de 32 bits (puede truncar decimales o alterar valores grandes), no comprueba que la entrada sea válida.
  - **Leer `.wat` vs. ejecutar `.wasm`:** el `fetch` sobre `.wat` muestra código fuente en el DOM; el navegador ejecuta exclusivamente el `.wasm`.
  - **Caché de `initWasm()` ante concurrencia:** como guarda `wasmExports` al final y no la promesa pendiente, dos llamadas simultáneas antes de finalizar la primera descarga pueden lanzar dos peticiones `fetch`.
  - **Límites de `501-factorial`:** `27!` excede el rango de `i32`, produciendo desbordamiento (el resultado no es el valor matemático exacto), y no existe comprobación previa para `n < 0`.

## Cómo afrontar afirmaciones combinadas y código

- Evalúa **cada afirmación (I, II, III, IV) de forma independiente** antes de mirar las alternativas: comprueba si mezcla versiones, ámbito (`var` vs. `let`), erratas del PDF o condiciones omitidas.
- Recuerda la lógica exacta de cuantificadores: **«todas son correctas»** exige cero excepciones; **«todas son falsas»** exige ninguna verdadera; **«alguna es incorrecta»** significa al menos una (no equivale ni a «todas» ni a «exactamente una»).
- En conjuntos exactos, verifica que la opción elegida liste todas y solo las afirmaciones verdaderas.
- En fragmentos **WAT y JS**, sigue este orden: contexto (texto `.wat` vs. binario `.wasm`), firma y tipos (`i32`, `f64`), estado paso a paso de la pila, conversiones implícitas o explícitas (`| 0`) y límites de representación (`27!`, negativos o ausencia de `string`).

## Autoevaluación

- [Test fácil: 50 preguntas](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-lenguajes-de-script--facil)
- [Test medio: 50 preguntas](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-lenguajes-de-script--medio)
- [Test difícil: 50 preguntas](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-lenguajes-de-script--dificil)
