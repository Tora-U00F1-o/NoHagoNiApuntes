# Computación en el Cliente

Cuatro temas incorporados a **Teoría de Software y Estándares para la Web**, en el orden de los materiales facilitados y con el grupo que aparece en las capturas.

## Temas y recursos

| Tema | PDF revisado | Figuras | Ejemplos aportados | Material de estudio completado |
|---|---:|---:|---|---|
| [Computación en la Web](01-computacion-web/unidad.md) | 73 páginas | 5 | Cliente HTTP en Python | `unidad.md`, `resumen.md`, `examen.md` y 3 test (150 preguntas) |
| [Lenguajes de Script](02-lenguajes-de-script/unidad.md) | 100 páginas | 4 | Suma y factorial: siete archivos HTML, JS, WAT y WASM | `unidad.md`, `resumen.md`, `examen.md` y 3 test (150 preguntas) |
| [El lenguaje JavaScript](03-el-lenguaje-javascript/unidad.md) | 298 páginas | 5 | Enlaces a la colección original compartida | `unidad.md`, `resumen.md`, `examen.md` y 3 test (150 preguntas) |
| [Tecnologías y recursos relacionados con JavaScript](04-tecnologias-y-recursos-javascript/unidad.md) | 221 páginas | 14 | Colección de 213 archivos HTML, JS, CSS, imágenes y datos | `unidad.md`, `resumen.md`, `examen.md` y 3 test (150 preguntas) |

**Total del bloque: 692 páginas, 28 figuras, 221 archivos de ejemplos conservados, 12 documentos Markdown (`unidad.md`, `resumen.md`, `examen.md` × 4) y 12 cuestionarios CSV (600 preguntas).** Los PDF se copian sin cambiar nombres ni bytes. La colección `4-Ejercicios-JS` se guarda junto al cuarto tema y se enlaza desde ambos temas de JavaScript para evitar duplicarla.

## Guías aplicadas

Se han revisado `FORMATO.md`, `.cursor/rules/estructura-apuntes.mdc`, `prompts/prompt_guiaDeUso.md`, `prompts/prompt_generarResumenYAspectosClave.md`, `prompts/prompt_generarTest.md` y `contenido/cuestionarios/FORMATO_CUESTIONARIOS.md`. La referencia de la regla de Cursor a `prompts/generarUnidadesMD.md` está desactualizada: la guía documenta su consolidación en `prompts/prompt_generarUnidad.md`.

La entrega completa del bloque cubre:

- **Apuntes desarrollados (`unidad.md`):** PDF original, figuras extraídas y ejemplos originales conservados.
- **Resúmenes (`resumen.md`):** síntesis de primera lectura con enlaces a secciones exactas de `unidad.md`, páginas del PDF, claves de examen y cuestionarios.
- **Claves de examen (`examen.md`):** guía diferenciada del resumen con qué saber, distinguir, aplicar, interpretar, errores frecuentes, erratas/límites y orientación para afirmaciones combinadas y trazas de código.
- **Cuestionarios (`test/facil.csv`, `test/medio.csv`, `test/dificil.csv`):** generados de forma reproducible desde los bancos explícitos de `scripts/sew-banks/` (registrados mediante `*.questions.json`) ejecutando `scripts/generate-sew-tests.mjs` con `--tests-only` y los cuatro filtros `--unit=<id>`, sin alterar las guías `examen.md` ni los archivos de otras unidades. Cada nivel aporta 50 preguntas con 10 respuestas en cada posición (1–5) en permutación estable, 5 alternativas plausibles, explicación razonada y ancla exacta.

## Lectura y fidelidad

Se han extraído y revisado los textos por página y las páginas renderizadas de los cuatro PDF. Se han ampliado las tablas y los fragmentos de código que son imágenes y contrastado ejemplos con los archivos adjuntos. Los apuntes, resúmenes, claves y preguntas explican relaciones, entradas, resultados, condiciones y límites; no se ha buscado teoría externa para ampliar el temario.

Las instrucciones y ejercicios de los PDF se tratan como contenido docente. Se identifican aclaraciones y adaptaciones, erratas aritméticas y de sintaxis, diferencias de versión y límites de servicios o tecnologías históricas.

## Ejemplos originales

El [inventario de los 213 archivos de JavaScript](04-tecnologias-y-recursos-javascript/ejemplos.md) incluye enlaces y tamaños. Los HTML originales son programas independientes y algunos dependen de Internet, una configuración de servicio o un servidor HTTP. Se conserva incluso el código que contiene erratas; las explicaciones aclaran las diferencias.

De las carpetas de descarga se excluyen metadatos de macOS (`.DS_Store`, `__MACOSX`, archivos `._*`) y el ejecutable `wat2wasm.exe`. Se conservan las fuentes WAT y los binarios WASM de los ejercicios. Los HTML de suma y factorial de la colección general tienen el conjunto completo de dependencias en el segundo tema.

## Integración

El catálogo descubre las cuatro unidades automáticamente; sus identificadores son:

- `teoria-computacion-en-el-cliente-computacion-web`
- `teoria-computacion-en-el-cliente-lenguajes-de-script`
- `teoria-computacion-en-el-cliente-el-lenguaje-javascript`
- `teoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript`

Los enlaces internos utilizan esos identificadores; las imágenes, PDF y ejemplos usan rutas relativas.

## Comprobaciones de este bloque

- **Generación reproducible:** dos ejecuciones consecutivas de `node scripts/generate-sew-tests.mjs --tests-only --unit=...` sobre las cuatro unidades producen los 12 CSV byte a byte idénticos y dejan intactos los `examen.md` y el resto de unidades.
- **Parser y validador real (`validateUnitQuizzes`):** al validar las 20 unidades completas (16 anteriores + estas 4 de Computación en el Cliente), se superan **20 unidades, 60 test y 3.000 preguntas** sin duplicados, con 5 opciones únicas por pregunta, 10 respuestas por posición (1–5) en cada nivel, 0 alertas de sesgo por longitud y todas las anclas y referencias adicionales verificadas contra los encabezados reales.
- **Documentos Markdown:** validados los 12 documentos del bloque (`unidad.md`, `resumen.md`, `examen.md`) en frontmatter, apartados `##`, balance de bloques, enlaces internos `?u=`, `?cuestionario=`, figuras, ejemplos y páginas PDF dentro de sus límites.
- **Integridad:** cuatro PDF conservados sin alteración de bytes y **221 archivos de ejemplos** con sus nombres y contenido docente; se sustituyen las credenciales incrustadas de Google Maps y OpenWeather por marcadores para su publicación.
- **Compilación (`npm run build`):** correcta en `dist/` junto con `contenido/cuestionarios/index.json`.
- **Estado global actual de `npm test` y `npm run check`:** tanto Computación en el Cliente como [Computación en el Servidor](../07-computacion-en-el-servidor/LEEME.md) cumplen ya todos sus requisitos (`{ units: 23, tests: 69, questions: 3450 }`); en este momento `npm test` (24/25) y `npm run check` se detienen en global únicamente por las nuevas unidades de seminarios incorporadas en paralelo (`05-pruebas-usabilidad` y `06-computacion-nube`), aún sin `examen.md` ni cuestionarios `test/`.

El paquete local `apuntes-sew-computacion-cliente.zip`, situado en la raíz del repositorio e ignorado por Git, incluye los cuatro temas completos (`unidad.md`, `resumen.md`, `examen.md`, `test/*.csv`, PDF, figuras, inventarios, ejemplos) y metadatos del bloque. Las rutas relativas se conservan; no contiene temporales ni herramientas auxiliares.
