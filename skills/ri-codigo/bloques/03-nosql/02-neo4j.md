---
bloque: 03-nosql
unidad: 02-neo4j
id_unidad: nosql-neo4j
fuente_pdf: Repositorios - Neo4j.pdf
paginas_revisadas: 1-71
estado: Activa
cargar_cuando: Escritura, revisión o refactorización de consultas Cypher, esquemas de grafo (etiquetas, índices, restricciones) y selección de versión de lenguaje en Neo4j
---

# Reglas de código — Neo4j y Cypher

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** gobernar la sintaxis, el modelado mediante etiquetas, las restricciones de integridad y las decisiones de compatibilidad Cypher 5 / Cypher 25 en proyectos con Neo4j.
- **Reglas críticas (máxima prioridad):** `NOSQL-N02-MUST-01` (nodos entre paréntesis), `NOSQL-N02-MUST-03` (etiquetas en vez de atributo `tipo` y no `ES-UN`), `NOSQL-N02-MUST-04` (restricciones v5.0 `FOR ... REQUIRE ...`), `NOSQL-N02-NO-01` (prohibido `START`), `NOSQL-N02-NO-03` (prohibido `CREATE UNIQUE`), `NOSQL-N02-NO-05` (prohibida sintaxis de restricciones v3.0 en Neo4j 5.x).
- **Dependencias con otras fichas:** ninguna (`01-fundamentos` es conceptual).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `NOSQL-N02-MUST-01` | Rodear siempre los nodos entre paréntesis en los patrones Cypher (p. ej. `MATCH (n) RETURN n`). | Consultas Cypher | Revisar que ningún patrón `MATCH`/`CREATE`/`MERGE` omita paréntesis alrededor de un nodo | `PDF p. 22`, `unidad.md#cypher-fundamentos` |
| `NOSQL-N02-MUST-02` | Usar `OPTIONAL MATCH` cuando una relación o subpatrón sea opcional en el resultado. | Consultas Cypher | Comprobar que las relaciones opcionales no se fuerzan con `MATCH` obligatorio | `PDF p. 22, 33`, `unidad.md#cypher-fundamentos` |
| `NOSQL-N02-MUST-03` | Clasificar e identificar conjuntos de nodos mediante etiquetas (`:Etiqueta`), sin sustituirlas por un atributo `tipo`/`__type__` ni usarlas como jerarquía de herencia `ES-UN`. | Modelo de grafo y consultas | Inspeccionar nodos y consultas: sin propiedades de tipo discriminador tipo `__type__` | `PDF p. 28, 32`, `unidad.md#cypher-fundamentos` |
| `NOSQL-N02-MUST-04` | Definir las restricciones de integridad en Neo4j 5.x con `CREATE CONSTRAINT <nombre> FOR ... REQUIRE ...` (y gestionarlas con `SHOW CONSTRAINTS` / `DROP CONSTRAINT <nombre>`). | Scripts de esquema / DDL | Verificar que cada `CREATE CONSTRAINT` incluye nombre, `FOR` y `REQUIRE` | `PDF p. 47–48`, `unidad.md#modificacion-y-esquema` |
| `NOSQL-N02-MUST-05` | Usar `WITH` para filtrar sobre resultados agregados o encadenar fases intermedias en una consulta. | Consultas Cypher con agregación | Confirmar que las condiciones sobre agregados (`count`, `avg`, etc.) se filtran tras `WITH ... WHERE` | `PDF p. 33, 38–39`, `unidad.md#consultas-cypher` |
| `NOSQL-N02-MUST-06` | Usar `elementId()` cuando se necesite un identificador único de nodo o relación dentro de la transacción. | Consultas Cypher | Confirmar el uso de `elementId(n)` en lugar de depender de índices antiguos | `PDF p. 45`, `unidad.md#cypher-ampliacion` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `NOSQL-N02-CONV-01` | Escribir `EXISTS` y `COUNT` como expresiones de subconsulta cuando se evalúe existencia o cardinalidad de patrones en predicados o proyecciones. | `EXISTS { (a)-[:DIRECTED]->(:Movie) }` | Consultas Cypher modernas | `PDF p. 45`, `unidad.md#cypher-ampliacion` |
| `NOSQL-N02-CONV-02` | Usar expresiones de etiqueta con `&`, `\|`, `!` y `%` para encajar combinaciones de etiquetas en `MATCH`, `WHERE` o `RETURN`. | `MATCH (n:A&B)` / `WHERE n:A&B` | Consultas Cypher modernas | `PDF p. 45`, `unidad.md#cypher-ampliacion` |
| `NOSQL-N02-CONV-03` | Usar `EXPLAIN` para inspeccionar el plan de ejecución y comprobar el efecto de los índices definidos. | `EXPLAIN MATCH (p:Person {name: 'Tom Hanks'}) RETURN p` | Diagnóstico de consultas | `PDF p. 44`, `unidad.md#cypher-ampliacion` |
| `NOSQL-N02-CONV-04` | En cierres transitivos que atraviesan aristas en ambos sentidos, omitir la flecha de dirección y combinar tipos con `\|` acotando saltos (`*n..m`). | `-[:ACTED_IN\|DIRECTED*1..6]-` | Consultas de caminos | `PDF p. 42`, `unidad.md#consultas-cypher` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `NOSQL-N02-NO-01` | Cláusula `START` e índices tradicionales `node:Indice(...)` / `node_auto_index`. | `START` quedó obsoleto en v2.0, se eliminó en v3.2 y los índices tradicionales se eliminaron en v4.0. | Usar etiquetas y `MATCH (n:Etiqueta {prop: valor})` (apoyado en índices de etiqueta). | `PDF p. 22, 27, 31–32, 53`, `unidad.md#cypher-fundamentos` |
| `NOSQL-N02-NO-02` | Sufijos `?` y `!` sobre propiedades (estilo v1.x). | Eliminados en v2.0; las propiedades inexistentes devuelven `NULL`. | Leer `n.propiedad` directamente y comprobar `IS NULL` / `IS NOT NULL`. | `PDF p. 22`, `unidad.md#cypher-fundamentos` |
| `NOSQL-N02-NO-03` | `CREATE UNIQUE`. | Sustituido por `MERGE` («create or replace» / encontrar o crear). | Usar `MERGE`. | `PDF p. 46`, `unidad.md#modificacion-y-esquema` |
| `NOSQL-N02-NO-04` | Tratar o usar `GraphQL` como lenguaje de consulta de grafos. | El PDF advierte explícitamente que GraphQL no es de grafos, sino una biblioteca para crear APIs de consulta. | Usar Cypher / OpenCypher / GQL para consultar el grafo. | `PDF p. 12`, `unidad.md#interaccion-shell-visor` |
| `NOSQL-N02-NO-05` | Sintaxis de restricciones v3.0 (`CREATE CONSTRAINT ON ... ASSERT ...` y `EXISTS(prop)`). | Corresponde a la sintaxis antigua (anexo p. 70–71), sustituida por `FOR ... REQUIRE ... IS NOT NULL` en Neo4j 5.x. | Usar sintaxis v5.0 (`NOSQL-N02-MUST-04`). | `PDF p. 47–48, 70–71`, `unidad.md#evolucion-y-anexo` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### `NOSQL-N02-NO-01` — Uso de `START` y nodos sin paréntesis

