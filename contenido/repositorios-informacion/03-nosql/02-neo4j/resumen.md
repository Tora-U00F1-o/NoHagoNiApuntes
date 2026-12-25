---
asignatura: Repositorios de Información
titulo: Neo4j y Cypher — resumen
resumen: Síntesis de Neo4j como BD de grafo de propiedades, despliegue local y AuraDB, Cypher (etiquetas, patrones, agregados con WITH, caminos, Cypher 5 vs 25), modificación y restricciones v5.0.
fuente: Repositorios - Neo4j.pdf
---

# Neo4j y Cypher: resumen

**Neo4j** es una base de datos de **grafo de propiedades** con **transacciones ACID**, modo servidor o inmerso (*embedded*), escalabilidad/alta disponibilidad en versión Enterprise (*Causal Clustering* con núcleo L/E y réplicas de lectura) y licencias Community (*Open Source*) y Enterprise. Se puede ejecutar localmente (`bin/neo4j console`, visor en `http://localhost:7474/browser`) o en la nube con **AuraDB**.

## Lenguajes, herramientas y versiones

- **Lenguajes:** **Cypher** (declarativo, basado en encaje de patrones), **OpenCypher** y **GQL** (estándar ISO 2024 con el que confluirá Cypher). **Gremlin** es procedimental (versiones antiguas) y **GraphQL** no es de grafos (sirve para APIs de consulta).
- **Herramientas:** visor web (`7474/browser`) y `cypher-shell.bat` (sustituyen al antiguo `webadmin` y API REST eliminada).
- **Cypher v2.0+ frente a v1.x:** nodos **siempre entre paréntesis** (`MATCH (n)`), etiquetas (`:Persona`), `START` eliminado (v3.2/v4.0), propiedades ausentes devuelven **`NULL`** (sin `?`/`!`) y `OPTIONAL MATCH` para relaciones opcionales.
- **Cypher 5 vs Cypher 25:** Cypher 5 está congelado en `2025.06`; Cypher 25 confluye con GQL (por omisión en `2026.02`) y añade **`REPEATABLE ELEMENTS`** (frente a *trail semantics* de Cypher 5), tipo `VECTOR`, `CASE WHEN / ELSE`, `{ }` para `UNION` y `NEXT`. Se fuerza con `CYPHER 5` / `CYPHER 25` o `ALTER DATABASE ... SET DEFAULT LANGUAGE`.

## Patrones esenciales de Cypher

| Tarea | Cláusula / patrón clave |
| --- | --- |
| **Etiquetas e índices** | Las etiquetas agrupan nodos (no son herencia `ES-UN` ni un atributo `tipo`); permiten `CREATE INDEX` |
| **Consultas básicas** | `MATCH` (`WHERE`), `OPTIONAL MATCH`, `RETURN` (`DISTINCT`, `AS`, `ORDER BY`, `SKIP`, `LIMIT`) |
| **Agregados y fases** | Sin `GROUP BY` (implícito); **`WITH`** permite filtrar sobre agregados (`HAVING`) y encadenar fases |
| **Diferencias (`EXCEPT`)** | `WHERE NOT EXISTS { (a)-[:DIRECTED]->(:Movie) }` |
| **Caminos y cierres** | `-[:T1\|T2*1..6]-` (sin flecha si alterna direcciones), `length(p)`, `shortestPath(...)` |
| **Ampliaciones** | `UNION`, `CALL`, `UNWIND`, `all`/`any`/`none`/`single`, `reduce`, `EXISTS`/`COUNT { ... }`, expresiones de etiqueta (`&`, `\|`, `!`, `%`), `elementId()`, `EXPLAIN`, APOC y Bloom |

## Modificación y restricciones de integridad (v5.0)

- **CRUD:** `CREATE` (mapas y creación múltiple), **`MERGE`** (sustituye a `CREATE UNIQUE`), `SET` (propiedades y etiquetas), `REMOVE` (propiedades y etiquetas) y `DELETE` (nodos y relaciones).
- **Restricciones opcionales (v5.0):** usan `CREATE CONSTRAINT <nombre> FOR ... REQUIRE ...` (y `SHOW CONSTRAINTS` / `DROP CONSTRAINT`):
  - **Unicidad:** `IS UNIQUE`.
  - **Propiedad obligatoria (nodo o relación):** `IS NOT NULL`.
  - **Clave de nodo compuesta (Enterprise):** `IS NODE KEY` (implica existencia obligatoria).
- La sintaxis antigua v3.0 empleaba `ON ... ASSERT ... EXISTS(...)`.

## Enlaces de estudio

- Apuntes completos: [Neo4j y Cypher](?u=repositorios-informacion%2Fnosql-neo4j)
- Apartados clave: [Introducción](?u=repositorios-informacion%2Fnosql-neo4j#introduccion-neo4j) · [Interacción y grafo p. 17](?u=repositorios-informacion%2Fnosql-neo4j#interaccion-shell-visor) · [Fundamentos de Cypher](?u=repositorios-informacion%2Fnosql-neo4j#cypher-fundamentos) · [22 consultas prácticas](?u=repositorios-informacion%2Fnosql-neo4j#consultas-cypher) · [Ampliación](?u=repositorios-informacion%2Fnosql-neo4j#cypher-ampliacion) · [Modificación y restricciones](?u=repositorios-informacion%2Fnosql-neo4j#modificacion-y-esquema) · [Evolución y anexo](?u=repositorios-informacion%2Fnosql-neo4j#evolucion-y-anexo)
- PDF original: [Repositorios - Neo4j.pdf](Repositorios%20-%20Neo4j.pdf) ([p. 2](Repositorios%20-%20Neo4j.pdf#page=2) · [p. 17](Repositorios%20-%20Neo4j.pdf#page=17) · [p. 22](Repositorios%20-%20Neo4j.pdf#page=22) · [p. 24](Repositorios%20-%20Neo4j.pdf#page=24) · [p. 34](Repositorios%20-%20Neo4j.pdf#page=34) · [p. 45](Repositorios%20-%20Neo4j.pdf#page=45) · [p. 47](Repositorios%20-%20Neo4j.pdf#page=47) · [p. 65](Repositorios%20-%20Neo4j.pdf#page=65))
- Unidad anterior: [Fundamentos de NoSQL](?u=repositorios-informacion%2Fnosql-fundamentos)
