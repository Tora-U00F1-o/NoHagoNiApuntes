---
asignatura: Repositorios de Información
titulo: Neo4j y Cypher
resumen: Base de datos de grafos de propiedades Neo4j, instalación y AuraDB, herramientas de interacción, lenguaje declarativo Cypher (consultas, agregados, caminos, modificación y restricciones de integridad), Cypher 5 vs 25 y evolución histórica de Neo4j.
fuente: Repositorios - Neo4j.pdf
---

# Neo4j y Cypher

Esta unidad desarrolla la base de datos de grafos de propiedades **Neo4j** y su lenguaje declarativo **Cypher**: arquitectura y modos de despliegue (local y AuraDB), herramientas de interacción, sintaxis y evolución del lenguaje (v1.x → v2.0 → v5 → Cypher 25 / GQL), **etiquetas**, carga de grafos, una **batería práctica completa** con los 22 enunciados de consulta de las diapositivas sobre el grafo *Movies*, operaciones de modificación de datos, **restricciones de integridad** y el recorrido histórico de versiones de Neo4j.

[Abrir el documento original](Repositorios%20-%20Neo4j.pdf).

::: cifras
71 | diapositivas originales
22 | ejercicios de consulta Cypher resueltos (p. 34–43)
3 | tipos de restricciones de integridad (UNIQUE, NOT NULL, NODE KEY)
13 | saltos de versión documentados (v2.0 → 2025.x+)
:::

## Contenido {#contenido}

