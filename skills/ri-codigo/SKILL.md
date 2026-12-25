---
name: ri-codigo
description: Reglas estrictas de código, arquitectura, convenciones y elementos prohibidos extraídas de la teoría de Repositorios de Información (JDBC, JPA, NoSQL y Recuperación de la información). Úsala siempre antes de escribir, refactorizar o revisar código del proyecto paralelo de la asignatura.
---

# RI Código — Especificación estricta para agentes de código

Esta skill centraliza las reglas técnicas obligatorias, convenciones y prohibiciones extraídas directamente de los apuntes y PDFs oficiales de **Repositorios de Información**. Está diseñada para que un agente de código pueda cargarla directamente en este repositorio o copiándola a `.agents/skills/ri-codigo/` (o `.cursor/skills/ri-codigo/`) en el proyecto paralelo.

## 1. Niveles normativos (estrictos, sin ambigüedad)

| Etiqueta | Prefijo de ID | Significado | Consecuencia |
|---|---|---|---|
| **OBLIGATORIO (MUST)** | `<BLOQUE>-<UNI>-MUST-NN` | Requisito técnico bloqueante exigido por la asignatura. | Incumplirlo invalida la entrega. |
| **CONVENCIÓN (CONV)** | `<BLOQUE>-<UNI>-CONV-NN` | Regla de nombres, paquetes, estructura, firmas o estilo exigida por la asignatura. | Debe cumplirse siempre salvo excepción documentada. |
| **PROHIBIDO (MUST NOT)** | `<BLOQUE>-<UNI>-NO-NN` | API, patrón, anotación, dependencia o práctica terminantemente vetados. | Cero tolerancia; debe sustituirse por la alternativa indicada. |
| **CONDICIONAL (IF)** | `<BLOQUE>-<UNI>-IF-NN` | Regla obligatoria únicamente cuando se da la condición explícita. | Verificar condición antes de aplicar o descartar. |

## 2. Protocolo obligatorio antes de escribir o modificar código

Todo agente de código debe seguir estos pasos en orden:

1. **Identificar el bloque y la capa afectada** (JDBC, JPA, NoSQL, Recuperación de la información; dominio, servicio, persistencia, presentación, configuración, consultas).
2. **Consultar la tabla de enrutamiento** (sección 4) y leer **completamente** todas las fichas `bloques/<bloque>/<unidad>.md` que estén en estado `Activa` y apliquen a la tarea.
3. **Respetar las reglas de precedencia** (sección 3) antes de diseñar o editar archivos.
4. **Implementar** cumpliendo el 100 % de `MUST`, `CONV` y `IF` aplicables, y **0 infracciones** de `MUST NOT`.
5. **Ejecutar el checklist binario (`PASS` / `FAIL`)** de cada ficha cargada antes de entregar el cambio. Si algún punto queda en `FAIL`, corregir el código antes de terminar.
6. **Reportar** qué fichas se han consultado y cualquier punto bloqueado o no cubierto por el material.

## 3. Reglas de precedencia y resolución de conflictos

- **Fuente única de verdad:** solo se aplican reglas extraídas de los PDFs y unidades de la asignatura. No inventes ni endurezcas reglas no respaldadas por una ficha en `bloques/`.
- **Refinamiento dentro de un bloque:** si una unidad posterior del mismo bloque refina, concreta o restringe una regla de una unidad anterior, prevalece la regla **más específica y estricta**.
  - **En Bloque 01 (JDBC):** `03-2` refina `03` (separando definitivamente `persistence` de `service` y centralizando transacciones en `CommandExecutor`) y ambos prevalecen sobre los ejemplos autocontenidos de `01-jdbc` y `02-transacciones` (que abrían conexiones o demarcaban transacciones localmente con fines didácticos). Todas las reglas JDBC de bajo nivel de `01` y `02` siguen plenamente vigentes dentro de `persistence` y `CommandExecutor`.
  - **En Bloque 02 (JPA):** `03-modelo-de-dominio-a-java` concreta e implementa las reglas de identidad, encapsulación y asociaciones introducidas en `01-introduccion` y `02-desadaptacion-objeto-relacional`; `04-gestion-de-objetos-persistentes`, `05-mapeo-de-clases` y `06-consultas-con-jpql` añaden el ciclo de vida/`EntityManager`, el mapeo (`BaseEntity`, `mappedBy`, herencia, `@Version`, `orm.xml`) y JPQL 3.2; `07-arquitectura`, `08-ejemplos-de-consultas-jpql` y `09-algunas-preguntas-interesantes` cierran el bloque concretando la arquitectura hexagonal (`CommandExecutor`, registro `Jpa`, repositorios sin `update()`, factorías y errores), los patrones prácticos JPQL y los casos límite/antipatrones.
