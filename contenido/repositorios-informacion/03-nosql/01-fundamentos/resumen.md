---
asignatura: Repositorios de Información
titulo: Fundamentos de NoSQL — resumen
resumen: Síntesis de persistencia políglota, agregados, los 4 modelos NoSQL, sharding y replicación, consistencia (CAP, PACELC, quorums, marcas de versión) y Map/Reduce.
fuente: Repositorios - NoSQL.pdf
---

# Fundamentos de NoSQL: resumen

Aunque el **SGBD relacional** es maduro y ofrece transacciones ACID, integridad y consultas SQL agnósticas, no siempre es la mejor opción ante **esquemas flexibles**, objetos complejos, desadaptación de impedancias o escalabilidad horizontal masiva. De ahí surge la **persistencia políglota**: usar el sistema de persistencia más adecuado para cada necesidad del conjunto, integrando aplicaciones mediante servicios.

**NoSQL** es un término paraguas (*No SQL* / *Not only SQL*) para sistemas no relacionales orientados a clústeres, esquema flexible (*schemaless*) y *Open Source*. **No es la bala de plata**: ofrece menor madurez, atomicidad elemental (sin transacciones ACID entre agregados) y menor funcionalidad nativa, delegando parte del control a la aplicación.

## Los 4 modelos principales

| Modelo | Unidad y estructura | Consultas y características | Ejemplos |
| --- | --- | --- | --- |
| **Clave-Valor** | Clave → agregado **opaco** (`void`) | Solo por clave; la aplicación da semántica | Riak, BerkeleyDB, Redis |
| **Documental** | Clave → documento estructurado (JSON) | Por clave y **por contenido** | MongoDB, CouchDB, RavenDB |
| **Almacén en columnas** | Clave de fila → familias → clave:valor | Agregados clave-valor en **dos niveles** | Cassandra, HBase, Hypertable |
| **Grafo** | Nodos y arcos con propiedades | **Transacciones ACID**, énfasis en relaciones y recorridos (poco distribuible) | Neo4j, OrientDB, Infinite Graph |

En los modelos orientados a agregados, el **agregado** es la unidad de **persistencia**, **consistencia/atomicidad** y **distribución**, con **denormalización habitual**. Las relaciones entre agregados se manejan con claves externas en la aplicación; para consultas que no encajan con la estructura elegida se usan **vistas materializadas** con actualización **ansiosa (*eager*)**, **perezosa (*lazy*)** o **por lotes (*batch*)**.

## Distribución en clústeres

- **Servidor único:** la mejor opción **si se puede**, incluso usando NoSQL por su modelo de datos.
- **Fragmentación (*sharding*):** reparte datos entre servidores y equilibra carga (encaja bien con agregados), pero **no mejora la robustez**.
- **Replicación Maestro-Esclavo:** el maestro concentra escrituras y los esclavos dan escalabilidad y robustez en lecturas (con riesgo de inconsistencias pendientes).
- **Replicación entre iguales (*peer-to-peer*):** todas las réplicas aceptan escrituras; mayor robustez, pero requiere sincronización o resolver escrituras conflictivas.
- **Combinación:** `fragmentos × factor de replicación` nodos totales (p. ej. 7 × 3 = 21 nodos, 7 maestros en maestro-esclavo).

## Consistencia, CAP, PACELC y Quorums

- **Consistencia fuerte vs eventual:** la eventual admite una **ventana de inconsistencia** con **dato desactualizado (*stale data*)**.
- **Conflictos:** *write-write* (actualización perdida) y *read-write* (lectura inconsistente). Control **pesimista** (bloqueos) vs **optimista** (actualización condicional, **marcas de versión** y reconciliación): compromiso entre **seguridad (*safety*)** y **viveza (*liveness*)**.
- **Garantías dependientes del dominio:** *read-your-writes* (frente a *phantom write*), consistencia de sesión (*sticky session*) y relajación ocasional de la **durabilidad**.
- **Teorema CAP (Brewer, 2000):** solo dos de tres entre **Consistencia**, **DisponibilidAd** y **Tolerancia a Partición** (un servidor único es CA; en clúster con partición se negocia C vs A). **ACID vs BASE** representa un espectro, no una disyuntiva binaria.
- **PACELC (Abadi, 2012):** si hay **P**artición se elige entre **A** y **C**; **E**n otro caso (sin partición) se elige entre **L**atencia y **C**onsistencia.
- **Quorums** (\(N\) copias, \(W\) escritura, \(R\) lectura): quorum de escritura con \(W > N/2\) y lectura consistente fuerte con \(R + W > N\) (posible incluso sin quorum de escritura, p. ej. \(N=3, W=1, R=3\)).

## Patrón Map / Reduce

Patrón de paralelización en clúster en 5 pasos: lectura de agregados → **Map** (emite pares clave-valor en paralelo en el nodo del agregado) → reparto y ordenación (*shuffle & sort*) → **Reduce** (resume los valores por clave en paralelo) → recolección de resultados. Las etapas son encadenables.

## Enlaces de estudio

- Apuntes completos: [Fundamentos de NoSQL](?u=repositorios-informacion%2Fnosql-fundamentos)
- Apartados clave: [Introducción](?u=repositorios-informacion%2Fnosql-fundamentos#introduccion) · [Agregados](?u=repositorios-informacion%2Fnosql-fundamentos#modelos-agregados) · [Grafos](?u=repositorios-informacion%2Fnosql-fundamentos#modelos-grafo) · [Distribución](?u=repositorios-informacion%2Fnosql-fundamentos#distribucion) · [Consistencia](?u=repositorios-informacion%2Fnosql-fundamentos#consistencia) · [Map/Reduce](?u=repositorios-informacion%2Fnosql-fundamentos#map-reduce)
- PDF original: [Repositorios - NoSQL.pdf](Repositorios%20-%20NoSQL.pdf) ([p. 6](Repositorios%20-%20NoSQL.pdf#page=6) · [p. 12](Repositorios%20-%20NoSQL.pdf#page=12) · [p. 29](Repositorios%20-%20NoSQL.pdf#page=29) · [p. 34](Repositorios%20-%20NoSQL.pdf#page=34) · [p. 41](Repositorios%20-%20NoSQL.pdf#page=41) · [p. 50](Repositorios%20-%20NoSQL.pdf#page=50) · [p. 57](Repositorios%20-%20NoSQL.pdf#page=57) · [p. 60](Repositorios%20-%20NoSQL.pdf#page=60) · [p. 63](Repositorios%20-%20NoSQL.pdf#page=63))
- Siguiente unidad: [Neo4j y Cypher](?u=repositorios-informacion%2Fnosql-neo4j)
