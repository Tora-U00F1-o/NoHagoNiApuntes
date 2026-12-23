# Fichas de código por bloque (`ri-codigo/bloques/`)

Este directorio almacena una ficha normativa estricta por cada unidad de **Repositorios de Información** que imponga requisitos, convenciones o prohibiciones de código en el proyecto paralelo.

## Estructura prevista

```text
skills/ri-codigo/bloques/
  01-jdbc/
    01-jdbc.md
    02-transacciones.md
    03-patrones-estandares-acceso-datos.md
    03-2-separar-logica-negocio-persistencia.md
  02-jpa/
    01-introduccion.md
    02-desadaptacion-objeto-relacional.md
    03-modelo-de-dominio-a-java.md
    04-gestion-de-objetos-persistentes.md
    05-mapeo-de-clases.md
    06-consultas-con-jpql.md
    07-arquitectura.md
    08-ejemplos-de-consultas-jpql.md
    09-algunas-preguntas-interesantes.md
  03-nosql/
    <prefijo>-<slug>.md
  04-recuperacion-informacion/
    <prefijo>-<slug>.md
```

## Reglas de mantenimiento

1. **No crear fichas normativas vacías ni con suposiciones:** cada archivo se crea únicamente tras analizar el PDF real y su `unidad.md`.
2. **Convención de nombre:** `<prefijo>-<slug-unidad>.md`, en minúsculas y con guiones, coincidiendo con el prefijo de la carpeta en `contenido/repositorios-informacion/<bloque>/`.
3. **Formato obligatorio:** seguir [../PLANTILLA_SKILL_CODIGO.md](../PLANTILLA_SKILL_CODIGO.md) y registrar cada cambio en la tabla maestra de [../SKILL.md](../SKILL.md).
4. **Unidades conceptuales:** si una unidad no contiene reglas aplicables a código, no se crea ficha; se marca como `No aplica (conceptual)` en [../SKILL.md](../SKILL.md).
5. **Trazabilidad:** toda regla (`MUST`, `CONV`, `NO`, `IF`) debe citar la página real del PDF y el ancla exacta de `unidad.md`.
