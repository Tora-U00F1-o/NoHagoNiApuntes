# Apuntes universitarios

Web estática para estudiar varias asignaturas y unidades a partir de **un archivo Markdown por unidad**. Incluye como unidad de ejemplo los apuntes completos de JDBC y el PDF original. Conserva teoría, tablas, bloques de código, avisos, prácticas, diagramas de flujo sencillos y preguntas desplegables.

Los ejemplos importados de mapas y meteorología usan `TU_API_KEY_GOOGLE_MAPS` y `TU_API_KEY_OPENWEATHER` en lugar de credenciales incrustadas. Para ejecutarlos, configura tus propias claves en una copia local que no se publique. `npm run check` comprueba también que las fuentes de texto publicables no vuelvan a incluir esos tipos de claves.

## Probar en local

Necesitas Node.js 20 o superior. No hay que instalar paquetes: el renderizador Markdown está incluido en `src/vendor/`.

```bash
npm run check
npm run build
npm run dev
```

Abre `http://127.0.0.1:8000/`. El servidor sirve `dist/`; después de editar un `.md`, vuelve a ejecutar `npm run build` y recarga la página. Abrir `index.html` con `file://` no funciona porque la web carga archivos mediante `fetch`.

Los botones **Atrás y Adelante** del navegador y del ratón recorren las asignaturas, unidades, apartados, resúmenes, claves de examen, selector de test, preguntas, resultados y apuntes relacionados. Al regresar se recuperan la posición de lectura, los filtros y la sesión del cuestionario (respuestas, correcciones, modo y tiempo). Reiniciar un test o repasar falladas crea una sesión distinta y permite volver al resultado anterior. Los enlaces internos funcionan sin recargar la aplicación y conservan la ruta base de GitHub Pages.

## Añadir una unidad

Los **Seminarios de SEW** incluyen también **5. Pruebas de usabilidad** y **6. Computación en la nube**, con apuntes desarrollados a partir de sus 129 páginas, los PDF originales, 22 figuras, resúmenes, claves y seis cuestionarios de 50 preguntas. Consulta el [inventario de seminarios](contenido/software-estandares-web/02-seminarios/LEEME.md). Las guías y los bancos siguen los prompts de `prompts/`; los CSV se regeneran desde fuentes explícitas sin reemplazar las claves.

El bloque **Teoría → Computación en el Servidor** de Software y Estándares para la Web incorpora tres temas completos: Computación en el Servidor, El lenguaje PHP y PHP y MySQL, con apuntes, resúmenes, claves de examen, cuestionarios, los tres PDF originales (358 páginas), 23 figuras y los 144 archivos de ejercicios PHP conservados. Consulta el [inventario y alcance del bloque](contenido/software-estandares-web/01-teoria/07-computacion-en-el-servidor/LEEME.md).

1. Crea `contenido/<slug-asignatura>/<numero>-<slug-unidad>/unidad.md`.
2. Copia la cabecera del ejemplo de JDBC y cambia `id`, `asignatura`, `unidad`, `titulo`, `orden` y `resumen`. `id` y el nombre de la carpeta de asignatura usan minúsculas, números y guiones. `unidad` y `orden` son enteros positivos.
3. Pon en la misma carpeta imágenes, PDF u otros adjuntos y enlázalos por su nombre relativo. Si hay PDF de origen, escribe `fuente: nombre.pdf` en la cabecera.
4. Escribe los apartados con `##` y ejecuta `npm run check && npm run build`.

El catálogo y el menú se generan automáticamente. No se toca `app.js` para añadir asignaturas o unidades. Si se cambia el título de un apartado enlazado, añade un identificador estable: `## Transacciones {#transacciones}`.

La cabecera admite pares `campo: valor` en una línea, sin listas ni objetos YAML. Los campos de texto se toman literalmente, sin comillas. El formato de todos los bloques especiales está en [FORMATO.md](FORMATO.md).

## Resumen opcional de una unidad

Añade `resumen.md` junto a `unidad.md`, con la misma cabecera y apartados `##`. El catálogo lo detecta automáticamente y muestra el botón **Resumen**. Al abrirlo, el botón pasa a **Apuntes completos** para volver a la unidad. Si no existe ese archivo, el botón no aparece.

El resumen admite las mismas tablas, código, bloques especiales y enlaces relativos a PDF, imágenes o ejemplos. La URL añade `&vista=resumen`, por lo que se puede compartir o recargar esa vista. `npm run check` comprueba también estos archivos. Un resumen es una introducción breve; el desarrollo completo sigue en `unidad.md`.

## Cuestionarios y Autoevaluación

La plataforma detecta los `.csv` de `test/` dentro de cada unidad. El selector agrupa por asignatura y unidad, ordena los niveles **fácil → medio → difícil** y permite buscar y filtrar. El botón **Test de esta unidad** abre directamente sus cuestionarios.

