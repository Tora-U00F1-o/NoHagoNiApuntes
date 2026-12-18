# Formato de `unidad.md`

Cada unidad empieza con una cabecera de pares simples `campo: valor` delimitada por `---`. Es un subconjunto deliberadamente pequeÃ±o de YAML. El script comprueba los campos obligatorios y genera `catalogo.json`.

```md
---
id: introduccion
asignatura: Otra asignatura
unidad: 1
titulo: IntroducciÃ³n
orden: 1
resumen: Conceptos y ejercicios de la primera unidad.
fuente: apuntes-originales.pdf
---

# IntroducciÃ³n

Texto inicial de la unidad.

## Primer apartado {#primer-apartado}

ExplicaciÃ³n con **negrita**, `cÃ³digo en lÃ­nea` y [enlaces](https://example.org).
```

`fuente` es opcional; si aparece debe nombrar un archivo en la carpeta de la unidad. `orden` controla la posiciÃ³n en el menÃº; `unidad` es el nÃºmero que se muestra. Los tÃ­tulos `##` forman el Ã­ndice principal; los `###` forman subapartados. El identificador `{#...}` es opcional y fija la direcciÃ³n del apartado aunque cambie su tÃ­tulo.

## Elementos Markdown normales

PÃ¡rrafos, listas, enlaces, imÃ¡genes relativas, tablas y citas funcionan como Markdown. Las rutas relativas, por ejemplo `![Esquema](esquema.png)` o `[Diapositivas](apuntes-originales.pdf)`, se resuelven respecto a `unidad.md`. El HTML escrito directamente en el Markdown se muestra como texto, no se ejecuta.

Los bloques de cÃ³digo usan un lenguaje y, opcionalmente, tÃ­tulo y procedencia:

````md
```java title="Problem2.java" origen="ejemplo didÃ¡ctico"
int valor = rs.getInt("invoice_id");
if (rs.wasNull()) System.out.println("Sin factura");
```
````

El botÃ³n Â«CopiarÂ» copia el cÃ³digo del bloque. El lenguaje se muestra como etiqueta; la web no necesita cargar un resaltador externo para presentar el cÃ³digo.

## Bloques especiales

El bloque empieza con `::: tipo TÃ­tulo` y termina con una lÃ­nea `:::`. Puede contener Markdown, incluidos bloques de cÃ³digo. Los bloques especiales no se anidan entre sÃ­.

````md
::: aviso Ojo
La primera columna del `ResultSet` tiene Ã­ndice **1**.
:::

::: examen De examen
`wasNull()` comprueba la Ãºltima columna leÃ­da.
:::

::: practica unit1-manage-nulls
`Problem2.java` comprueba el resultado de `getInt()`.
:::

::: proyecto HSQLdb-ConnectionPool
**Objetivo:** comparar el pool con `DriverManager`.
:::

::: pregunta Â¿QuÃ© hace `commit()`?
Confirma los cambios de la transacciÃ³n actual.
:::

::: proceso
AplicaciÃ³n â†’ API JDBC â†’ Driver â†’ SGBD
:::

::: cifras
8 | bloques de teorÃ­a
6 | proyectos de prÃ¡cticas
:::
````

`aviso`, `examen`, `practica` y `proyecto` aceptan Markdown en su cuerpo. `pregunta` muestra el tÃ­tulo como pregunta desplegable y el cuerpo como respuesta. `proceso` separa pasos por `â†’` o `->`. `cifras` tiene una lÃ­nea `nÃºmero | descripciÃ³n` por elemento. Estos dos Ãºltimos tipos son para flujos y cifras sencillos; para diagramas mÃ¡s complejos se puede incluir una imagen como archivo de la unidad.

Los bloques `ejemplo` y `original` muestran ejemplos resueltos plegables. `ejemplo` se carga plegado y `original` abierto. Escribe el enunciado de cada ejercicio antes de un bloque `solucion`, que se abre con Â«Mostrar soluciÃ³nÂ».

Para unidades de repaso y autoevaluaciÃ³n tambiÃ©n existen `ficha` (tarjeta de claves rÃ¡pidas con tÃ­tulo y lista o tabla Markdown) y `test` (`::: test 01 Â· Enunciado`, opciones `a)`â€“`e)`, separador `---`, `**Correcta: X) ...**` y explicaciÃ³n plegable).

Las fÃ³rmulas se delimitan con `\(` y `\)`. Admiten subÃ­ndices como `lim_{xâ†’0}`, exponentes como `x^{n+1}` y fracciones como `\frac{1}{x^{2}}`. Una fÃ³rmula en su propio pÃ¡rrafo aparece destacada. En una tabla se puede usar `âˆ£xâˆ£` para evitar que las barras se lean como separadores de celdas.

## Enlaces entre unidades

Usa la direcciÃ³n `?u=<asignatura>/<id-unidad>#apartado`; en Markdown, codifica la barra en la URL:

```md
[Ir a JDBC](?u=repositorios-informacion%2Fjdbc#resultset)
```

La URL de una unidad inexistente muestra la primera unidad disponible. Los identificadores de apartado explÃ­citos evitan que los enlaces de estudio cambien si reescribes los tÃ­tulos.

## Estructura en árbol de carpetas

Dentro de `contenido/<asignatura>/` puedes anidar carpetas a cualquier profundidad:

- Una carpeta con `unidad.md` es una **unidad**.
- Una carpeta sin `unidad.md` es un **grupo** (Teoría, Prácticas, un tema…). Un `_grupo.md` opcional, con `titulo:` (y `orden:` si hace falta), fija su nombre; sin él se deduce del nombre de la carpeta. Los grupos vacíos solo se muestran si tienen `_grupo.md`.
- El orden sale del prefijo numérico de la carpeta (`01-`, `02-`) o de `orden:` si existe.
- En `unidad.md` solo son obligatorios `titulo` y `resumen`. `id` se deduce de la ruta (sin prefijos numéricos, unida con guiones; nombres de carpeta en minúsculas, sin tildes) y `unidad` del prefijo. Si los pones en la cabecera, mandan ellos.
- Todos los demás archivos de la carpeta de la unidad (PDF, zip…) aparecen en «Archivos» de la barra lateral.
- Si una asignatura tiene grupos, `?u=<asignatura>` muestra su estructura completa; si es plana, abre la primera unidad.

Ejemplo: `contenido/software-estandares-web/`.
