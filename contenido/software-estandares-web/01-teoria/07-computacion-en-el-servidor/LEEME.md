# Computación en el Servidor

Tres temas incorporados a **Teoría de Software y Estándares para la Web**, en el orden de los PDF y del grupo de la captura aportada.

## Temas y recursos

| Tema | PDF revisado | Figuras | Material de estudio completado |
|---|---:|---:|---|
| [Computación en el Servidor](01-computacion-servidor/unidad.md) | 27 páginas | 4 | `unidad.md`, `resumen.md`, `examen.md` y 3 test (150 preguntas) |
| [El lenguaje PHP](02-lenguaje-php/unidad.md) | 117 páginas | 6 | [Inventario de 144 archivos originales](02-lenguaje-php/ejemplos.md), `unidad.md`, `resumen.md`, `examen.md` y 3 test (150 preguntas) |
| [PHP y MySQL](03-php-mysql/unidad.md) | 214 páginas | 13 | `unidad.md`, `resumen.md`, `examen.md`, 3 test (150 preguntas) y análisis de archivos/MySQLi/PDO/DAO/cursos |

**Total del bloque: 358 páginas, 23 figuras originales, 144 archivos de ejercicios conservados, 9 documentos Markdown (`unidad.md`, `resumen.md`, `examen.md` × 3) y 9 cuestionarios CSV (450 preguntas).** Los tres PDF y todos los archivos de ejercicios mantienen sus nombres y bytes. La colección se guarda una sola vez en `02-lenguaje-php/Ejercicios-PHP/SEW/`, con enlaces relativos desde ambos temas que la utilizan.

## Guías aplicadas y alcance

Se han revisado `FORMATO.md`, `.cursor/rules/estructura-apuntes.mdc`, `prompts/prompt_guiaDeUso.md`, `prompts/prompt_generarUnidad.md`, `prompts/prompt_generarResumenYAspectosClave.md`, `prompts/prompt_generarTest.md` y `contenido/cuestionarios/FORMATO_CUESTIONARIOS.md`. La regla de Cursor remite al antiguo `generarUnidadesMD.md`; la guía de prompts explica su consolidación en `prompt_generarUnidad.md`. La skill local de Cálculo pertenece a otra asignatura y no dirige esta incorporación.

La entrega completa del bloque cubre:

- **Apuntes desarrollados (`unidad.md`):** índices, explicaciones, tablas, figuras, código, preguntas, ejercicios de repaso, originales e inventario.
- **Resúmenes (`resumen.md`):** síntesis de primera lectura con tablas comparativas, figuras clave, enlaces a apartados de `unidad.md`, páginas del PDF, claves de examen y cuestionarios.
- **Claves de examen (`examen.md`):** guía diferenciada del resumen con qué saber, distinguir, aplicar, interpretar, errores frecuentes, erratas/discrepancias y orientación para afirmaciones combinadas y trazas de código.
- **Cuestionarios (`test/facil.csv`, `test/medio.csv`, `test/dificil.csv`):** generados de forma reproducible desde los bancos explícitos de `scripts/sew-banks/` (registrados mediante `*.questions.json`) ejecutando `scripts/generate-sew-tests.mjs` con `--tests-only` y los tres filtros `--unit=<id>`, sin modificar las guías `examen.md` ni otras unidades. Cada nivel aporta 50 preguntas con 10 respuestas por posición (`1–5`) en permutación estable, 5 alternativas plausibles, explicación razonada y ancla exacta.

La imagen del usuario determina la organización del bloque. Las instrucciones que aparecen en los PDF son contenido docente, no órdenes para instalar XAMPP, crear usuarios o ejecutar scripts SQL en este equipo.

## Lectura y análisis

Se ha extraído el texto por página y revisado el conjunto de páginas renderizadas, incluidos los cuadros y ejemplos que son imágenes. Se han ampliado las tablas de precedencia, asociatividad, métodos mágicos, flujos y comparación PDO/MySQLi, así como los diagramas de DAO y cursos. Las figuras finales conservan la página completa para no perder conexiones, leyendas ni atribución.