Software y Estándares para la Web incluye **75 test y 3.750 preguntas**: tres niveles de 50 preguntas en 25 unidades de teoría y seminarios (las 16 anteriores, los cuatro temas de **Computación en el Cliente**, los tres temas de **Computación en el Servidor** y los **seminarios 5 y 6**, todos con `unidad.md`, `resumen.md`, `examen.md` y tres niveles de test). Las prácticas quedan fuera de los cuestionarios.

```text
contenido/software-estandares-web/01-teoria/03-tecnologias-xml/04-xpath/
  unidad.md
  resumen.md
  examen.md
  test/
    facil.csv
    medio.csv
    dificil.csv
```

Los cuestionarios generales sin unidad siguen en `contenido/cuestionarios/`. Los tres HTML anteriores se conservan en `test/anteriores/` de HTML, con sus identificadores históricos y descargas antiguas compatibles al compilar.

- **Opciones variables**: Cada pregunta puede tener un número dinámico de respuestas (desde 2 opciones para V/F hasta 5 o más).
- **Modos de práctica**: Modo Estudio (retroalimentación inmediata y explicaciones didácticas) y Modo Examen (con temporizador, contador de fallos y calificación final).
- **Referencias de alta precisión**: Las preguntas pueden enlazar a secciones generales (`##`) o diapositivas concretas (`###`) de los apuntes (ej. `#40-cuando-usar-article-y-cuando-section`). Al pulsar sobre la referencia, se abre un visor emergente (*popup*) que resalta la diapositiva y los conceptos evaluados sin perder el progreso ni las respuestas marcadas.
- **Formato y generación**: Consulta la [Guía de Formato de Cuestionarios](contenido/cuestionarios/FORMATO_CUESTIONARIOS.md) y el [prompt para generar test](prompts/prompt_generarTest.md).

`examen.md` usa la misma cabecera y Markdown que `unidad.md`. Se abre con **Claves de examen**, se comparte con `&vista=examen` y se comprueba con `npm run check`. Resumen y claves son documentos distintos.

Para mantener los bancos de SEW, edita las fichas o los bancos explícitos registrados mediante `.questions.json` en `scripts/sew-banks/` y ejecuta `npm run generate:sew-tests`. El generador escribe CSV UTF-8 con orden de respuestas estable (10 por posición en bancos explícitos) y conserva las guías de las unidades con banco explícito. Para regenerar únicamente unidades concretas sin sobrescribir `examen.md` en las tradicionales, usa `--unit=<id>` y `--tests-only`. Después ejecuta `npm test`, `npm run check` y `npm run build`. La comprobación valida recuentos, opciones, una respuesta correcta, ausencia de enunciados repetidos y referencias exactas. Las preguntas combinadas explican y enlazan cada afirmación por separado.

La [guía de prompts](prompts/prompt_guiaDeUso.md) permite generar por separado la unidad desde un PDF, el resumen y los aspectos clave, o los test. El [prompt global](prompts/prompt_generarTodoDesdePdf.md) prepara todo desde el PDF original, incluidas las figuras útiles extraídas y un ZIP completo. Los prompts separados limitan las escrituras a sus documentos; antes de usar el generador SEW de forma global, revisa que en las unidades tradicionales también reescribe las guías `examen.md` si no se pasa `--tests-only`.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube **el contenido de esta carpeta** a la rama `main` (incluida `.github/workflows/pages.yml`). No subas solo el `.zip`.
2. En el repositorio, abre **Settings → Pages → Build and deployment → Source** y elige **GitHub Actions**.
3. Haz `push` a `main`. El flujo comprueba los `.md`, genera `dist/` y publica la web. Puedes lanzarlo también con **Actions → Publicar apuntes → Run workflow**.

El visor usa rutas relativas, por lo que sirve tanto en `usuario.github.io` como en `usuario.github.io/nombre-repositorio/`. Un enlace directo a una unidad tiene la forma `?u=repositorios-informacion%2Fjdbc#transacciones`.

GitHub Pages publica los archivos estáticos. El script de publicación genera `catalogo.json` para descubrir las unidades; el navegador descarga el `.md` elegido y lo renderiza. El PDF y los demás adjuntos quedan accesibles con la web. Para sitios con contenido privado, revisa la visibilidad del repositorio y del sitio antes de publicar.

## Estructura

```text
contenido/                 Una carpeta por asignatura y unidad
  repositorios-informacion/01-jdbc/unidad.md
  repositorios-informacion/01-jdbc/JDBC_original.pdf
src/                       Plantilla, diseño, visor y renderizador incluido
scripts/                   Comprobación, catálogo, copia a dist/ y servidor local
.github/workflows/pages.yml Publicación automática
FORMATO.md                 Referencia del formato de unidades
```

La unidad JDBC adapta la web anterior y se basa en el PDF facilitado. Los fragmentos didácticos no son transcripciones de los seis proyectos Java, cuyos archivos fuente no se facilitaron. La copia de `marked` incluida en `src/vendor/` es la versión 17.0.5 bajo licencia MIT; su licencia acompaña al archivo.