**PROHIBIDO (MAL):**

```cypher
START n = node:Actor(name = "Zoe Saldana")
MATCH n-->m
RETURN n, m
```

**OBLIGATORIO (BIEN):**

```cypher
MATCH (n:Actor {name: "Zoe Saldana"})-->(m)
RETURN n, m
```

#### `NOSQL-N02-NO-05` — Sintaxis heredada v3.0 de restricciones

**PROHIBIDO (MAL):**

```cypher
CREATE CONSTRAINT ON (persona:Persona)
ASSERT EXISTS(persona.DNI)
```

**OBLIGATORIO (BIEN):**

```cypher
CREATE CONSTRAINT DNI_mand
FOR (person:Person)
REQUIRE person.DNI IS NOT NULL
```

#### `NOSQL-N02-NO-03` — Uso de `CREATE UNIQUE`

**PROHIBIDO (MAL):**

```cypher
CREATE UNIQUE (p:Persona {nombre: 'Antonio'})
```

**OBLIGATORIO (BIEN):**

```cypher
MERGE (p:Persona {nombre: 'Antonio'})
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `NOSQL-N02-IF-01` | **SI** una consulta debe ejecutarse con una versión concreta entre Cypher 5 (congelado en `2025.06`) y Cypher 25 (por omisión en `2026.02`) | **ENTONCES** prefijar la consulta con `CYPHER 5` o `CYPHER 25`, o configurar la BD con `ALTER DATABASE <db> SET DEFAULT LANGUAGE ...`. | `PDF p. 23`, `unidad.md#cypher-fundamentos` |
| `NOSQL-N02-IF-02` | **SI** en Cypher 25 se necesita reutilizar relaciones al encajar un camino (frente a *trail semantics* de Cypher 5) | **ENTONCES** declarar explícitamente `REPEATABLE ELEMENTS` en la coincidencia de caminos. | `PDF p. 24`, `unidad.md#cypher-fundamentos` |
| `NOSQL-N02-IF-03` | **SI** una propiedad de un nodo o relación puede no existir | **ENTONCES** asumir que Cypher devuelve `NULL` y filtrarlo explícitamente (`IS NOT NULL`) cuando afecte a comparaciones u ordenaciones. | `PDF p. 22, 34`, `unidad.md#consultas-cypher` |
| `NOSQL-N02-IF-04` | **SI** se define una clave compuesta obligatoria y única de nodo (`IS NODE KEY`) | **ENTONCES** comprobar que el despliegue usa edición **Enterprise** (el PDF restringe `IS NODE KEY` a Enterprise). | `PDF p. 48, 71`, `unidad.md#modificacion-y-esquema` |