- **Separación entre bloques:** no mezcles reglas específicas de JDBC puro con implementaciones JPA (o viceversa) salvo cuando la propia ficha indique que es transversal (por ejemplo, arquitectura en capas, transacciones o principios de diseño).
- **Conflicto con el enunciado del proyecto:** si un requisito explícito del proyecto paralelo contradice directamente una regla `MUST` o `MUST NOT`, **detente, no decidas en silencio** e informa al usuario citando el ID exacto de la regla y el requisito en conflicto.
- **Vacío normativo:** si una decisión técnica no está cubierta por ninguna ficha `Activa`, indícalo explícitamente al usuario en lugar de atribuirla falsamente a la asignatura.

## 4. Tabla maestra de enrutamiento y estado

> **Nota:** mientras una unidad figure como `Pendiente de extraer` o `Pendiente de PDF`, no existe ficha normativa en `bloques/` y el agente no debe asumir reglas de esa unidad como verificadas.

### Bloque 01 — JDBC (`bloques/01-jdbc/`)

| Unidad (carpeta) | `id` de unidad | Ficha prevista | Ámbito de código que gobernará | Estado |
|---|---|---|---|---|
| `01-jdbc` | `jdbc` | [bloques/01-jdbc/01-jdbc.md](bloques/01-jdbc/01-jdbc.md) | Conexiones, `DriverManager`/`DataSource`, `PreparedStatement`, `ResultSet`, `NULL`, cierre de recursos, pools | Activa |
| `02-transactions` | `transacciones` | [bloques/01-jdbc/02-transacciones.md](bloques/01-jdbc/02-transacciones.md) | `autoCommit`, `commit`, `rollback`, niveles de aislamiento, gestión de errores transaccionales en JDBC | Activa |
| `02-1-cuestiones` | `transacciones-cuestionario` | — | Cuestionario teórico de repaso (sin reglas nuevas de código) | No aplica (cuestionario teórico) |
| `03-DesignPrinciples` | `patrones-estandares-acceso-datos` | [bloques/01-jdbc/03-patrones-estandares-acceso-datos.md](bloques/01-jdbc/03-patrones-estandares-acceso-datos.md) | Arquitectura `Layers`, patrón `Facade`, `Simple Factory`, separación de responsabilidades | Activa |
| `03-2-DesignPrinciples2` | `separar-logica-negocio-persistencia` | [bloques/01-jdbc/03-2-separar-logica-negocio-persistencia.md](bloques/01-jdbc/03-2-separar-logica-negocio-persistencia.md) | Capas `service`/`persistence`, `DAO`/Gateways, factorías, `Transaction Script`, `Command` y `CommandExecutor` | Activa |

### Bloque 02 — JPA (`bloques/02-jpa/`)

