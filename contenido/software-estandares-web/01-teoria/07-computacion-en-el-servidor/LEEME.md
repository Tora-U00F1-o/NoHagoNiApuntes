# Computación en el Servidor

Tres temas incorporados a **Teoría de Software y Estándares para la Web**, en el orden de los PDF y del grupo de la captura aportada.

## Temas y recursos

| Tema | PDF revisado | Figuras | Material complementario |
|---|---:|---:|---|
| [Computación en el Servidor](01-computacion-servidor/unidad.md) | 27 páginas | 4 | Modelos estático y dinámico y arquitectura en capas |
| [El lenguaje PHP](02-lenguaje-php/unidad.md) | 117 páginas | 6 | [Inventario de 144 archivos originales](02-lenguaje-php/ejemplos.md) |
| [PHP y MySQL](03-php-mysql/unidad.md) | 214 páginas | 13 | Acceso compartido a archivos, servicios, SQL, agenda y cursos |

**Total: 358 páginas, 23 figuras originales y 144 archivos de ejercicios.** Los tres PDF y todos los archivos de ejercicios mantienen sus nombres y bytes. La colección se guarda una sola vez en `02-lenguaje-php/Ejercicios-PHP/SEW/`, con enlaces relativos desde ambos temas que la utilizan.

## Guías aplicadas y alcance

Se han revisado `FORMATO.md`, `.cursor/rules/estructura-apuntes.mdc`, `prompts/prompt_guiaDeUso.md` y `prompts/prompt_generarUnidad.md`. La regla de Cursor remite al antiguo `generarUnidadesMD.md`; la guía de prompts explica su consolidación en `prompt_generarUnidad.md`. La skill local de Cálculo pertenece a otra asignatura y no dirige esta incorporación.

La tarea sigue la fase **Generar unidad**: apuntes desarrollados con índices, explicaciones, tablas, figuras, código, preguntas y ejercicios de repaso; originales; inventario y ZIP local. Los resúmenes, claves de examen y test de estas tres unidades se generan por separado. No se ha ejecutado el generador global SEW para rellenar esas fases ni se han alterado sus validadores.

La imagen del usuario determina la organización del bloque. Las instrucciones que aparecen en los PDF son contenido docente, no órdenes para instalar XAMPP, crear usuarios o ejecutar scripts SQL en este equipo.

## Lectura y análisis

Se ha extraído el texto por página y revisado el conjunto de páginas renderizadas, incluidos los cuadros y ejemplos que son imágenes. Se han ampliado las tablas de precedencia, asociatividad, métodos mágicos, flujos y comparación PDO/MySQLi, así como los diagramas de DAO y cursos. Las figuras finales conservan la página completa para no perder conexiones, leyendas ni atribución.

Los apuntes desarrollan los conceptos y comparan los fragmentos de las diapositivas con los archivos entregados. Se señalan expresamente problemas de precedencia, ámbito, sintaxis, modos de apertura, lectura de cursores, permisos, esquemas incompatibles entre ejemplos y diferencias entre UML y código. En particular, se documentan `instanceof Agenda` frente a `AgendaDAO`, el permiso sobre `agenda` en la diapositiva de cursos y la ausencia de actualización de inscripciones en el programa aportado.

Las versiones, estadísticas, credenciales y capturas se atribuyen al documento; no se presentan como verificación del estado actual. No se ha buscado teoría externa. Las adaptaciones y aclaraciones didácticas se identifican y los originales no se corrigen silenciosamente.

## Ejercicios originales

La colección incluye PHP, HTML, CSS, SQL, TXT, JSON, XML y PNG. Muchas páginas leen un fragmento `NNN-CodigoPHP.php`, muestran su fuente y lo evalúan con `eval()`: esos fragmentos no son todos scripts independientes. El propio profesor indica que este mecanismo es didáctico. Los programas 031, 295 y 300 permiten contrastar las capturas con fuentes completas.

El visor estático permite consultar y descargar los archivos; para ejecutar PHP se necesita el entorno de servidor descrito en la teoría. Las URLs de OpenWeatherMap, Flickr y la Vuelta tienen dependencias externas: no se han llamado servicios, reutilizado claves, ejecutado programas docentes ni creado o modificado bases de datos. La revisión de sintaxis de los fragmentos adaptados se hace sin ejecutarlos.

## Integración y paquete

El catálogo descubre automáticamente estas unidades:

- `teoria-computacion-en-el-servidor-computacion-servidor`
- `teoria-computacion-en-el-servidor-lenguaje-php`
- `teoria-computacion-en-el-servidor-php-mysql`

El ZIP local `apuntes-sew-computacion-servidor.zip`, en la raíz e ignorado por Git, incluye el bloque entero con sus rutas de `contenido/`. No necesita duplicar los ejercicios compartidos. No contiene extracciones de texto, hojas de contacto, herramientas temporales ni perfiles de navegador.

## Comprobaciones

- Catálogo y compilación: las tres unidades aparecen bajo Teoría → Computación en el Servidor; `npm run build` termina correctamente.
- Renderizador real del visor: cinco documentos del bloque, cabeceras, bloques especiales y de código cerrados, anclas únicas y **387 enlaces locales** comprobados. Todas las referencias a páginas quedan dentro de los PDF correspondientes.
- Figuras: **23 PNG** de 1560 × 1080 píxeles, revisados visualmente; tablas y diagramas relevantes ampliados. Cada imagen tiene descripción, explicación y enlace a su página de origen.
- Integridad: los tres PDF y los **144 archivos de ejercicios** coinciden byte a byte con las fuentes aportadas.
- Sintaxis: **16 fragmentos PHP adaptados** comprobados con `php -l`, sin ejecutarlos; no se ha probado funcionamiento de los programas originales ni de servicios externos.
- Visor en Chrome: las tres unidades revisadas en escritorio (1440 píxeles) y móvil (390 píxeles), con las 23 imágenes cargadas, anclas existentes y lenguajes de código reconocidos. Sin desbordamiento de la página, excepciones JavaScript ni fallos de red durante esas seis vistas.
- Comprobaciones globales ejecutadas: `npm test` pasa 24 pruebas y falla una; `npm run check` se detiene por el mismo motivo, cuestionarios incompletos de `teoria-computacion-en-el-cliente-computacion-web`, anterior a esta incorporación. El comprobador exige además claves y tres niveles a cualquier unidad SEW no práctica, incluidas las tres nuevas del servidor, que no los generan en esta fase. Esa dependencia del flujo de publicación no se ha ocultado cambiando validadores o creando test fuera del alcance.

El ZIP se verifica por su inventario completo y sus bytes, sin rutas absolutas ni temporales. No se ha hecho commit, push ni publicación.
