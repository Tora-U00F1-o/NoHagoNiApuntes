---
asignatura: Software y Estándares para la Web
titulo: Lenguajes de Script
resumen: Evolución de JavaScript y ECMAScript, paradigmas, implementaciones, extensiones, TypeScript y fundamentos de WebAssembly con ejemplos WAT y JavaScript.
fuente: 2-Lenguajes-de-Script.pdf
---

# Lenguajes de Script

## Contenido

- [Objetivos y aplicaciones](#objetivos-y-aplicaciones)
- [Ejecución y separación de responsabilidades](#ejecucion-y-separacion-de-responsabilidades)
- [Evolución y estandarización](#evolucion-y-estandarizacion)
- [Ediciones de ECMAScript](#ediciones-de-ecmascript)
- [Paradigmas del lenguaje](#paradigmas-del-lenguaje)
- [Implementaciones, motores y dialectos](#implementaciones-motores-y-dialectos)
- [Extensiones y preprocesadores](#extensiones-y-preprocesadores)
- [WebAssembly y su arquitectura](#webassembly-y-su-arquitectura)
- [Máquina de pila, tipos y memoria](#maquina-de-pila-tipos-y-memoria)
- [Ejemplo completo de suma](#ejemplo-completo-de-suma)
- [Ejemplo de factorial y límites](#ejemplo-de-factorial-y-limites)
- [Repaso y ejercicio del PDF](#repaso-y-ejercicio-del-pdf)
- [Referencias y cobertura](#referencias-y-cobertura)

## Objetivos y aplicaciones

Los lenguajes de script permiten que la página responda a las acciones del usuario: validar formularios, gestionar menús, realizar cálculos, generar gráficos, manipular HTML, mostrar fecha y hora, crear juegos, situar mapas o consumir servicios web. Las páginas 5–11 ilustran esa variedad con menús, informes, un puzle, una calculadora HP-35, un emulador, un editor y datos meteorológicos.

El hilo del tema va desde la necesidad de interactividad hasta la estandarización de **ECMAScript**, sus implementaciones y paradigmas. Termina con **WebAssembly**, que complementa a JavaScript para determinados cálculos. Interesa distinguir el lenguaje que especifica una operación, el motor que la ejecuta y las API que conectan el programa con la página.

Fuente: [PDF original, 100 páginas](2-Lenguajes-de-Script.pdf). Las cifras, versiones y capturas se atribuyen a las diapositivas; no se han consultado fuentes externas para actualizar el temario.

## Ejecución y separación de responsabilidades

El navegador recibe HTML y scripts y ejecuta estos últimos en el cliente. La página 12 describe el caso de scripts clásicos incrustados que se encuentran al analizar el documento. Una función definida en un script puede ejecutarse después, cuando sea llamada o cuando ocurra un evento: **definir una función y llamarla son acciones distintas**.

El criterio de organización docente es separar:

| Archivo | Responsabilidad |
|---|---|
| `.html` | Contenido y estructura |
| `.css` | Presentación |
| `.js` | Computación y comportamiento |

Los ejemplos `73-Asignatura.html` y `74-InfoNavegador.html`, incluidos en el [inventario de ejercicios de JavaScript](../04-tecnologias-y-recursos-javascript/ejemplos.md), muestran programas repartidos en archivos. El contexto compartido que menciona la diapositiva corresponde al modelo clásico presentado; no implica que cualquier archivo o módulo tenga idéntico ámbito de variables. [Página 12](2-Lenguajes-de-Script.pdf#page=12).

## Evolución y estandarización

### JavaScript, JScript y VBScript

El material sitúa el nacimiento de **JavaScript en 1995**, desarrollado por Brendan Eich en Netscape. Sus nombres previos fueron **Mocha** y **LiveScript**. La coincidencia del cambio de nombre con la incorporación de Java al navegador provocó confusión, pero el parecido de nombre no convierte a JavaScript en una prolongación de Java.

En 1996, Internet Explorer 3 incorporó **VBScript** y **JScript**. VBScript adaptaba la sintaxis de Visual Basic y también se utilizó en ASP. JScript partía del lenguaje de Netscape con variaciones propias. La página 15 recoge versiones históricas de JScript y JScript.NET, este último asociado a ASP.NET y .NET Framework. Son contexto de la evolución, no propuestas de tecnologías para instalar.

### Por qué aparece ECMAScript

**ECMAScript** es el nombre del lenguaje definido por **ECMA-262**, adoptado como **ISO/IEC 16262** según el PDF. La elaboración comenzó en noviembre de 1996, entre otros motivos por diferencias entre JavaScript y JScript en el tratamiento de fechas. La primera edición se aprobó en junio de 1997.

La distinción central es:

- **Especificación:** define el comportamiento común del lenguaje.
- **Implementación:** lo realiza en un motor concreto.
- **Extensión:** añade características que pueden no existir en otras implementaciones.

Por eso el material aconseja utilizar las características comunes y comprobar el comportamiento en varios navegadores. Que dos productos declaren compatibilidad con ECMAScript no implica que todas sus extensiones particulares sean portables. [Páginas 14–20](2-Lenguajes-de-Script.pdf#page=14).

## Ediciones de ECMAScript

Las páginas 21–28 organizan la evolución por ediciones. Esta tabla conserva sus principales hitos y distingue las observaciones que requieren cautela.

| Edición y fecha del PDF | Contenido destacado |
|---|---|
| 1, junio de 1997 | Primera edición |
| 2, junio de 1998 | Ajustes para ISO/IEC 16262 |
| 3, diciembre de 1999 | Expresiones regulares, cadenas, control de flujo y excepciones |
| 4 | Propuesta desechada por desacuerdos de diseño |
| 5, diciembre de 2009 | Aclaraciones, getters/setters, soporte de JSON y propiedades de objetos |
| 5.1, junio de 2011 | Revisión que la tabla relaciona con modo estricto; véase la discrepancia indicada abajo |
| 6, junio de 2015, ES2015 | Clases, módulos, iteradores, generadores, funciones flecha, datos binarios y colecciones |
| 7, junio de 2016 | Exponenciación `**` y `Array.prototype.includes` |
| 8, junio de 2017 | El PDF enumera concurrencia, datos binarios y propuestas de metaprogramación |
| 9, junio de 2018 | Rest/spread, iteración asíncrona, expresiones regulares y `finally` de promesas |
| 10, junio de 2019 | `flat`, `flatMap`, `trimStart`, `trimEnd`, `Object.fromEntries` y `catch` sin parámetro |
| 11, junio de 2020 | El PDF agrupa módulos, enteros de precisión arbitraria, `matchAll` y `globalThis` |
| 12, junio de 2021 | `replaceAll`, `Promise.any`, separadores numéricos y asignación lógica; también agrupa miembros privados |
| 13, junio de 2022 | `await` de nivel superior, miembros de clase, bloques estáticos, `Error.cause`, `.at`, `Object.hasOwn` e índices de RegExp |
| 14, junio de 2023 | `toSorted`, `toReversed`, `with`, `findLast`, `findLastIndex` y `toSpliced`; símbolos en referencias o colecciones débiles |
| 15, junio de 2024 | Referencia y portada sobre novedades, sin desarrollo técnico en esa página |
| 16, junio de 2025 | Mención de Temporal con afirmaciones de soporte del momento |
| 17, junio de 2026 | Lista de propuestas y novedades que recoge la página 28 |

### Novedades concretas que ilustra el PDF

La diferencia entre `sort()` y `toSorted()` se explica mediante la identidad del resultado: el primero ordena el array original; el segundo produce un array ordenado distinto. No deben confundirse «el contenido está ordenado» y «se conserva el mismo objeto».

La página 23 muestra `1_000_000_000_000` como escritura legible del número `10 ** 12`; los guiones bajos no forman parte del valor numérico. `Promise.any()` se describe como una promesa que satisface la primera promesa cumplida, con error cuando ninguna se cumple. Las asignaciones `&&=`, `||=` y `??=` aparecen como nuevas formas de asignación lógica.

La página 28 menciona `Math.sumPrecise()`, `Error.isError()`, `Array.fromAsync()`, `getOrInsert()`, `rawJSON()` y conversiones base64/hexadecimales de `Uint8Array`. El PDF no desarrolla sus contratos ni ofrece ejemplos de uso; por eso aquí se registran sus nombres sin inventar sus parámetros o garantías.

::: aviso La cronología del original no es una tabla normativa verificada
Las diapositivas mezclan características, propuestas y fechas de incorporación. Hay contradicciones internas: Temporal aparece asociado a ES2025 en la página 27 y a un traslado a ES2027 en la 28; el modo estricto se atribuye a 5.1 en este PDF, mientras el tema de JavaScript lo relaciona con ES5. La lista de módulos en 2020 tampoco significa que no existieran en ES2015, donde el mismo documento ya los cita. Se conservan estas diferencias y no se usan como reglas inequívocas de examen.
:::

[Ediciones y ejemplos en las páginas 21–28](2-Lenguajes-de-Script.pdf#page=21).

## Paradigmas del lenguaje

### Imperativo, estructurado y dinámico

El lenguaje permite expresar secuencias de instrucciones, condiciones y repeticiones, con una sintaxis que el tema compara con C. El tipo de una variable se determina por el valor que tiene en ejecución, sin exigir una declaración estática de tipo como en otros lenguajes.

El ámbito debe estudiarse distinguiendo declaraciones: **`var` tiene ámbito de función; `let` y `const` introducen ámbito de bloque** en el material de ES6. La frase general de las páginas 34–35 sobre ausencia de ámbito entre llaves corresponde a `var`, no a todos los mecanismos del lenguaje.

Los ejemplos procedimentales del cronómetro de las páginas 36–39 utilizan variables de hora, minuto, segundo y décima, y funciones para arrancar, parar, reiniciar y mostrar. La marca visual «Prohibido» expresa la preferencia del curso por estructurar las prácticas mediante objetos; no elimina del lenguaje la posibilidad de escribir funciones.

### Funciones como valores y cierres

Una función puede pasarse como argumento, devolverse como resultado y manipularse como un objeto. Son **funciones de primera clase**. El PDF también trata funciones anidadas y cierres, y muestra un cronómetro con callbacks de jQuery.

**Explicación didáctica:** un cierre permite que una función conserve acceso al entorno donde se creó. La expresión «operador cierre `()`» de la página 41 no debe confundirse con una definición completa: los paréntesis también se utilizan para llamadas y agrupación. La página 44 fija el criterio docente de encapsular el código funcional en métodos de clases u objetos. [Páginas 40–44](2-Lenguajes-de-Script.pdf#page=40).

### Objetos, prototipos y clases

Los objetos agrupan propiedades y métodos. El PDF introduce la herencia por prototipos, funciones constructoras, acceso mediante punto o corchetes y clases. Las clases del cronómetro agrupan el estado (`decimas`, `segundos`, `minutos`, `horas`, `stop`) y las operaciones (`reset`, `parar`, `mostrar`, `arrancar`, `reloj`).

El ejemplo programa una llamada posterior con `this.reloj.bind(this)`. **`bind` conserva el objeto que debe actuar como `this`** cuando el temporizador invoque la función. El cronómetro permite relacionar estado, método, callback y actualización de la página. El desarrollo de esos mecanismos está en [El lenguaje JavaScript](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-el-lenguaje-javascript#this-bind-call-y-apply).

**Límite del ejemplo:** el temporizador se vuelve a programar al final de `reloj()` incluso cuando `stop` impide incrementar el tiempo; `reset()` cancela el identificador guardado. No debe inferirse que «parar el contador» y «eliminar todos los temporizadores» sean lo mismo. [Páginas 45–50](2-Lenguajes-de-Script.pdf#page=45).

## Implementaciones, motores y dialectos

Las tablas de las páginas 31, 52 y 53 relacionan navegadores, motores de script y motores de representación. Conviene distinguir las funciones:

| Componente | Responsabilidad |
|---|---|
| Motor del lenguaje | Ejecutar el código ECMAScript/JavaScript |
| Motor de maquetado o representación | Combinar contenido y estilos para mostrar la página |
| Navegador | Integrar estos componentes con la interfaz y otros servicios |

El tema cita V8, Gecko, Trident, Blink y WebKit, y explica que varios navegadores pueden compartir motor. Su listado mezcla productos actuales e históricos de las capturas. No se interpreta cada nombre como si perteneciera a la misma categoría ni se presenta la tabla como inventario actualizado.

Los anexos de las páginas 93–94 muestran cuotas de uso mundial y de España procedentes de Statcounter. Sirven para apreciar que la audiencia utiliza distintos navegadores; no garantizan una compatibilidad determinada ni se extrapolan sus porcentajes a otra fecha. [Páginas 30–31 y 52–53](2-Lenguajes-de-Script.pdf#page=30).

## Extensiones y preprocesadores

### Extensiones históricas

La página 55 marca como **obsoletas** dos variantes: **E4X**, ECMAScript for XML, asociada a ECMA-357 y soporte nativo de XML, y **ES-CP**, Compact Profile, asociada a ECMA-327 para dispositivos con recursos limitados. Se estudian para reconocer su finalidad histórica; no se incorporan a los ejemplos nuevos.

### Lenguajes que generan ECMAScript

Los **preprocesadores** del tema son lenguajes que, una vez traducidos o compilados, generan código ECMAScript. Enumera TypeScript, CoffeeScript, Dart, Elm, Opa, Amber Smalltalk, Nim y Axe.

El desarrollo se centra en **TypeScript**: mantenido por Microsoft y creado por Anders Hejlsberg, formaliza estáticamente tipos que JavaScript trata dinámicamente. Poder expresar tipos de variables y funciones en diseño ayuda a detectar errores antes de ejecutar. El PDF lo sitúa tanto en aplicaciones del cliente como en el servidor con Node.js.

**Explicación didáctica:** el código que escribe el programador puede estar en un lenguaje y el resultado que recibe el navegador en otro. Esto distingue un preprocesador de una extensión exclusiva de un navegador. [Páginas 55–58](2-Lenguajes-de-Script.pdf#page=55).

## WebAssembly y su arquitectura

### Finalidad y componentes

**WebAssembly**, abreviado **Wasm**, se presenta como un formato binario portable y eficiente, basado en una máquina de pila. Se diseña para compilar código de lenguajes como C, C++, Rust o Go y ejecutar determinadas tareas con buen rendimiento en navegadores y otros entornos. **Complementa a JavaScript**: no lo sustituye como mecanismo general de interacción con la página.

Las motivaciones de las páginas 64–65 son las tareas intensivas, el aprovechamiento de CPU, la portabilidad de aplicaciones complejas y su ejecución en un entorno controlado. «Cercano al nativo» describe el objetivo del material, no una medición de cualquier programa.

![La plataforma web se conecta con JavaScript y este se comunica en ambos sentidos con WebAssembly.](figuras/pagina-063-javascript-y-webassembly.png)

**Figura original, [página 63](2-Lenguajes-de-Script.pdf#page=63).** La comunicación JS–Wasm no elimina el papel de JavaScript como enlace con HTML, CSS, DOM y otras API web. La figura ayuda a interpretar los ejemplos posteriores: el cálculo está exportado por el módulo y la interfaz la construye JavaScript.

| Componente del estándar descrito | Función |
|---|---|
| Core Specification | Formato `.wasm`, tipos, instrucciones, validación y ejecución |
| JavaScript API | Cargar, compilar e instanciar módulos desde JavaScript |
| Web API | Integración del navegador, incluida carga y compilación en streaming |
| WASI | Acceso controlado a recursos del sistema fuera del navegador |

El PDF menciona el grupo de trabajo del W3C y la evolución 1.0, 2.0 y 3.0; la recomendación de 1.0 se fecha en 2019. Son datos del material, no una comprobación externa de la edición vigente. [Páginas 60–68](2-Lenguajes-de-Script.pdf#page=60).

### Integración y limitaciones

La página 89 señala el coste del código de enlace con JavaScript y la dificultad de integrar directamente las API web. Menciona el Modelo de Componentes como vía de evolución, sin desarrollar una implementación. No se amplía esa propuesta con funcionalidades no explicadas en el PDF.

## Máquina de pila, tipos y memoria

### Operaciones sobre la pila

Una máquina de pila toma operandos de la cima y vuelve a colocar el resultado. Una función carga parámetros o variables locales, ejecuta instrucciones y deja su resultado disponible.

```wasm title="Traza WAT de enteros, con resultado aritmético aclarado" origen="página 70"
i32.const 10   ;; [10]
i32.const 20   ;; [10, 20]
i32.add        ;; [30]
i32.const 3    ;; [30, 3]
i32.mul        ;; [90]
i32.const 2    ;; [90, 2]
i32.div_s      ;; [45]
```

![Secuencia original que suma 10 y 20, multiplica por 3 y divide entre 2; su último comentario contiene la errata 46.](figuras/pagina-070-pila-enteros.png)

**Figura original, [página 70](2-Lenguajes-de-Script.pdf#page=70).** Se conserva la evidencia de la errata: `90 / 2` da **45**, no 46. La página 71 repite el ejemplo con `f64` y escribe 46.0 en vez de 45.0. El error está en el comentario del resultado, no en la secuencia de operaciones.

### Tipos numéricos y cadenas

| Tipo del PDF | Significado |
|---|---|
| `i32` | Entero de 32 bits |
| `i64` | Entero de 64 bits |
| `f32` | Real de 32 bits |
| `f64` | Real de 64 bits |

En el modelo básico expuesto **no hay un tipo `string` propio equivalente al de JavaScript**. Una cadena se representa como bytes en memoria lineal y se comunica, por ejemplo, mediante un puntero y una longitud.

![La cadena Hola se representa con bytes UTF-8 y direcciones de memoria, y una función recibe puntero y longitud.](figuras/pagina-073-cadenas-memoria.png)

**Figura original, [página 73](2-Lenguajes-de-Script.pdf#page=73).** `Hola` se codifica como `[72, 111, 108, 97]`. El ejemplo sitúa los bytes desde la dirección 100 y expresa la pareja `(100, 4)`. Esta es una ilustración de representación, no un módulo completo listo para ejecutar: omite la declaración y preparación de memoria.

## Ejemplo completo de suma

### Del texto WAT al binario

**WAT**, *WebAssembly Text format*, es la representación textual; **`.wasm`** es el binario. El archivo [500-suma.wat](ejemplos/500-suma.wat) contiene:

```wasm title="500-suma.wat" origen="archivo original adjunto"
(module
  (func $suma (param $a i32) (param $b i32) (result i32)
    local.get $a
    local.get $b
    i32.add)
  (export "suma" (func $suma))
)
```

`module` delimita el módulo. La función recibe dos enteros, los carga sobre la pila y aplica `i32.add`. La exportación da a JavaScript el nombre externo `suma`. El identificador interno `$suma` y el nombre exportado cumplen papeles distintos.

El PDF utiliza **WABT** y su herramienta **`wat2wasm`** para traducir texto a binario. Se conserva el [binario suministrado](ejemplos/500-suma.wasm). El ejecutable de la herramienta no se incorpora al sitio; la referencia original es [WABT](https://github.com/WebAssembly/wabt). [Páginas 75–77](2-Lenguajes-de-Script.pdf#page=75).

### Carga y función JavaScript

El archivo [500-suma.js](ejemplos/500-suma.js) mantiene `wasmExports`, inicialmente `null`. `initWasm()` descarga el binario, comprueba `resp.ok`, obtiene un `ArrayBuffer` y llama a `WebAssembly.instantiate`. Después verifica la instancia y sus exportaciones y las conserva para las llamadas posteriores.

```javascript title="Función exportada por 500-suma.js" origen="archivo original; fragmento"
export async function suma(a, b) {
    const ex = await initWasm();
    const fn = ex.suma ?? ex._suma;
    if (typeof fn !== 'function') {
        console.error('Exports disponibles:', Object.keys(ex));
        throw new Error('El WASM no exporta "suma" ni "_suma".');
    }
    return fn(a | 0, b | 0);
}
```

El operador `| 0` convierte los argumentos a enteros de 32 bits, según explica la página 81. No es una validación de que el valor original ya fuera un entero ni garantiza ausencia de pérdida de información. **La conversión y la comprobación de la entrada son conceptos diferentes.**

**Límite de «cargar una sola vez»:** el original reutiliza exportaciones cuando la primera carga ha terminado. Como guarda las exportaciones y no la promesa de inicialización pendiente, no demuestra que dos llamadas simultáneas durante la primera carga eviten descargar dos veces. Se conserva su comportamiento sin modificarlo.

### Interfaz HTML y lectura del código fuente

[500-suma.html](ejemplos/500-suma.html) emplea `script type="module"` para importar `suma`, llama a `await suma(5, 7)` y añade el resultado al DOM. Otra parte solicita el `.wat` con `fetch`, obtiene su texto y lo coloca en un elemento `pre`.

::: proceso
Fuente WAT → Traducción a WASM → Descarga con fetch → Instancia y exports → Llamada desde JavaScript → Resultado en HTML
:::

La suma del ejemplo es **12**. Leer el `.wat` como texto sirve para mostrarlo; **no equivale a compilar o ejecutar ese texto**. La ejecución utiliza el `.wasm`.

![Página original que muestra la suma calculada con WebAssembly y el texto del archivo WAT.](figuras/pagina-087-resultado-suma.png)

**Figura original, [página 87](2-Lenguajes-de-Script.pdf#page=87).** Se ven dos resultados de operaciones distintas: el cálculo exportado y la presentación del código fuente. Los archivos que carga el ejemplo deben servirse con sus rutas relativas; abrir el HTML como archivo local no equivale al entorno de servidor de la demostración. [Páginas 78–87](2-Lenguajes-de-Script.pdf#page=78).

## Ejemplo de factorial y límites

El segundo conjunto conserva [501-factorial.wat](ejemplos/501-factorial.wat), [501-factorial.wasm](ejemplos/501-factorial.wasm) y [501-factorial.html](ejemplos/501-factorial.html). Su función define el caso base `n == 0`, que devuelve 1, y en otro caso multiplica `n` por el resultado de llamar a factorial con `n - 1`.

```wasm title="Núcleo WAT recursivo del factorial" origen="501-factorial.wat; fragmento"
(if (result i32)
  (i32.eq (local.get $n) (i32.const 0))
  (then (i32.const 1))
  (else
    (i32.mul
      (local.get $n)
      (call $factorial
        (i32.sub (local.get $n) (i32.const 1))))))
```

El HTML carga e instancia el módulo y solicita factoriales de 5, 7, 9, 10 y 27. Los primeros permiten seguir la recursividad: `5! = 120`, `7! = 5040`, `9! = 362880` y `10! = 3628800`.

**Límite importante:** el resultado es `i32`, no un entero de precisión arbitraria. El factorial matemático de 27 no cabe en ese tipo, de modo que no debe interpretarse su salida como el valor matemático exacto. Tampoco se validan negativos antes de entrar en la recursión. El caso base no transforma este ejemplo en un factorial válido para cualquier entrada. La página 88 muestra su ejecución docente; estos límites se deducen del código adjunto.

## Repaso y ejercicio del PDF

::: pregunta ¿ECMAScript, JavaScript y el motor de un navegador son el mismo concepto?
No. ECMAScript es la especificación común del lenguaje; JavaScript es el lenguaje tratado en el curso y sus implementaciones; el motor ejecuta el código. Las extensiones de una implementación pueden dificultar la compatibilidad.
:::

::: pregunta ¿Por qué una clase con un temporizador necesita cuidar el valor de this?
Porque el temporizador recibe una función que ejecutará después. El método tiene que conservar el objeto cuyo estado modifica; el ejemplo usa `bind(this)` para establecerlo.
:::

::: pregunta ¿Qué diferencia hay entre el tipo i32 y un número sin límite de tamaño?
`i32` tiene un ancho de 32 bits. Que una operación esté bien definida no significa que represente cualquier resultado matemático posible: el factorial de la demostración ilustra ese límite.
:::

**Ejercicio optativo de la página 99:** estudiar las diferencias entre dialectos de ECMAScript, ilustrarlas mediante código y contrastarlas en varios navegadores. Para resolverlo a partir de este tema hay que distinguir características estándar y extensiones, indicar las versiones utilizadas y registrar lo observado. No se inventan resultados de navegadores que no se han probado.

## Referencias y cobertura

La idea principal es la **interoperabilidad**: el estándar reduce diferencias, las implementaciones lo realizan y los ejemplos conectan el lenguaje con el navegador. Los paradigmas permiten organizar la lógica; TypeScript representa la generación de JavaScript desde otro lenguaje; WebAssembly representa la cooperación con módulos binarios.

Referencias incluidas por el original:

- [ECMA-262](https://www.ecma-international.org/publications-and-standards/standards/ecma-262/), [JavaScript en MDN](https://developer.mozilla.org/es/docs/Web/JavaScript) y [TypeScript](https://www.typescriptlang.org/).
- [WebAssembly](https://webassembly.org/), [especificaciones](https://webassembly.org/specs/), [Wasm Core 2 en W3C](https://www.w3.org/TR/wasm-core-2/) y [WABT](https://github.com/WebAssembly/wabt).
- [Statcounter](https://gs.statcounter.com/) como procedencia de las capturas de los anexos.

**Cobertura:** se revisan las 100 páginas, los ejemplos y capturas de paradigmas, las tablas de motores, los anexos y las referencias. Se incluyen cuatro figuras originales y siete archivos de ejercicios, conservados sin modificar: HTML, JavaScript, WAT y WASM. Se excluyen únicamente los metadatos de descompresión y el ejecutable `wat2wasm.exe`. Se identifican las contradicciones cronológicas, las erratas aritméticas y los límites de las demostraciones. No se amplían los enlaces de referencias con teoría externa ni se ejecutan peticiones a servicios del material.