## 6. Contratos técnicos exactos

- **Arquitectura y capas:** No aplica en esta unidad (el PDF trata Neo4j como motor de grafos, no una arquitectura de capas Java).
- **Dependencias permitidas entre paquetes:** No aplica en esta unidad.
- **Dependencias prohibidas entre paquetes:** No aplica en esta unidad.
- **Firmas, constructores, visibilidad y tipos:** No aplica en esta unidad.
- **Restricciones / esquema opcional (Neo4j 5.x):**
  - `IS UNIQUE`: `CREATE CONSTRAINT <nombre> FOR (x:<Label>) REQUIRE x.<prop> IS UNIQUE`
  - `IS NOT NULL` (nodo): `CREATE CONSTRAINT <nombre> FOR (x:<Label>) REQUIRE x.<prop> IS NOT NULL`
  - `IS NOT NULL` (relación): `CREATE CONSTRAINT <nombre> FOR ()-[r:<TIPO>]-() REQUIRE r.<prop> IS NOT NULL`
  - `IS NODE KEY` (Enterprise): `CREATE CONSTRAINT <nombre> FOR (x:<Label>) REQUIRE (x.<p1>, x.<p2>) IS NODE KEY`
- **Identidad y relaciones:** toda relación se modela entre nodos y admite propiedades; `elementId()` devuelve un identificador único dentro de la transacción.
- **Consultas (Cypher):** orden `MATCH` (`WHERE`) → `OPTIONAL MATCH` (`WHERE`) → `RETURN` (`ORDER BY`, `SKIP`, `LIMIT`), con `WITH` entre fases.

## 7. Excepciones, transacciones y ciclo de vida

- **Delimitación de transacciones:** Neo4j soporta transacciones **ACID** (el PDF no detalla una API Java concreta para abrirlas/cerrarlas).
- **Manejo y propagación de excepciones:** No especificado en el PDF.
- **Gestión y cierre de recursos / estados:** al arrancar en local con `bin/neo4j console` se detiene con `Ctrl-C`; los cambios de formato de almacenamiento entre versiones mayores requieren `allow_store_upgrade=true` (v2), `dbms.allow_format_migration=true` (v3) o `dbms.allow_upgrade=true` (v4).

