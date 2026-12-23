---
name: apuntes-repositorios-informacion
description: Crea, amplía o revisa unidades teóricas, resúmenes y skills estrictas de código de Repositorios de Información (JDBC, JPA, NoSQL y Recuperación de la información) en NoHagoNiApuntes a partir de los PDFs originales.
---

# Apuntes de Repositorios de Información

Usa esta skill para procesar cada PDF de **Repositorios de Información** en este visor y, en paralelo, extraer las reglas estrictas de código que deben obedecer los agentes de código en el proyecto paralelo.

Antes de editar, consulta [FORMATO.md](../../FORMATO.md) y [estructura-apuntes.mdc](../../.cursor/rules/estructura-apuntes.mdc). El flujo adapta [prompt_generarUnidad.md](../../prompts/prompt_generarUnidad.md) y [prompt_generarResumenYAspectosClave.md](../../prompts/prompt_generarResumenYAspectosClave.md).

## 1. Estructura de la asignatura

Solo se incluye **teoría**, organizada en cuatro bloques raíz bajo `contenido/repositorios-informacion/`:

| Carpeta | Título del grupo (`_grupo.md`) | Orden |
|---|---|---:|
| `01-jdbc/` | JDBC | 1 |
| `02-jpa/` | JPA | 2 |
| `03-nosql/` | NoSQL | 3 |
| `04-recuperacion-informacion/` | Recuperación de la información | 4 |

Reglas estructurales:

- Conserva exactamente `asignatura: Repositorios de Información` en todas las cabeceras.
- Respeta los `id`, `unidad`, `orden` y `parte` explícitos en las unidades ya existentes de `01-jdbc/` (`jdbc`, `transacciones`, `transacciones-cuestionario`, `patrones-estandares-acceso-datos`, `separar-logica-negocio-persistencia`).
- En unidades nuevas o esqueletos (`02-jpa/`, `03-nosql/`, `04-recuperacion-informacion/`), no añadas `id`, `unidad` ni `orden` salvo que la ruta no permita deducirlos: el catálogo deduce `id` a partir de la ruta sin prefijos numéricos (por ejemplo `jpa-introduccion`) y `unidad`/`orden` del prefijo numérico.
- En cada `_grupo.md` deja siempre un salto de línea tras el cierre `---`.
- Nunca añadas `fuente:` apuntando a un archivo que no exista todavía en la carpeta de la unidad.

## 2. Fase 1 — Lectura completa del PDF y extracción visual

**El PDF original es la única fuente teórica autorizada.** No busques en Internet ni completes el temario con conocimientos externos como si formaran parte del documento.

1. Conserva el PDF intacto en la carpeta de la unidad, sin alterar sus bytes ni su nombre exacto (incluidos espacios y tildes).
2. Extrae el texto conservando la separación por páginas reales (empezando en 1). Si la numeración impresa difiere, indícalo.
3. Revisa visualmente todas las páginas que contengan **diagramas UML, esquemas de arquitectura, tablas, capturas, anotaciones o fragmentos de código**. Una página sin texto extraíble no equivale a una página sin contenido.
4. Prepara un inventario de trabajo antes de redactar: apartados, páginas, definiciones, clasificaciones, reglas, restricciones, código, ejemplos, figuras, advertencias, erratas y ambigüedades.
5. Extrae únicamente las figuras originales que aporten valor real de estudio a `figuras/` junto a `unidad.md`, usando nombres estables como `pagina-012-ciclo-vida.png`.
   - Evita logotipos repetidos, decoración y portadas sin contenido explicativo.
   - Comprueba visualmente legibilidad, proporciones, ejes, flechas y etiquetas.
   - No sustituyas evidencia original por diagramas inventados.
   - Inserta cada figura con texto alternativo descriptivo, pie indicando la página real y enlace al PDF (`[Ver figura en el PDF](<nombre.pdf>#page=N)`).

## 3. Fase 2 — Redacción de `unidad.md`

Redacta apuntes universitarios completos, esquematizados y conectados que permitan estudiar sin consultar continuamente el PDF:

1. **Cabecera frontmatter** (pares simples `campo: valor`, sin comillas envolventes ni listas YAML):
   - Obligatorios: `titulo`, `resumen`.
   - Recomendados: `asignatura: Repositorios de Información` y `fuente: <nombre-exacto-del-pdf>.pdf`.
   - Conserva `id`, `unidad`, `orden` y `parte` si ya existían en la unidad.
2. **Estructura del cuerpo**:
   - `# <Título de la unidad>`
   - `## Contenido` con índice navegable enlazando a las anclas reales de los apartados `##`.
   - Introducción y objetivos ajustados al documento (con enlace al PDF original).
   - Desarrollo completo en el orden lógico del profesor: `##` para apartados principales (con `{#ancla-estable}` cuando convenga fijar la URL), `###` para subapartados, párrafos conectados, listas de pasos y tablas comparativas.
   - Bloques especiales compatibles con el visor (`aviso`, `examen`, `practica`, `proyecto`, `pregunta`, `proceso`, `cifras`, `ejemplo`, `original`, `solucion`, `ficha`), **sin anidarlos** y cerrándolos siempre con `:::`.
   - Síntesis final y referencias al PDF original (con enlaces `#page=N` representativos) y a los recursos que cite expresamente.
   - Comprobación breve de cobertura: páginas analizadas, apartados cubiertos, figuras extraídas, ejemplos originales, ejemplos didácticos añadidos y límites o erratas detectadas.
