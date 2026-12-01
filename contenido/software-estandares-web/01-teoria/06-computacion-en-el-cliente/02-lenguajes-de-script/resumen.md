---
asignatura: Software y Estándares para la Web
titulo: Lenguajes de Script — resumen
resumen: Síntesis de primera lectura sobre ECMAScript, paradigmas, motores, TypeScript y WebAssembly con los ejemplos WAT y JavaScript.
fuente: 2-Lenguajes-de-Script.pdf
---

# Lenguajes de Script: resumen

Los **lenguajes de script** aportan interactividad en el cliente: validación de formularios, cálculos, gráficos o consumo de servicios ([Objetivos y aplicaciones](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#objetivos-y-aplicaciones), [pág. 5](2-Lenguajes-de-Script.pdf#page=5)). En el modelo clásico, definir una función y llamarla ante un evento son momentos distintos, y el código separa `.html` (estructura), `.css` (presentación) y `.js` (comportamiento) ([Ejecución y separación de responsabilidades](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#ejecucion-y-separacion-de-responsabilidades), [pág. 12](2-Lenguajes-de-Script.pdf#page=12)).

## Estándar ECMAScript y motores

JavaScript nació en **1995** (Netscape; antes Mocha y LiveScript) y en 1996 IE 3 añadió **VBScript** y **JScript**. Las diferencias entre implementaciones motivaron **ECMAScript** (**ECMA-262** / **ISO/IEC 16262**, primera edición en junio de 1997) ([Evolución y estandarización](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#evolucion-y-estandarizacion), [págs. 14–20](2-Lenguajes-de-Script.pdf#page=14)).

| Concepto | Papel en la unidad |
|---|---|
| Especificación / Implementación / Extensión | Norma común / realización en un motor / añadido propio no siempre portable |
| Motor de script / maquetado / navegador | Ejecuta JS (V8) / combina contenido y estilos (Gecko, Trident, Blink, WebKit) / integra todo |

Las ediciones **ES1–ES17** muestran novedades como `toSorted()` (nuevo array, frente a `sort()` que muta), `1_000_000_000_000`, `Promise.any()` y asignaciones lógicas (`&&=`, `||=`, `??=`). La cronología del PDF contiene contradicciones internas: sitúa `Temporal` en ES2025 y su traslado a ES2027, atribuye el modo estricto a ES5.1 frente a ES5 en otro tema, y vuelve a listar módulos en 2020 tras citarlos en ES2015 ([Ediciones de ECMAScript](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#ediciones-de-ecmascript), [págs. 21–28](2-Lenguajes-de-Script.pdf#page=21)). Los anexos de **Statcounter** muestran cuotas de uso, sin probar compatibilidad ([Implementaciones, motores y dialectos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#implementaciones-motores-y-dialectos), [págs. 52–53](2-Lenguajes-de-Script.pdf#page=52)).

## Paradigmas y preprocesadores

JavaScript es imperativo, estructurado y de **tipado dinámico**. `var` tiene ámbito de función, mientras `let` y `const` tienen ámbito de bloque desde ES6 ([Imperativo, estructurado y dinámico](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#imperativo-estructurado-y-dinamico), [pág. 34](2-Lenguajes-de-Script.pdf#page=34)). Las funciones son de **primera clase** y forman **cierres** conservando su entorno de creación. En la clase del cronómetro, `this.reloj.bind(this)` preserva la instancia para el temporizador ([Objetos, prototipos y clases](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#objetos-prototipos-y-clases), [pág. 45](2-Lenguajes-de-Script.pdf#page=45)).

Frente a extensiones obsoletas como **E4X** y **ES-CP**, **TypeScript** (Anders Hejlsberg / Microsoft) añade tipado estático en diseño y se compila a ECMAScript estándar ([Extensiones y preprocesadores](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#extensiones-y-preprocesadores), [págs. 55–58](2-Lenguajes-de-Script.pdf#page=55)).

## WebAssembly: pila, memoria y ejemplos

**WebAssembly (Wasm)** es un formato binario portable de **máquina de pila** que **complementa** a JavaScript en cálculo intensivo sin sustituir su enlace con HTML, CSS y DOM ([WebAssembly y su arquitectura](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#webassembly-y-su-arquitectura), [pág. 63](2-Lenguajes-de-Script.pdf#page=63)).

![La plataforma web se conecta con JavaScript y este se comunica en ambos sentidos con WebAssembly.](figuras/pagina-063-javascript-y-webassembly.png)

*Comunicación bidireccional JS–Wasm dentro de la plataforma web ([pág. 63](2-Lenguajes-de-Script.pdf#page=63)).*

Sus tipos básicos son `i32`, `i64`, `f32` y `f64`. **No existe un tipo `string` nativo** en este nivel: `"Hola"` se codifica en bytes UTF-8 en memoria lineal como `(100, 4)`, puntero y longitud ([Máquina de pila, tipos y memoria](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#maquina-de-pila-tipos-y-memoria), [pág. 73](2-Lenguajes-de-Script.pdf#page=73)). En la traza `((10 + 20) * 3) / 2` de las páginas 70–71, el resultado es **45** (`45.0` en `f64`), corrigiendo la errata `46` (`46.0`) del comentario original.

- **Suma (`500-suma`):** [500-suma.wat](ejemplos/500-suma.wat) se traduce con `wat2wasm` a `.wasm`; [500-suma.js](ejemplos/500-suma.js) carga el binario con `initWasm()` y convierte argumentos con `| 0` (conversión, no validación); [500-suma.html](ejemplos/500-suma.html) muestra `suma(5, 7) = 12` y lee el `.wat` solo como texto ([Ejemplo completo de suma](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#ejemplo-completo-de-suma), [págs. 75–87](2-Lenguajes-de-Script.pdf#page=75)). Como `initWasm()` guarda `wasmExports` al final y no la promesa pendiente, dos llamadas simultáneas iniciales pueden descargar el binario dos veces.
- **Factorial (`501-factorial`):** [501-factorial.wat](ejemplos/501-factorial.wat) calcula `n!` recursivamente en `i32` y [501-factorial.html](ejemplos/501-factorial.html) evalúa 5, 7, 9, 10 y 27; `27!` desborda `i32` y no hay validación de negativos ([Ejemplo de factorial y límites](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script#ejemplo-de-factorial-y-limites), [pág. 88](2-Lenguajes-de-Script.pdf#page=88)).

## Continuar el estudio

- [Apuntes completos de Lenguajes de Script](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script)
- [Claves de examen](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-lenguajes-de-script&vista=examen)
- [PDF original (2-Lenguajes-de-Script.pdf)](2-Lenguajes-de-Script.pdf)
- Cuestionarios: [Fácil](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-lenguajes-de-script--facil) · [Medio](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-lenguajes-de-script--medio) · [Difícil](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-lenguajes-de-script--dificil)