- [1. Introducción a Neo4j, modelo de datos, despliegue y recursos](#introduccion-neo4j)
- [2. Interacción con Neo4j, visores, shell y creación inicial del grafo](#interaccion-shell-visor)
- [3. Lenguaje Cypher: fundamentos, evolución (v1–v5/25), etiquetas y carga](#cypher-fundamentos)
- [4. Consultas prácticas en Cypher (batería completa sobre el grafo Movies)](#consultas-cypher)
- [5. Ampliación del lenguaje Cypher](#cypher-ampliacion)
- [6. Modificación de datos y restricciones de integridad](#modificacion-y-esquema)
- [7. Evolución histórica de Neo4j y anexo de sintaxis heredada](#evolucion-y-anexo)
- [Síntesis, cobertura y referencias](#sintesis)

## 1. Introducción a Neo4j, modelo de datos, despliegue y recursos {#introduccion-neo4j}

**Neo4j** (p. 2) es una base de datos de grafo nativa que ofrece **transacciones ACID**, lenguaje específico de manejo de datos y dos licencias: *Open Source* (**Community**) y comercial (**Enterprise**). [Ver diapositivas 1–10](Repositorios%20-%20Neo4j.pdf#page=1).

### 1.1. Características y arquitectura

- **Modelo de datos (p. 5):** **grafo de propiedades** (*property graph*), compuesto por nodos con etiquetas y propiedades clave-valor, unidos por relaciones dirigidas y tipadas que también admiten propiedades.
- **Modos de ejecución (p. 2):** como **servidor** independiente o **inmersa (*embedded*)** dentro de la propia aplicación Java.
- **Escalabilidad y alta disponibilidad (v. Enterprise, p. 2):**
  - Arquitectura clásica **Maestro / Esclavo** (con escrituras aceptadas también en esclavo).
  - **Causal Clustering** (desde v3.1): nodos **Núcleo** (*core*, lectura/escritura) y **Réplicas de lectura**.
- **Panel web** integrado para administración, consultas y visualización gráfica.

### 1.2. Instalación local y AuraDB (nube)

| Opción | Pasos esenciales según el PDF | Acceso / notas |
| --- | --- | --- |
| **Servidor local Community** (p. 7) | 1. Descargar desde [deployment-center](https://neo4j.com/deployment-center/) y descomprimir.<br>2. Revisar versión de Java, `JAVA_HOME` y `PATH` al `bin` de Java.<br>3. Arrancar desde shell: `bin/neo4j console` (v3+). | Entorno web: `http://localhost:7474`<br>Credenciales iniciales: `neo4j` / `neo4j`<br>Parar servidor: `Ctrl-C` |
| **AuraDB (nube gestionada)** (p. 8) | 1. Crear cuenta en [AuraDB](https://neo4j.com/product/auradb/).<br>2. Crear instancia gestionada (*new instance*).<br>3. Visualizar y consultar mediante **`>_Query`**. | Evita instalar Java y gestionar el servidor local |

### 1.3. Recursos y evolución constante

- **Recursos oficiales citados (p. 3–4):** documentación (`http://neo4j.com/docs`), AuraDB (`http://console.neo4j.io/`), libros gratuitos (*Graph Databases for Dummies*, *Graph Databases*, *Graph Algorithms* en `http://neo4j.com/books/`), curso *Fundamentos de Neo4j* y **GraphAcademy**, lista de vídeos *Intro to Graph Databases* y etiqueta `neo4j` en StackOverflow. *(La consola interactiva `console.neo4j.org` y el `sandbox` de 3 días figuran en el PDF como eliminados.)*
- **Ámbitos de aplicación (p. 6):** referencias a *Graph All the Things* y casos de uso empresariales.
- **Versiones (p. 9–10):** Neo4j es un producto en **evolución constante** —mejoras y cambios de funcionalidad, **cambios de sintaxis del lenguaje**, obsolescencia de características y cambios en el formato de almacenamiento— con la línea `1.9.x > 2.x.x > 3.x.x > 4.x.x > 5.x.x > 202x.x.x` (citando notas de lanzamiento hasta `2026.10.0`).

## 2. Interacción con Neo4j, visores, shell y creación inicial del grafo {#interaccion-shell-visor}

Las diapositivas (p. 11–19) repasan las vías de interacción con el SGBD y los lenguajes de datos. [Ver diapositivas 11–19](Repositorios%20-%20Neo4j.pdf#page=11).

### 2.1. Vías de interacción y lenguajes

- **Interfaces (p. 11):**
  - **API de lenguaje (Java)** para recorrido de grafos.
  - **Consola / shell:** `neo4j-shell.bat` (activable en `neo4j.conf`) y **`cypher-shell.bat`** (solo Cypher, p. 16).
  - *API REST y consola REST:* marcadas como **eliminadas** en el PDF.
- **Lenguajes de manejo de datos (p. 12):**
  - **Cypher:** lenguaje declarativo (inicialmente propietario de Neo4j).
  - **OpenCypher:** iniciativa abierta basada en Cypher.
  - **GQL:** estándar **ISO 2024** con el que **confluirá Cypher**.
  - **Otros:** **Gremlin** (en versiones anteriores, instalable; lenguaje estándar procedimental de recorrido de grafos) y **GraphQL** *(aclaración expresa del PDF: **NO es un lenguaje de grafos**, sino una biblioteca para crear APIs de consulta)*.

### 2.2. Visores y comandos del shell clásico

- **Panel `webadmin` «clásico» (pre v3, p. 13–15):** `http://localhost:7474/webadmin/`, con *Data Browser* (`+Node`, `+Relationship`, modo texto/gráfico), consola (shell, Gremlin, REST), gestión escasa de índices antiguos y estadísticas.
- **Visor «nuevo» (v2.0 → 3.x+, p. 19):** `http://127.0.0.1:7474/browser`, con editor de consultas, visualización interactiva de grafos y minitutoriales.
- **Comandos del shell clásico (p. 16):** `help`, `man`, `cd` (navega por el grafo por `id`), `mknode`, `mkrel`, `ls` (muestra el elemento actual), `set`, `rm` (establece o elimina una propiedad), `rmnode`, `rmrel`.

![Grafo de ejemplo manuscrito con Antonio, Javier, Elisa y el perro Toby](figuras/pagina-017-grafo-ejemplo-personas-perro.png)

*Figura 1. Grafo de ejemplo con etiquetas (`Persona`, `Malvado`, `Perro`), propiedades en nodos y propiedades en relaciones (página real 17). [Ver figura en el PDF](Repositorios%20-%20Neo4j.pdf#page=17).*

> **Nota sobre la figura 1 (p. 17):** la relación `CASADO_CON` entre `Antonio` y `Elisa` está dibujada sin punta de flecha por ser simétrica en el dominio; en Neo4j **toda relación se almacena siempre dirigida** (puedes consultarla luego sin flecha para tratarla como no dirigida). Además, los tipos con guion o punto (`ES-AMIGO`, `fecha.c`) requieren comillas invertidas en Cypher (`` `ES-AMIGO` ``) o sustituirse por guion bajo (`ES_AMIGO`, `fecha_c`).

::: ejemplo Ejemplo didáctico · Crear el grafo de la p. 17 en Cypher (`CREATE`)
El PDF (p. 17) indica que a partir de ese punto se trabaja directamente con `CREATE` en Cypher. Así se construye exactamente el grafo de la figura 1:

```cypher title="Creación completa del grafo de la figura 1" origen="ejemplo didáctico"
CREATE (antonio:Persona {nombre: 'Antonio', edad: 49})
CREATE (javier:Persona:Malvado {nombre: 'Javier', altura: 1.7})
CREATE (elisa:Persona {nombre: 'Elisa', edad: 49, peso: 60})
CREATE (toby:Perro {nombre: 'Toby', raza: 'Caniche', peso: 50})
CREATE (antonio)-[:ES_AMIGO {desde: 1999}]->(javier)
CREATE (javier)-[:ES_AMIGO {desde: 1999, motivo: 'interés'}]->(antonio)
CREATE (antonio)-[:CASADO_CON {fecha_c: 1999}]->(elisa)
CREATE (javier)-[:ODIA]->(elisa)
CREATE (javier)-[:ODIA {cuanto: 'mucho'}]->(toby);

// Comprobación visual de todo el grafo creado
MATCH (n)-[r]->(m)
RETURN n, r, m;
```

**Equivalencia rápida frente al shell clásico (p. 16):** donde antes hacías `mknode`, `set nombre "Antonio"`, `mkrel -t ES_AMIGO ...`, `cd <id>` y `ls`, ahora un único script declarativo `CREATE` crea todo el subgrafo en una sola transacción.
:::

## 3. Lenguaje Cypher: fundamentos, evolución (v1–v5/25), etiquetas y carga {#cypher-fundamentos}

**Cypher** (p. 20–21) es un lenguaje **declarativo** basado en el **encaje de patrones (caminos)** en el grafo a partir de unos nodos iniciales (estilo parcialmente similar a SparQL), con cláusulas de estilo **SQL** y operaciones funcionales sobre **colecciones**. Maneja variables ligadas/libres y expresiones regulares. [Ver diapositivas 20–33](Repositorios%20-%20Neo4j.pdf#page=20).

> **Consejo práctico del visor (p. 21):** pulsa `Shift+Enter` para introducir un salto de línea sin ejecutar la consulta, y escribe `:help cypher` para abrir la ayuda integrada.

### 3.1. Cambios principales entre versiones (v1.0 → v2.0 y Cypher 5 vs Cypher 25)

| Evolución v1.0 → v2.0 (p. 22) | Qué cambió |
| --- | --- |
| **Etiquetas** | Se introducen las etiquetas (`:Persona`) |
| **Nodos entre paréntesis** | **Obligatorio** desde v2.0: `MATCH (n) RETURN n` |
| **`START` opcional** | Queda obsoleto en v2.0 y se **elimina en v3.2** (índices antiguos eliminados en v4.0) |
| **`CREATE` estilo nodo** | `CREATE (pepe {nombre: "Pepe"})` |
| **Propiedades inexistentes** | Devuelven **`NULL`** (desaparecen `?` y `!` de v1.x) |
| **`OPTIONAL MATCH`** | Para relaciones opcionales (análogo a `LEFT JOIN`) |

En versiones recientes (p. 23–24) coexisten **Cypher 5** (congelado en `2025.06`) y **Cypher 25** (en evolución por la confluencia con GQL, con posibles roturas de consultas, y lenguaje por omisión en `2026.02`):

```cypher title="Seleccionar explícitamente la versión de Cypher (p. 23)" origen="diapositiva 23"
CYPHER 5 <consulta>
CYPHER 25 <consulta>
ALTER DATABASE <db> SET DEFAULT LANGUAGE ...
```

| Novedad de Cypher 25 (p. 24) | Descripción |
| --- | --- |
| **`REPEATABLE ELEMENTS`** | Permite reutilizar tanto nodos como relaciones en el encaje de caminos (en **Cypher 5** rige *trail semantics*: se pueden reutilizar nodos, **no** relaciones) |
| **Tipo `VECTOR`** | Nuevo tipo de datos vectorial |
| **Condicionales `CASE WHEN / ELSE`** | Control condicional mejorado (también elementos tipo GQL en p. 65) |
| **`{ }` para consultas compuestas** | Delimitación de bloques en `UNION` |
| **`NEXT`** | Encadenamiento de etapas (un `WITH` más flexible) |

::: aviso Errata tipográfica en el PDF (p. 24 y p. 65)
En las [páginas 24](Repositorios%20-%20Neo4j.pdf#page=24) y [65](Repositorios%20-%20Neo4j.pdf#page=65) aparece escrito `REPETEABLE ELEMENTS` (la grafía correcta en inglés y en la sintaxis de Cypher 25 es **`REPEATABLE ELEMENTS`**).
:::

### 3.2. Estructura de una consulta Cypher y notación de caminos

```cypher title="Estructura principal de Cypher" origen="diapositiva 25"
MATCH p = (n)-->(i)<-[r:COMPRA | PIDE]-(m),
      q = (n)-[s]-(m)
WHERE n.edad > 18 AND m.edad < 65
  AND NOT ((n)-[:ODIA]->(i))
RETURN n.edad, i, m, length(nodes(p)), r.fecha, type(s)
```

> **Orden completo de cláusulas (p. 33):** `[START]` → `MATCH` (`WHERE`) → `OPTIONAL MATCH` (`WHERE`) → `RETURN` (`ORDER BY`, `SKIP`, `LIMIT`), y `WITH` para encadenar fases intermedias.

| Patrón Cypher (p. 25–26) | Significado |
| --- | --- |
| `(n)` | Cualquier nodo, ligado a la variable `n` |
| `(n:Persona)` | Nodo con etiqueta `Persona` |
| `(n:Actor {name: "Zoe Saldana"})` | Nodo con etiqueta `Actor` y propiedad `name` |
| `(n)-->(m)` | Relación saliente de `n` hacia `m` (cualquier tipo) |
| `(n)<--(m)` | Relación entrante hacia `n` desde `m` |
| `(n)--(m)` | Relación entre `n` y `m` en **cualquier sentido** |
| `(n)-[r:COMPRA\|PIDE]->(m)` | Relación saliente de tipo `COMPRA` **o** `PIDE`, ligada a `r` |
| `(n)-[:ACTED_IN*1..3]-(m)` | Camino de longitud variable entre 1 y 3 saltos |
| `p = (n)-...-(m)` | Asigna el **camino** completo a la variable `p` |

### 3.3. Etiquetas (*labels*) frente a índices tradicionales y `__type__`

Las **etiquetas** (v2.0, p. 27–28, 31–32) agrupan nodos en conjuntos (p. ej. `antonio:Persona`):

- Sirven para **modelado, clasificación e identificación**.
- **NO** expresan herencia `ES-UN` ni sustituyen un atributo de negocio arbitrario (evitan el antiguo atributo `"tipo"` o `n.__type__`).
- Hacen **innecesario `START`** y sustituyen el nodo de referencia etiquetando nodos especiales.
- Permiten **indexación basada en etiquetas** (ejemplo de la p. 28 en sintaxis histórica: `CREATE INDEX ON :Persona(nombre)`; en Neo4j 4.2+/5.x se escribe `CREATE INDEX persona_nombre FOR (p:Persona) ON (p.nombre)`).

```cypher title="Sustitución de índices antiguos y migración desde __type__" origen="diapositivas 31–32"
// Estilo antiguo v1.x (obsoleto / eliminado en v4.0)
START n = node:Actor(name = "Zoe Saldana")
START n = node:node_auto_index(name = "Zoe Saldana")

// Migración desde propiedad __type__ añadiendo etiquetas con SET
MATCH (n)
WHERE n.__type__ = "org.neo4j.cineasts.domain.Actor"
SET n:Actor

// Consulta moderna con etiqueta
MATCH (n:Actor)
WHERE n.name = "Zoe Saldana"
RETURN n

// Forma equivalente con mapa de propiedades inline
MATCH (n:Actor {name: "Zoe Saldana"})
RETURN n
```

### 3.4. Carga, actualización y visualización de un grafo (p. 29–30)

- **Script Cypher:** p. ej. el grafo de ejemplo **Movies** integrado en el visor.
- **Reemplazar el directorio de almacenamiento:** `data/graph.db` (v2), `data/databases/graph.db` (v3) o `data/databases/neo4j` (v4).
- **Volcado/carga (v4.x):** `neo4j-admin dump` / `neo4j-admin load`.
- **Carga masiva:** `LOAD CSV` (desde v2.2).
- **Actualización de formato de almacén (p. 30):** `allow_store_upgrade=true` en `neo4j.properties` (v2), `dbms.allow_format_migration=true` en `neo4j.conf` (v3) o `dbms.allow_upgrade=true` (v4).

::: ejemplo Ejemplo didáctico · `OPTIONAL MATCH`, `NULL` y Cypher 5 vs Cypher 25
**1. `OPTIONAL MATCH` y propiedades inexistentes (`NULL`) sobre el grafo de la p. 17:**

```cypher title="Todas las personas y, opcionalmente, a quién odian" origen="ejemplo didáctico"
MATCH (p:Persona)
OPTIONAL MATCH (p)-[:ODIA]->(victima)
RETURN p.nombre, p.edad, p.altura, victima.nombre AS odia_a;
```

- `Antonio` no tiene relación `:ODIA`, pero aparece igualmente con `odia_a = null` (y `altura = null`).
- `Javier` no tiene `edad` (`null`) y aparece dos veces (`Elisa` y `Toby`).
- `Elisa` aparece con `altura = null` y `odia_a = null`.

**2. Diferencia entre *trail semantics* (Cypher 5) y `REPEATABLE ELEMENTS` (Cypher 25) (p. 24):**

Supón un ciclo de 3 nodos `(a)-[:R]->(b)-[:R]->(c)-[:R]->(a)` y buscas un camino de 4 saltos `(a)-[:R*4]->(x)`:
- En **Cypher 5** (*trail semantics*): **no** se puede repetir ninguna relación, así que el camino se detiene tras 3 saltos y **no devuelve resultados**.
- En **Cypher 25** con `MATCH REPEATABLE ELEMENTS p = (a)-[:R*4]->(x)`: se permite reutilizar relaciones, de modo que puede dar la vuelta y llegar a `b` tras 4 saltos.

**3. Sintaxis `NEXT` en Cypher 25 (p. 24):**

```cypher title="Encadenamiento de fases con NEXT (Cypher 25)" origen="ejemplo didáctico"
CYPHER 25
MATCH (m:Movie)<-[:ACTED_IN]-(a:Person)
RETURN m, count(a) AS total
NEXT
WHERE total > 6
RETURN m.title, total
ORDER BY total DESC;
```
:::

## 4. Consultas prácticas en Cypher (batería completa sobre el grafo *Movies*) {#consultas-cypher}

Las diapositivas **34 a 43** proponen 22 enunciados de consulta sobre el grafo de ejemplo **Movies** del visor (dejando en blanco las líneas de solución para resolverlas en clase). [Ver diapositivas 34–43](Repositorios%20-%20Neo4j.pdf#page=34).

> **Esquema del grafo *Movies* usado en los ejercicios:**
> - Nodos: `(:Person {name, born})`, `(:Movie {title, released, tagline})`
> - Relaciones: `[:ACTED_IN {roles}]`, `[:DIRECTED]`, `[:PRODUCED]`, `[:WROTE]`, `[:REVIEWED]`, `[:FOLLOWS]`

### 4.1. Consultas básicas, `WHERE`, `NULL`, `ORDER BY` y `LIMIT` (p. 34)

::: ejemplo Ejemplo didáctico · Ejercicios 1–4 (p. 34)
```cypher title="1. Todas las personas" origen="ejemplo didáctico"
MATCH (p:Person)
RETURN p;
```

```cypher title="2. Personas nacidas después de 1998" origen="ejemplo didáctico"
MATCH (p:Person)
WHERE p.born > 1998
RETURN p;
```

```cypher title="3. Nombre y fecha de nacimiento (ojo con NULL)" origen="ejemplo didáctico"
// Si falta la propiedad 'born', p.born devuelve NULL.
// Para excluir personas sin año de nacimiento:
MATCH (p:Person)
WHERE p.born IS NOT NULL
RETURN p.name, p.born;
```

```cypher title="4. Ordenar por fecha descendente y limitar resultados" origen="ejemplo didáctico"
MATCH (p:Person)
WHERE p.born IS NOT NULL
RETURN p.name, p.born
ORDER BY p.born DESC
LIMIT 10;
```

**Ojo con los `NULL` en `ORDER BY`:** en Cypher, los valores `NULL` se colocan al **principio** al ordenar con `DESC` (y al final con `ASC`). Si no filtras `IS NOT NULL`, los primeros resultados de `ORDER BY p.born DESC LIMIT 10` serían personas sin fecha.
:::

### 4.2. Enlaces simples, `DISTINCT` y propiedades de relaciones (p. 35)

::: ejemplo Ejemplo didáctico · Ejercicios 5–7 (p. 35)
```cypher title="5. Actores (personas con :ACTED_IN en una película)" origen="ejemplo didáctico"
MATCH (p:Person)-[:ACTED_IN]->(:Movie)
RETURN p.name;
```

```cypher title="6. Eliminar resultados repetidos (DISTINCT)" origen="ejemplo didáctico"
// Un actor aparece una vez por película; DISTINCT elimina duplicados.
MATCH (p:Person)-[:ACTED_IN]->(:Movie)
RETURN DISTINCT p.name
ORDER BY p.name;
```

```cypher title="7. Actor, título, papeles (propiedad de relación) y relación r" origen="ejemplo didáctico"
MATCH (p:Person)-[r:ACTED_IN]->(m:Movie)
RETURN p.name, m.title, r.roles, r;
```
:::

### 4.3. Enlaces múltiples, reflexivos y coactores (p. 36)

::: ejemplo Ejemplo didáctico · Ejercicios 8–10 (p. 36)
```cypher title="8. Actores de películas con título que empieza por T y director con nombre por T" origen="ejemplo didáctico"
MATCH (a:Person)-[:ACTED_IN]->(m:Movie)<-[:DIRECTED]-(d:Person)
WHERE m.title STARTS WITH 'T' AND d.name STARTS WITH 'T'
RETURN DISTINCT a.name, m.title, d.name;

// Alternativa con expresión regular (p. 20):
// WHERE m.title =~ 'T.*' AND d.name =~ 'T.*'
```

```cypher title="9. Actores que actúan en películas que ellos mismos dirigen (alias con AS)" origen="ejemplo didáctico"
MATCH (p:Person)-[:ACTED_IN]->(m:Movie)<-[:DIRECTED]-(p)
RETURN p.name AS actor_y_director, m.title AS pelicula;
```

```cypher title="10. Parejas de actores que coincidieron en películas dirigidas por Clint Eastwood" origen="ejemplo didáctico"
MATCH (a1:Person)-[:ACTED_IN]->(m:Movie)<-[:ACTED_IN]-(a2:Person),
      (d:Person {name: 'Clint Eastwood'})-[:DIRECTED]->(m)
WHERE a1.name < a2.name
RETURN a1.name AS actor1, a2.name AS actor2, m.title AS pelicula;
```

**Por qué `a1.name < a2.name`:** evita que un actor salga emparejado consigo mismo (`(A, A)`) y evita que cada pareja salga duplicada en orden inverso (`(A, B)` y `(B, A)`). Si pudiera haber homónimos, usa `elementId(a1) < elementId(a2)` (p. 45).
:::

### 4.4. Funciones de agregación y agrupación implícita (p. 37)

En Cypher **no existe `GROUP BY`**: las columnas que no están dentro de una función de agregación (`count`, `avg`, `sum`, `min`, `max`, `collect`) actúan automáticamente como clave de agrupación.

::: ejemplo Ejemplo didáctico · Ejercicios 11–13 (p. 37)
```cypher title="11. Número total de actores nacidos antes de 1968" origen="ejemplo didáctico"
// DISTINCT es clave para contar personas únicas y no participaciones en películas.
MATCH (a:Person)-[:ACTED_IN]->(:Movie)
WHERE a.born < 1968
RETURN count(DISTINCT a) AS total_actores;
```

```cypher title="12. Número de actores nacidos en cada año" origen="ejemplo didáctico"
MATCH (a:Person)-[:ACTED_IN]->(:Movie)
WHERE a.born IS NOT NULL
RETURN a.born AS anio, count(DISTINCT a) AS num_actores
ORDER BY anio;
```

```cypher title="13. Películas posteriores a 1999: título, número de actores y año medio de nacimiento" origen="ejemplo didáctico"
MATCH (a:Person)-[:ACTED_IN]->(m:Movie)
WHERE m.released > 1999
RETURN m.title AS pelicula,
       count(a) AS num_actores,
       avg(a.born) AS anio_medio_nacimiento
ORDER BY m.title;
```

*(Matiz sobre el enunciado literal de p. 37: «número medio de actores de cada película» para cada película individual equivale a su `count(a)`; la media global de actores entre todas las películas se resuelve en el ejercicio 16 de p. 39.)*
:::

### 4.5. Listas con `collect()` y filtrado sobre agregados con `WITH` (p. 38)

::: ejemplo Ejemplo didáctico · Ejercicios 14–15 (p. 38)
```cypher title="14. Películas y lista de sus actores con collect()" origen="ejemplo didáctico"
MATCH (a:Person)-[:ACTED_IN]->(m:Movie)
RETURN m.title AS pelicula, collect(a.name) AS reparto
ORDER BY m.title;
```

```cypher title="15. Películas con más de 6 actores (WITH equivale a HAVING en SQL)" origen="ejemplo didáctico"
MATCH (a:Person)-[:ACTED_IN]->(m:Movie)
WITH m, count(a) AS num_actores
WHERE num_actores > 6
RETURN m.title AS pelicula, num_actores
ORDER BY num_actores DESC;
```
:::

### 4.6. Agregados sobre agregados encadenando `WITH` (p. 39)

::: ejemplo Ejemplo didáctico · Ejercicios 16–17 (p. 39)
```cypher title="16. Número medio de actores por película entre todas las películas" origen="ejemplo didáctico"
MATCH (m:Movie)<-[:ACTED_IN]-(a:Person)
WITH m, count(a) AS num_actores
RETURN avg(num_actores) AS media_actores_por_pelicula;
```

```cypher title="17. Películas cuyo total de actores supera la media global" origen="ejemplo didáctico"
// Etapa 1: contar actores por película
MATCH (m:Movie)<-[:ACTED_IN]-(a:Person)
WITH m, count(a) AS num_actores
// Etapa 2: calcular la media conservando cada película en una lista
WITH avg(num_actores) AS media,
     collect({pelicula: m.title, num: num_actores}) AS peliculas
// Etapa 3: desplegar la lista con UNWIND y filtrar
UNWIND peliculas AS p
WITH p, media
WHERE p.num > media
RETURN p.pelicula AS pelicula, p.num AS num_actores, media
ORDER BY num_actores DESC;
```
:::

### 4.7. Diferencias (`EXCEPT` en SQL) y productos cartesianos (p. 40–41)

::: ejemplo Ejemplo didáctico · Ejercicios 18–19 (p. 40–41)
```cypher title="18. Actores nacidos después de 1980 que NO han dirigido ninguna película (p. 40)" origen="ejemplo didáctico"
// Sintaxis recomendada (Cypher 5+): NOT EXISTS { ... }
MATCH (a:Person)-[:ACTED_IN]->(:Movie)
WHERE a.born > 1980
  AND NOT EXISTS { (a)-[:DIRECTED]->(:Movie) }
RETURN DISTINCT a.name, a.born;

// Forma clásica equivalente en versiones anteriores:
// WHERE a.born > 1980 AND NOT (a)-[:DIRECTED]->(:Movie)
```

```cypher title="19. Parejas de directores con películas estrenadas el mismo año (p. 41)" origen="ejemplo didáctico"
// Dos patrones desconectados en MATCH producen un producto cartesiano:
MATCH (d1:Person)-[:DIRECTED]->(m1:Movie),
      (d2:Person)-[:DIRECTED]->(m2:Movie)
WHERE m1.released = m2.released
  AND d1.name < d2.name
RETURN DISTINCT d1.name AS director1,
                d2.name AS director2,
                m1.released AS anio
ORDER BY anio, director1, director2;
```
:::

### 4.8. Cierres transitivos (`*`, `*n..m`) y camino más corto (p. 42–43)

En el cierre transitivo de colaboración entre personas, unas aristas salen (`ACTED_IN`, `DIRECTED`) y otras entran hacia la persona siguiente, por lo que **la relación en el `MATCH` va sin flecha** y combina ambos tipos con **`|`**.

::: aviso Erratas tipográficas en la diapositiva 42
En la [página 42](Repositorios%20-%20Neo4j.pdf#page=42) se escribe `Audrey Tatou` (el nombre correcto en el grafo *Movies* es **`Audrey Tautou`**), y en el patrón ilustrativo aparecen `;ACTS_IN` y `ACTED_IN)` con erratas de puntuación (`:` y `]` en vez de `;` y `)`).
:::

::: ejemplo Ejemplo didáctico · Ejercicios 20–22 (p. 42–43)
```cypher title="20. Personas con relación de trabajo directa o indirecta con Audrey Tautou (p. 42)" origen="ejemplo didáctico"
// Acotamos *2..6 (saltos pares: persona-película-persona) para evitar explosión combinatoria.
MATCH (audrey:Person {name: 'Audrey Tautou'})-[:ACTED_IN|DIRECTED*2..6]-(otra:Person)
WHERE otra <> audrey
RETURN DISTINCT otra.name;
```

```cypher title="21. Número de saltos y longitud del camino hasta un destino concreto (p. 42)" origen="ejemplo didáctico"
// Restringimos a Tom Hanks y devolvemos el objeto camino 'p' para verlo en el visor.
MATCH p = (audrey:Person {name: 'Audrey Tautou'})-[:ACTED_IN|DIRECTED*1..6]-(destino:Person {name: 'Tom Hanks'})
RETURN p, length(p) AS num_saltos
ORDER BY num_saltos
LIMIT 5;
```

```cypher title="22. Camino más corto entre Kevin Bacon y Paul Bettany (máx. 6 saltos, p. 43)" origen="ejemplo didáctico"
MATCH p = shortestPath(
  (p1:Person {name: 'Kevin Bacon'})-[:ACTED_IN|DIRECTED*..6]-(p2:Person {name: 'Paul Bettany'})
)
RETURN p, length(p) AS longitud;

// Si hubiera varios caminos empatados a longitud mínima:
// allShortestPaths((p1)-[:ACTED_IN|DIRECTED*..6]-(p2))
```
:::

## 5. Ampliación del lenguaje Cypher {#cypher-ampliacion}

Las diapositivas 44–45 resumen extensiones muy útiles de Cypher y del ecosistema Neo4j. [Ver diapositivas 44–45](Repositorios%20-%20Neo4j.pdf#page=44).

- **`UNION`** (y `UNION ALL`): combina resultados de consultas con las mismas columnas.
- **`CALL`:** invocación a procedimientos de usuario / integrados.
- **Listas:**
  - **`UNWIND`:** despliega una lista en filas individuales.
  - **Predicados:** `all`, `any`, `none`, `single` (`(x IN lista WHERE P)`).
  - **Expresiones:** `filter`, `extract`, `reduce` *(en Cypher moderno `filter`/`extract` se sustituyeron por comprensiones de lista `[x IN lista WHERE P | expr]`)*.
- **`EXPLAIN`:** visualiza el plan de acceso/ejecución (sin ejecutar la consulta) para comprobar la diferencia con índices definidos vs no definidos.
- **Ecosistema:** **APOC** (biblioteca de procedimientos), **Bloom** (visualización y exploración) y **biblioteca de algoritmos de ciencia de datos de grafos**.
- **Subconsultas expresivas (p. 45):** `EXISTS { MATCH ... WHERE ... }` y `COUNT { MATCH ... WHERE ... }`.
- **Expresiones de etiqueta (p. 45):**
  - En nodos: `MATCH (n:A&B)` con operadores **`&`**, **`|`**, **`!`**, **`%`** (*wildcard*; `&` equivale al antiguo `:`).
  - Booleanas en `WHERE` o `RETURN`: `WHERE n:A&B` / `RETURN n:A&B`.
- **`elementId()` (p. 45):** devuelve un identificador único del elemento dentro de la transacción.

::: ejemplo Ejemplo didáctico · `UNION`, listas, `COUNT {}`, expresiones de etiqueta y `EXPLAIN`
```cypher title="UNION: personas que actúan o dirigen" origen="ejemplo didáctico"
MATCH (p:Person)-[:ACTED_IN]->(:Movie) RETURN p.name AS persona, 'Actor' AS rol
UNION
MATCH (p:Person)-[:DIRECTED]->(:Movie) RETURN p.name AS persona, 'Director' AS rol;
```

```cypher title="UNWIND, predicados y reduce sobre listas" origen="ejemplo didáctico"
// Desplegar los roles interpretados en cada película
MATCH (a:Person)-[r:ACTED_IN]->(m:Movie)
UNWIND r.roles AS papel
RETURN a.name, m.title, papel
LIMIT 15;

// Predicado any(): actores que interpretaron algún papel que contiene 'Neo'
MATCH (a:Person)-[r:ACTED_IN]->(m:Movie)
WHERE any(papel IN r.roles WHERE papel CONTAINS 'Neo')
RETURN a.name, m.title, r.roles;

// reduce(): calcular el total de años acumulados sumando edades en una lista
WITH [49, 44, 30] AS edades
RETURN reduce(acc = 0, e IN edades | acc + e) AS suma_edades;
```

```cypher title="EXISTS y COUNT como expresiones + expresiones de etiqueta + elementId()" origen="ejemplo didáctico"
// Películas con más de 3 actores usando COUNT { ... }
MATCH (m:Movie)
WHERE COUNT { (m)<-[:ACTED_IN]-() } > 3
RETURN m.title, COUNT { (m)<-[:ACTED_IN]-() } AS num_actores;

// Expresiones de etiqueta sobre el grafo de la p. 17
MATCH (n:Persona&Malvado)
RETURN n.nombre, elementId(n) AS id_tx;

MATCH (n:Persona&!Malvado)
RETURN n.nombre, n:Malvado AS es_malvado;
```

```cypher title="Inspeccionar el plan de ejecución con EXPLAIN" origen="ejemplo didáctico"
EXPLAIN
MATCH (p:Person {name: 'Tom Hanks'})
RETURN p;
// Sin índice: verás NodeByLabelScan + Filter.
// Con índice sobre :Person(name): verás NodeIndexSeek.
```
:::

## 6. Modificación de datos y restricciones de integridad {#modificacion-y-esquema}

### 6.1. Cláusulas de modificación (p. 46)

| Cláusula | Qué hace | Matiz importante |
| --- | --- | --- |
| **`CREATE`** | Crea nodos y relaciones usando mapas `{propiedad: "valor"}` (permite creación múltiple) | Siempre crea nuevos elementos aunque ya existan |
| **`MERGE`** | Sustituye a `CREATE UNIQUE` (*«create or replace»* / encuentra o crea) | Si existe un patrón coincidente lo reutiliza; si no, lo crea |
| **`SET`** | Establece/actualiza **propiedades** y añade **etiquetas** | También `ON CREATE SET` / `ON MATCH SET` tras `MERGE` |
| **`REMOVE`** | Elimina **propiedades** y **etiquetas** | No borra nodos ni relaciones |
| **`DELETE`** | Elimina **nodos** y **relaciones** | No se puede borrar un nodo que aún tiene relaciones (borrar antes sus relaciones o usar `DETACH DELETE`) |

### 6.2. Restricciones de integridad (sintaxis v5.0, p. 47–48)

Aunque Neo4j tiene esquema flexible, permite definir **esquema opcional** mediante restricciones (`CREATE / DROP CONSTRAINT` y `SHOW CONSTRAINTS`):

```cypher title="Restricciones de integridad en sintaxis v5.0" origen="diapositivas 47–48"
// 1. Unicidad (usa etiquetas)
CREATE CONSTRAINT DNI_key
FOR (person:Person)
REQUIRE person.DNI IS UNIQUE

// Listar y borrar restricciones
SHOW CONSTRAINTS
DROP CONSTRAINT DNI_key

// 2. Propiedad obligatoria en nodo (IS NOT NULL)
CREATE CONSTRAINT DNI_mand
FOR (person:Person)
REQUIRE person.DNI IS NOT NULL

// 3. Propiedad obligatoria en relación (IS NOT NULL)
CREATE CONSTRAINT motivation_mand
FOR ()-[hates:HATES]-()
REQUIRE hates.motivation IS NOT NULL

// 4. Clave de nodos compuesta (Enterprise; implica existencia obligatoria)
CREATE CONSTRAINT Alt_Key
FOR (person:Person)
REQUIRE (person.surname, person.year)
IS NODE KEY
```

::: ejemplo Ejemplo didáctico · Ciclo CRUD completo y prueba de restricciones
**1. Operaciones `CREATE`, `MERGE`, `SET`, `REMOVE` y `DELETE` sobre el grafo de la p. 17:**

```cypher title="Ciclo completo de modificación de datos" origen="ejemplo didáctico"
// MERGE: evita duplicar a Antonio si ya existe
MERGE (p:Persona {nombre: 'Antonio'})
  ON CREATE SET p.edad = 49
  ON MATCH  SET p.revisado = true;

// SET: añadir propiedad y etiqueta
MATCH (p:Persona {nombre: 'Elisa'})
SET p.ciudad = 'Oviedo', p:Veterana;

// REMOVE: quitar etiqueta y propiedad
MATCH (p:Persona {nombre: 'Elisa'})
REMOVE p.ciudad, p:Veterana;

// DELETE: primero la relación, luego el nodo (si tuviera otras relaciones)
MATCH (j:Persona {nombre: 'Javier'})-[r:ODIA]->(t:Perro {nombre: 'Toby'})
DELETE r, t;
```

**2. Comportamiento de `IS UNIQUE` y `IS NOT NULL`:**

```cypher title="Validando restricciones en tiempo de inserción" origen="ejemplo didáctico"
CREATE CONSTRAINT persona_dni_unico
FOR (p:PersonaTest)
REQUIRE p.dni IS UNIQUE;

// Correcto:
CREATE (:PersonaTest {dni: '11111111A', nombre: 'Ana'});

// Falla (viola IS UNIQUE):
CREATE (:PersonaTest {dni: '11111111A', nombre: 'Otra Ana'});
```
:::

## 7. Evolución histórica de Neo4j y anexo de sintaxis heredada {#evolucion-y-anexo}

### 7.1. Recursos adicionales citados en el PDF (p. 49–50)

- Ejemplos Cypher, diseño, implementación y comparativa SQL (v1.x): `http://bit.ly/cypher-slide`.
- Modelado de dominios con ejemplos Cypher (vía Archive.org) y comparativa `cypherdoc-cypher-vs-sql`.
- Bases de datos de ejemplo: `http://neo4j.com/developer/example-data/` y caso práctico de Spotify en SlideShare.

### 7.2. Evolución cronológica de Neo4j (p. 52–65)

| Versión | Principales novedades según el PDF |
| --- | --- |
| **Neo4j 2.0** (p. 53) | Etiquetas, esquema opcional (`CREATE CONSTRAINT`), `CREATE INDEX`, `OPTIONAL MATCH`, `MERGE`, `START` obsoleto |
| **Neo4j 3.0** (p. 54) | Eliminación de límites de nodos/relaciones/propiedades, optimizador basado en costes, driver nativo **Bolt**, procedimientos almacenados Java, nube |
| **Neo4j 3.1** (p. 55) | **Causal Clustering**, equilibrio de carga (Bolt), niveles de consistencia en clúster, seguridad por roles (`reader`, `publisher`, `architect`, `admin`), terminación de consultas |
| **Neo4j 3.2** (p. 56) | Índices compuestos (> 1 atributo) |
| **Neo4j 3.3** (p. 57) | Mejora escrituras (55% / 350%), índices nativos (números), mejora Cypher, **Neo4j ETL**, biblioteca de algoritmos |
| **Neo4j 3.4** (p. 58) | Mejora escrituras (5x), índices nativos (cadenas), fechas y geoespaciales, *multi-clustering* y ocultación de propiedades (Enterprise) |
| **Neo4j 3.5** (p. 59) | Indexación/búsqueda de texto, driver Bolt para Go, mejora `ORDER BY` con índices, cifrado 100% intra-clúster (Enterprise) |
| **Neo4j 4.0** (p. 60) | **Multibase de datos** (`system`, `neo4j`, `db1`…), fragmentación (**Fabric**), controladores reactivos, seguridad de grano fino (`CREATE USER/ROLE`, `GRANT/DENY READ, TRAVERSE`) |
| **Neo4j 4.1** (p. 61) | Seguridad incluye `WRITE` (`CREATE`, `REPLACE`, `DELETE`), mejoras en Causal Clustering (*Lead Transfer Extension* y Embedded), planificador y memoria |
| **Neo4j 4.2** (p. 62) | Mejoras optimizador y parse (10x), seguridad en funciones/procedimientos, sintaxis `CREATE \| DROP \| SHOW INDEX \| CONSTRAINT` |
| **Neo4j 4.3** (p. 63) | Índices sobre relaciones y sus propiedades, *Relationship Chain Locking*, RBAC extendido y logs de login, integración con **Kubernetes** |
| **Neo4j 5** (p. 64) | Clustering autónomo, consultas de K-saltos más rápidas, motor más rápido (Community), encaje de patrones de grafos, índices mejorados, actualización continua, backup/restore |
| **Neo4j 2025.x+** (p. 65) | **Cypher 25**, tipo **`VECTOR`**, etiquetas/relaciones dinámicas, `allReduce()`, elementos tipo GQL (`WHEN/ELSE`, `LET`, `FILTER`, `NEXT`, `REPEATABLE ELEMENTS`), **PBAC** para relaciones |

::: aviso Erratas menores en las diapositivas de evolución (p. 61 y p. 63)
- En la [página 61](Repositorios%20-%20Neo4j.pdf#page=61) se lee `Casual Clustering` en lugar de *Causal Clustering*.
- En la [página 63](Repositorios%20-%20Neo4j.pdf#page=63) se lee `Kubernettes` en lugar de *Kubernetes*.
:::

### 7.3. Anexo: sintaxis heredada (v1.x y v3.0, p. 67–71)

El final del PDF conserva diapositivas antiguas como referencia histórica para leer consultas o documentación vieja:

- **Cypher v1.x con `START` (p. 67):** exigía declarar explícitamente nodos/relaciones de partida (`START n = node(1), m = node:IndiceCliente(ciudad = "Oviedo"), r = relationship(45, 46, 47)`), sin paréntesis en nodos (`MATCH p = n-->i<-[r:COMPRA | PIDE]-m`).
- **Índices «tradicionales» v1.x (p. 68–69):** asociaban clave-valor arbitraria a un objeto, con adición manual (`index` en el shell) o índices automáticos globales (`node_auto_index`, `relationship_auto_index`). Reconstruirlos exigía exportar a GraphML con Gremlin (`g.saveGraphML("BD.xml")`), renombrar `id` → `_id`, activar auto-indexación en `config/neo4j.properties`, vaciar (`g.clear()`) y recargar (`g.loadGraphML('file:BD.xml')`).
- **Comparativa de restricciones v3.0 vs v5.0 (p. 47–48 vs p. 70–71):**

| Restricción | Sintaxis heredada v3.0 (p. 70–71) | Sintaxis moderna v5.0 (p. 47–48) |
| --- | --- | --- |
| **Unicidad** | `CREATE CONSTRAINT ON (p:Persona) ASSERT p.DNI IS UNIQUE` | `CREATE CONSTRAINT DNI_key FOR (p:Person) REQUIRE p.DNI IS UNIQUE` |
| **Existencia en nodo** | `CREATE CONSTRAINT ON (p:Persona) ASSERT EXISTS(p.DNI)` | `CREATE CONSTRAINT DNI_mand FOR (p:Person) REQUIRE p.DNI IS NOT NULL` |
| **Existencia en relación** | `CREATE CONSTRAINT ON ()-[o:ODIA]-() ASSERT EXISTS(o.motivo)` | `CREATE CONSTRAINT motivation_mand FOR ()-[h:HATES]-() REQUIRE h.motivation IS NOT NULL` |
| **Clave de nodo** | `CREATE CONSTRAINT ON (c:Clase) ASSERT (c.edificio, c.sala) IS NODE KEY` | `CREATE CONSTRAINT Alt_Key FOR (p:Person) REQUIRE (p.surname, p.year) IS NODE KEY` |

## Síntesis, cobertura y referencias {#sintesis}

| SQL | Equivalente Cypher |
| --- | --- |
| `SELECT ... FROM ... JOIN ...` | `MATCH (a)-[:REL]->(b) RETURN ...` |
| `LEFT JOIN` | `OPTIONAL MATCH` |
| `WHERE` / `ORDER BY` / `OFFSET` / `LIMIT` | `WHERE` / `ORDER BY` / `SKIP` / `LIMIT` |
| `GROUP BY` + `HAVING` | Agrupación implícita + `WITH ... WHERE ...` |
| `EXCEPT` / `NOT EXISTS` | `WHERE NOT EXISTS { ... }` |
| `INSERT` / `UPDATE` / `DELETE` | `CREATE` (o `MERGE`) / `SET` (`REMOVE`) / `DELETE` |
| `UNION` | `UNION` (y bloques `{ }` en Cypher 25) |

### Comprobación de cobertura

- **Páginas analizadas:** 1–71 de [Repositorios - Neo4j.pdf](Repositorios%20-%20Neo4j.pdf).
- **Apartados cubiertos:** introducción, despliegue y recursos (p. 1–10), interacción/shell/visor y grafo de ejemplo (p. 11–19), fundamentos de Cypher, Cypher 5 vs 25, etiquetas y carga (p. 20–33), **todos los 22 ejercicios de consulta** sobre *Movies* (p. 34–43), ampliación de Cypher (p. 44–45), modificación y restricciones v5.0 (p. 46–48), evolución v2.0–2025.x+ (p. 52–65) y anexo heredado v1.x/v3.0 (p. 67–71).
- **Figuras extraídas (`figuras/`):** 1 imagen original (`pagina-017-grafo-ejemplo-personas-perro.png`).
- **Erratas del PDF registradas:** p. 24 y 65 (`REPETEABLE ELEMENTS`), p. 42 (`Audrey Tatou`, `;ACTS_IN`, `ACTED_IN)`), p. 61 (`Casual Clustering`), p. 63 (`Kubernettes`).

### Referencias del documento

- PDF original: [Repositorios - Neo4j.pdf](Repositorios%20-%20Neo4j.pdf) ([p. 2](Repositorios%20-%20Neo4j.pdf#page=2) · [p. 12](Repositorios%20-%20Neo4j.pdf#page=12) · [p. 17](Repositorios%20-%20Neo4j.pdf#page=17) · [p. 22](Repositorios%20-%20Neo4j.pdf#page=22) · [p. 23](Repositorios%20-%20Neo4j.pdf#page=23) · [p. 28](Repositorios%20-%20Neo4j.pdf#page=28) · [p. 34](Repositorios%20-%20Neo4j.pdf#page=34) · [p. 42](Repositorios%20-%20Neo4j.pdf#page=42) · [p. 45](Repositorios%20-%20Neo4j.pdf#page=45) · [p. 47](Repositorios%20-%20Neo4j.pdf#page=47) · [p. 65](Repositorios%20-%20Neo4j.pdf#page=65) · [p. 70](Repositorios%20-%20Neo4j.pdf#page=70)).
- Unidad anterior del bloque: [Fundamentos de NoSQL](?u=repositorios-informacion%2Fnosql-fundamentos).