| Unidad (carpeta) | `id` de unidad | Ficha prevista | Ámbito de código que gobernará | Estado |
|---|---|---|---|---|
| `01-introduccion` | `jpa-introduccion` | [bloques/02-jpa/01-introduccion.md](bloques/02-jpa/01-introduccion.md) | Arquitectura CWS/JPA (Hexagonal, Domain Model, Repository, ORM, XML), Abstract Factory y Registry | Activa |
| `02-desadaptacion-objeto-relacional` | `jpa-desadaptacion-objeto-relacional` | [bloques/02-jpa/02-desadaptacion-objeto-relacional.md](bloques/02-jpa/02-desadaptacion-objeto-relacional.md) | Granularidad, subtipos, identidad, asociaciones/JOIN, eager vs lazy, caché por hilo y JPA 3.2 | Activa |
| `03-modelo-de-dominio-a-java` | `jpa-modelo-de-dominio-a-java` | [bloques/02-jpa/03-modelo-de-dominio-a-java.md](bloques/02-jpa/03-modelo-de-dominio-a-java.md) | Encapsulación, constructores, `Associations`, agregados, identidad, clases asociativas, `equals`/`hashCode`/`toString` | Activa |
| `04-gestion-de-objetos-persistentes` | `jpa-gestion-de-objetos-persistentes` | [bloques/02-jpa/04-gestion-de-objetos-persistentes.md](bloques/02-jpa/04-gestion-de-objetos-persistentes.md) | `EntityManager`, estados, identidad garantizada, `flush()`, transacciones/excepciones y `merge()` | Activa |
| `05-mapeo-de-clases` | `jpa-mapeo-de-clases` | [bloques/02-jpa/05-mapeo-de-clases.md](bloques/02-jpa/05-mapeo-de-clases.md) | Requisitos POJO, anotaciones/`orm.xml`, `BaseEntity`, claves, `mappedBy`, cascadas, herencia, `@Version`, clases asociativas y colecciones | Activa |
| `06-consultas-con-jpql` | `jpa-consultas-con-jpql` | [bloques/02-jpa/06-consultas-con-jpql.md](bloques/02-jpa/06-consultas-con-jpql.md) | JPQL 3.2, parámetros seguros, `getResultStream().findFirst()`, `orm.xml`, joins, `join fetch`, `GROUP BY`/`HAVING` y subconsultas | Activa |
| `07-arquitectura` | `jpa-arquitectura` | [bloques/02-jpa/07-arquitectura.md](bloques/02-jpa/07-arquitectura.md) | Arquitectura hexagonal, paquetes, servicios/DTO/records, repositorios sin `update()`, `CommandExecutor`, registro `Jpa`, factorías y errores | Activa |
| `08-ejemplos-de-consultas-jpql` | `jpa-ejemplos-de-consultas-jpql` | [bloques/02-jpa/08-ejemplos-de-consultas-jpql.md](bloques/02-jpa/08-ejemplos-de-consultas-jpql.md) | Patrones prácticos JPQL (enums cualificados, fechas semiabiertas, `treat`, `left join`/`+ 0.0`, `type()`, `>= ALL`) | Activa |
| `09-algunas-preguntas-interesantes` | `jpa-algunas-preguntas-interesantes` | [bloques/02-jpa/09-algunas-preguntas-interesantes.md](bloques/02-jpa/09-algunas-preguntas-interesantes.md) | Casos límite, pureza del dominio, `LazyInitializationException`, colaboración entre comandos y reglas de decisión JPA | Activa |

### Bloque 03 — NoSQL (`bloques/03-nosql/`)

| Unidad (carpeta) | `id` de unidad | Ficha prevista | Ámbito de código que gobernará | Estado |
|---|---|---|---|---|
| `01-fundamentos` | `nosql-fundamentos` | — | Teoría de persistencia políglota, agregados, distribución, CAP/PACELC, quorums y Map/Reduce (sin reglas normativas de API/código concreto) | No aplica (conceptual) |
| `02-neo4j` | `nosql-neo4j` | [bloques/03-nosql/02-neo4j.md](bloques/03-nosql/02-neo4j.md) | Cypher (patrones, etiquetas, `OPTIONAL MATCH`, `WITH`, `elementId()`, Cypher 5 vs 25), modificación (`MERGE`/`SET`/`REMOVE`/`DELETE`) y restricciones v5.0 | Activa |

### Bloque 04 — Recuperación de la información (`bloques/04-recuperacion-informacion/`)

| Unidad (carpeta) | `id` de unidad | Ficha prevista | Ámbito de código que gobernará | Estado |
|---|---|---|---|---|
| `01-teoria` | `recuperacion-informacion-teoria` | — | Teoría conceptual de RI (modelos, arquitecturas y evaluación; sin reglas normativas de API/código concreto) | No aplica (conceptual) |
| `02-ultraresumida` | `recuperacion-informacion-ultraresumida` | — | Versión condensada en diapositivas del mismo temario teórico | No aplica (conceptual) |
| `03-seminarios` | `recuperacion-informacion-seminarios` | — | Ejercicios prácticos de cálculo en papel (matriz booleana, `tf·idf`, coseno, BM25 y `P@k`/`R@k`) | No aplica (ejercicios de seminario) |
| `04-laboratorios` | `recuperacion-informacion-laboratorios` | [bloques/04-recuperacion-informacion/04-laboratorios.md](bloques/04-recuperacion-informacion/04-laboratorios.md) | `bm25s`, deduplicación NFCorpus, `ChromaDB` + prefijos E5, búsqueda híbrida `RRF`, contrato JSON RAG y evaluación automática | Activa |

## 5. Creación de nuevas fichas

Usa siempre [PLANTILLA_SKILL_CODIGO.md](PLANTILLA_SKILL_CODIGO.md) y sigue las convenciones de [bloques/README.md](bloques/README.md).
