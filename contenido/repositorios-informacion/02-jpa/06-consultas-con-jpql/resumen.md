---
asignatura: Repositorios de Información
titulo: Consultas con JPQL — resumen
resumen: Síntesis de JPQL 3.2: parámetros seguros, ejecución y getSingleResult(), consultas con nombre, FROM/WHERE/funciones, proyecciones DTO, joins y join fetch, GROUP BY/HAVING y subconsultas.
fuente: ES. JPQL.pdf
---

# Consultas con JPQL: resumen

**JPQL** (*Jakarta Persistence Query Language*) es el lenguaje de consultas orientado a objetos de JPA (junto a API Criteria y SQL nativo). Opera sobre **entidades y sus asociaciones**, no directamente sobre tablas SQL.

## Preparación, parámetros y ejecución

- **Interfaz fluida:** `em.createQuery(jpql, Entidad.class).setParameter(...).getResultList()`.
- **Prohibido concatenar entrada externa** (inyección SQL). Usar parámetros **por nombre** (`:param`) o **por posición** (`?1`, **empieza en 1**).
- **`getSingleResult()`** lanza `NoResultException` / `NonUniqueResultException`: úsalo solo cuando se espera exactamente 1 fila (p. ej. `count()`). Para búsquedas de 0..1 resultados (`findByNif`), usa **`.getResultStream().findFirst()`** (y `.orElse(null)` si aplica).
- **Consultas con nombre:** externalizar con `@NamedQuery` o `<named-query>` en **`orm.xml`** y ejecutar con `createNamedQuery("Entidad.operacion", Clase.class)`.

## Consultas básicas y proyecciones

- **`FROM`:** nombra entidades (no tablas), con **alias obligatorio**; las consultas son **polimórficas**.
- **JPQL 3.2 añade:** operador `||`, `LEFT`, `RIGHT`, `REPLACE`, `ID`, `VERSION`, `CAST`.
- **Proyecciones:** entidad (devuelve objetos `Persistent` navegables), `Object[]` (cuidado con producto cartesiano sin join), escalar (`distinct`, funciones) e **instanciación dinámica** para DTO/`record`: `select new uo.ri.MiRecord(...)`.

## Joins y `JOIN FETCH`

| Tipo de join | Regla clave |
| --- | --- |
| **Explícito en `FROM`** (`join` / `left join`) | Une colecciones o asociaciones; el mapeador lo traduce a `JOIN` SQL |
| **Implícito con `.`** | **Solo en rutas `N:1` o `1:1`** (nunca atravesar colecciones); genera `INNER JOIN` implícitos |
| **Estilo *theta* en `WHERE`** | Para unir entidades **sin asociación mapeada** |
| **`JOIN FETCH`** | Precarga colecciones perezosas en una consulta concreta. **Limitaciones:** sin alias, evitar varias colecciones en paralelo y **usar `DISTINCT`** |

## Agregación y subconsultas

- **`GROUP BY` / `HAVING`:** igual que en SQL; toda expresión de `SELECT` debe ser agregado o estar en `GROUP BY`.
- **Subconsultas:** en JPQL **solo en `WHERE` o `HAVING`**, siempre entre paréntesis. Las **correladas** pueden tener rendimiento pobre.
- **Cuantificadores** (cuando devuelve varias filas): `ALL`, `ANY`/`SOME`, `IN`.
- **Subconsultas implícitas:** `SIZE(c.col)`, `:x MEMBER OF c.col`, `c.col IS EMPTY`.

## Enlaces de estudio

- Apuntes completos: [Consultas con JPQL](?u=repositorios-informacion%2Fjpa-consultas-con-jpql)
- Claves de examen: [Consultas con JPQL — claves de examen](?u=repositorios-informacion%2Fjpa-consultas-con-jpql&vista=examen)
- Cuestionarios de práctica: [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-consultas-con-jpql--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-consultas-con-jpql--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-consultas-con-jpql--dificil)
- Apartados clave: [Preparación y ejecución](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#preparacion-y-ejecucion) · [Consultas básicas](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#consultas-basicas) · [Proyecciones](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#proyecciones) · [Joins y `JOIN FETCH`](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#consultas-varias-entidades) · [Agregados](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#consultas-con-agregados) · [Subconsultas](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#subconsultas)
- PDF original: [ES. JPQL.pdf](ES.%20JPQL.pdf) ([p. 6](ES.%20JPQL.pdf#page=6) · [p. 10](ES.%20JPQL.pdf#page=10) · [p. 12](ES.%20JPQL.pdf#page=12) · [p. 21](ES.%20JPQL.pdf#page=21) · [p. 26](ES.%20JPQL.pdf#page=26) · [p. 34](ES.%20JPQL.pdf#page=34) · [p. 38](ES.%20JPQL.pdf#page=38) · [p. 46](ES.%20JPQL.pdf#page=46) · [p. 50](ES.%20JPQL.pdf#page=50))