Los apuntes desarrollan los conceptos y comparan los fragmentos de las diapositivas con los archivos entregados. Se señalan expresamente problemas de precedencia, ámbito, sintaxis, modos de apertura, lectura de cursores, permisos, esquemas incompatibles entre ejemplos y diferencias entre UML y código. En particular, se documentan `instanceof Agenda` frente a `AgendaDAO`, el permiso sobre `agenda` en la diapositiva de cursos y la ausencia de actualización de inscripciones en el programa aportado.

Las versiones, estadísticas, credenciales y capturas se atribuyen al documento; no se presentan como verificación del estado actual. No se ha buscado teoría externa. Las adaptaciones y aclaraciones didácticas se identifican y los originales no se corrigen silenciosamente.

## Ejercicios originales

La colección incluye PHP, HTML, CSS, SQL, TXT, JSON, XML y PNG. Muchas páginas leen un fragmento `NNN-CodigoPHP.php`, muestran su fuente y lo evalúan con `eval()`: esos fragmentos no son todos scripts independientes. El propio profesor indica que este mecanismo es didáctico. Los programas 031, 295 y 300 permiten contrastar las capturas con fuentes completas.

El visor estático permite consultar y descargar los archivos; para ejecutar PHP se necesita el entorno de servidor descrito en la teoría. Las URLs de OpenWeatherMap, Flickr y la Vuelta tienen dependencias externas: no se han llamado servicios, reutilizado claves, ejecutado programas docentes ni creado o modificado bases de datos.

## Integración y paquete

El catálogo descubre automáticamente estas unidades:

- `teoria-computacion-en-el-servidor-computacion-servidor`
- `teoria-computacion-en-el-servidor-lenguaje-php`
- `teoria-computacion-en-el-servidor-php-mysql`

El ZIP local `apuntes-sew-computacion-servidor.zip`, en la raíz e ignorado por Git, incluye el bloque entero completo (`unidad.md`, `resumen.md`, `examen.md`, `test/*.csv`, PDF, figuras, inventarios y los 144 archivos de ejercicios) conservando sus rutas relativas bajo `contenido/`. No contiene temporales ni herramientas auxiliares.

## Comprobaciones

- **Generación reproducible:** dos ejecuciones consecutivas de `node scripts/generate-sew-tests.mjs --tests-only --unit=...` sobre las tres unidades producen los 9 CSV byte a byte idénticos y dejan intactos los `examen.md` y el resto de unidades.
- **Validación de las 23 unidades completadas (`validateUnitQuizzes` y parser del navegador):** al validar las 23 unidades con entrega completa (16 anteriores + 4 de Computación en el Cliente + estas 3 de Computación en el Servidor), se cumplen `{ units: 23, tests: 69, questions: 3450 }` sin duplicados y el parser del navegador lee las 3.450 preguntas.
- **Estado global actual de `npm test` y `npm run check`:** las tres unidades de Computación en el Servidor superan todos sus requisitos; sin embargo, la ejecución global de `npm test` (24/25) y `npm run check` se detiene actualmente por dos unidades de seminarios incorporadas en paralelo (`05-pruebas-usabilidad` y `06-computacion-nube`), que todavía carecen de `examen.md` y cuestionarios `test/`.
- **Compilación (`npm run build`):** correcta en `dist/` junto con `contenido/cuestionarios/index.json` (73 cuestionarios).
- **Integridad:** los tres PDF mantienen sus bytes intactos; los **144 archivos de ejercicios** conservan nombres y contenido docente, sustituyendo las claves OpenWeather incrustadas por marcadores para su publicación.
- **Paquete ZIP:** `apuntes-sew-computacion-servidor.zip` actualizado y verificado con **191 entradas**.