## 8. Límites, erratas y ambigüedades de la fuente

- El PDF incluye diapositivas históricas (p. 67–71) marcadas como anexo y advierte en p. 9 que Neo4j cambia con frecuencia de sintaxis; la referencia vigente del temario es **Neo4j 5.x / Cypher 5–25**.
- **Erratas detectadas en el PDF:** p. 24 y p. 65 escriben `REPETEABLE ELEMENTS` en lugar de `REPEATABLE ELEMENTS`; p. 42 escribe `Audrey Tatou` y erratas `;ACTS_IN` / `ACTED_IN)`; p. 61 escribe `Casual Clustering`; p. 63 escribe `Kubernettes`.
- La API REST y la consola REST aparecen marcadas como **eliminadas** (p. 11).

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

Antes de finalizar un cambio que afecte a esta ficha, verifica cada punto:

- [ ] `PASS / FAIL` — `NOSQL-N02-MUST-01`: todos los nodos en patrones Cypher van entre paréntesis.
- [ ] `PASS / FAIL` — `NOSQL-N02-MUST-02`: las relaciones opcionales usan `OPTIONAL MATCH`.
- [ ] `PASS / FAIL` — `NOSQL-N02-MUST-03`: se usan etiquetas en lugar de atributos `tipo`/`__type__`, sin modelar herencia `ES-UN`.
- [ ] `PASS / FAIL` — `NOSQL-N02-MUST-04`: todas las restricciones usan sintaxis v5.0 (`CREATE CONSTRAINT <nombre> FOR ... REQUIRE ...`).
- [ ] `PASS / FAIL` — `NOSQL-N02-MUST-05`: los filtros sobre agregados y fases intermedias usan `WITH`.
- [ ] `PASS / FAIL` — `NOSQL-N02-MUST-06`: se usa `elementId()` cuando se requiere un identificador único en transacción.
- [ ] `PASS / FAIL` — `NOSQL-N02-CONV-01`: se usan `EXISTS { ... }` y `COUNT { ... }` cuando procede.
- [ ] `PASS / FAIL` — `NOSQL-N02-CONV-02`: las combinaciones booleanas de etiquetas usan `&`, `|`, `!`, `%`.
- [ ] `PASS / FAIL` — `NOSQL-N02-CONV-03`: la verificación de uso de índices se hace con `EXPLAIN`.
- [ ] `PASS / FAIL` — `NOSQL-N02-CONV-04`: los cierres transitivos bidireccionales omiten flecha y acotan saltos.
- [ ] `PASS / FAIL` — `NOSQL-N02-NO-01`: ausencia total de `START` e índices `node:Indice(...)` / `node_auto_index`.
- [ ] `PASS / FAIL` — `NOSQL-N02-NO-02`: ausencia total de sufijos `?` y `!` sobre propiedades.
- [ ] `PASS / FAIL` — `NOSQL-N02-NO-03`: ausencia total de `CREATE UNIQUE`.
- [ ] `PASS / FAIL` — `NOSQL-N02-NO-04`: GraphQL no se usa ni se presenta como lenguaje de grafos.
- [ ] `PASS / FAIL` — `NOSQL-N02-NO-05`: ausencia total de sintaxis de restricciones v3.0 (`ON ... ASSERT EXISTS(...)`).
- [ ] `PASS / FAIL` — `NOSQL-N02-IF-01`: versión `CYPHER 5` / `CYPHER 25` explicitada si se requiere compatibilidad concreta (o `N/A`).
- [ ] `PASS / FAIL` — `NOSQL-N02-IF-02`: `REPEATABLE ELEMENTS` declarado si se requiere reutilizar relaciones en Cypher 25 (o `N/A`).
- [ ] `PASS / FAIL` — `NOSQL-N02-IF-03`: manejo explícito de `NULL` para propiedades opcionales (o `N/A`).
- [ ] `PASS / FAIL` — `NOSQL-N02-IF-04`: `IS NODE KEY` verificado contra edición Enterprise (o `N/A`).