3. **Código y ejemplos**:
   - Conserva todos los ejemplos de código relevantes del PDF indicando lenguaje y página de origen.
   - Añade **ejemplos didácticos** cuando ayuden a fijar los conceptos, identificándolos siempre de forma explícita con `origen="ejemplo didáctico"` en el bloque de código y la etiqueta **Ejemplo didáctico** en la prosa.
   - Los ejemplos didácticos no deben introducir APIs, librerías, frameworks ni tecnologías fuera del temario de la unidad.
   - Marca las aclaraciones añadidas como **Explicación didáctica**.
   - Señala erratas, contradicciones, fragmentos incompletos o ambigüedades sin corregirlos silenciosamente.

## 4. Fase 3 — Generación obligatoria de `resumen.md`

En la misma carpeta que `unidad.md`, crea o actualiza `resumen.md` como documento de primera lectura:

- **Cabecera frontmatter**: `asignatura: Repositorios de Información`, `titulo: <Título> — resumen`, `resumen: <Síntesis breve>` y `fuente: <nombre-exacto-del-pdf>.pdf` si el PDF está en la carpeta. **No** pongas `id`, `unidad` ni `orden` en `resumen.md`.
- **Contenido**:
  - Síntesis en párrafos breves (orientación: 350–700 palabras para una unidad habitual, ampliable si la unidad es extensa sin duplicar `unidad.md`).
  - Apartados `##`, **negrita** para conceptos clave y tablas comparativas o listas breves cuando ayuden a distinguir alternativas.
  - Conserva condiciones, excepciones y matices que cambian la corrección de una afirmación.
  - Incluye código o fórmulas solo si son esenciales, breves y ya están explicados en `unidad.md`.
  - Enlaza a los apartados reales de la unidad con `?u=repositorios-informacion%2F<id-unidad>#<ancla-real>` y al PDF original.
  - Cierra con enlaces a los apuntes completos (`?u=repositorios-informacion%2F<id-unidad>`).
- **Alcance**: genera `examen.md` solo si el usuario lo pide explícitamente. No generes cuestionarios CSV en `test/` salvo petición expresa.

## 5. Fase 4 — Extracción paralela de la skill de código estricta

Por cada unidad procesada que trate código, diseño, arquitectura, persistencia, mapeo objeto-relacional, consultas, transacciones o buenas/malas prácticas:

1. Crea o actualiza `skills/ri-codigo/bloques/<bloque>/<prefijo>-<slug>.md` siguiendo **estrictamente** [PLANTILLA_SKILL_CODIGO.md](../ri-codigo/PLANTILLA_SKILL_CODIGO.md).
2. Usa exclusivamente reglas respaldadas por el PDF y la unidad analizada (con `PDF p. N` y ancla real de `unidad.md`). **No inventes** requisitos, convenciones ni prohibiciones que no figuren en el material.
3. Si el material da ejemplos claros de «mal vs bien», inclúyelos como bloques comparativos `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`.
4. Distingue con precisión `OBLIGATORIO (MUST)`, `CONVENCIÓN (CONV)`, `PROHIBIDO (MUST NOT)` y `CONDICIONAL (IF)`.
5. Añade un checklist binario (`PASS` / `FAIL`) que cubra todos los IDs de regla de la ficha.
6. Actualiza la tabla maestra de enrutamiento y estado en [skills/ri-codigo/SKILL.md](../ri-codigo/SKILL.md).
7. Si una unidad es puramente conceptual y no impone ninguna regla sobre el código, no crees una ficha vacía: márcala como `No aplica (conceptual)` en [skills/ri-codigo/SKILL.md](../ri-codigo/SKILL.md) con una breve justificación.

## 6. Fase 5 — Validación y entrega

1. Ejecuta en la raíz del repositorio:
   ```bash
   npm run check
   npm test
   npm run build
   ```
2. Comprueba:
   - Que `unidad.md` y `resumen.md` tienen cabeceras válidas, al menos un `##`, bloques especiales y bloques de código cerrados.
   - Que todos los enlaces relativos a PDFs y `figuras/` apuntan a archivos existentes y páginas dentro del límite del PDF.
   - Que todas las anclas `#...` en `unidad.md`, `resumen.md` y la ficha de `skills/ri-codigo/` existen literalmente.
   - Que el PDF original no se ha modificado ni duplicado y no quedan archivos temporales en la carpeta de la unidad.
3. No publiques ni hagas commit/push salvo que el usuario lo solicite.
4. Entrega un resumen breve indicando archivos creados/actualizados, páginas analizadas, figuras extraídas, ejemplos didácticos añadidos, reglas extraídas en `skills/ri-codigo/`, resultados reales de `check`/`test`/`build` y cualquier limitación o errata encontrada.
