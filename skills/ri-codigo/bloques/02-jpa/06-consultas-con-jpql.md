---
bloque: 02-jpa
unidad: 06-consultas-con-jpql
id_unidad: jpa-consultas-con-jpql
fuente_pdf: ES. JPQL.pdf
paginas_revisadas: 1-50
estado: Activa
cargar_cuando: escribir, externalizar o revisar consultas JPQL, named queries en orm.xml/@NamedQuery, repositorios JPA, consultas con joins/join fetch, agregaciones GROUP BY/HAVING o subconsultas en JPA 3.2
---

# Reglas de código — Consultas con JPQL

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Garantizar consultas JPQL seguras, tipadas, portables y eficientes bajo **Jakarta Persistence 3.2**, evitando inyección SQL, excepciones indebidas de `getSingleResult()`, joins inválidos y productos cartesianos.
- **Reglas críticas (máxima prioridad):**
  - `JPA-U06-MUST-01` y `JPA-U06-NO-01`: Usar **siempre parámetros enlazados** (`:nombre` o `?1` empezando en **1**); prohibido concatenar entrada externa (inyección SQL).
  - `JPA-U06-MUST-04` y `JPA-U06-NO-02`: Usar **`getResultStream().findFirst()`** (o `.orElse(null)`) en búsquedas de 0..1 resultados; reservar `getSingleResult()` solo cuando se espera exactamente 1 fila.
  - `JPA-U06-MUST-07` y `JPA-U06-NO-04`: Joins implícitos (`.`) **solo en rutas `N:1` o `1:1`**; prohibido atravesar colecciones.
  - `JPA-U06-MUST-08`, `JPA-U06-NO-05` y `JPA-U06-NO-06`: En `join fetch`, **sin alias**, evitar varias colecciones en paralelo y usar **`DISTINCT`**.
  - `JPA-U06-MUST-10` y `JPA-U06-NO-07`: Subconsultas JPQL **solo en `WHERE` o `HAVING`**, entre paréntesis.
- **Dependencias con otras fichas:** Se apoya en [01-introduccion.md](01-introduccion.md) (externalización en `orm.xml`), [04-gestion-de-objetos-persistentes.md](04-gestion-de-objetos-persistentes.md) (`EntityManager`/`Query`) y [05-mapeo-de-clases.md](05-mapeo-de-clases.md) (entidades y asociaciones mapeadas).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JPA-U06-MUST-01` | Pasar todos los valores dinámicos mediante **parámetros enlazados** por nombre (`:param`) o por posición (`?1`, **empezando en 1**) con `.setParameter(...)`. | Todas las consultas JPQL | Comprobar que no hay concatenación (`+`) de variables/entradas en cadenas JPQL. | `PDF p. 6-8`, `unidad.md#preparacion-y-ejecucion` |
| `JPA-U06-MUST-02` | Usar consultas tipadas **`TypedQuery<T>`** pasando la clase resultado (`createQuery(jpql, T.class)` / `createNamedQuery(name, T.class)`). | Invocación de consultas | Verificar segundo argumento `.class` en `createQuery` / `createNamedQuery`. | `PDF p. 3-4, 7-8, 10-11`, `unidad.md#preparacion-y-ejecucion` |
| `JPA-U06-MUST-03` | Escribir la cláusula `FROM` usando el **nombre de la entidad** (no la tabla SQL) y declarar **alias siempre**. | Sintaxis JPQL | Revisar `FROM <Entidad> <alias>` en todas las consultas JPQL. | `PDF p. 16`, `unidad.md#consultas-basicas` |
| `JPA-U06-MUST-04` | En búsquedas de 0..1 resultados (p. ej. `findByNif`), usar **`.getResultStream().findFirst()`** (o `.orElse(null)`). Usar `getSingleResult()` **únicamente** cuando se espera exactamente 1 resultado (p. ej. `count()`). | Ejecución de consultas | Auditar todas las apariciones de `getSingleResult()`. | `PDF p. 9-10`, `unidad.md#preparacion-y-ejecucion` |
| `JPA-U06-MUST-05` | Externalizar las consultas reutilizables como **consultas con nombre** (`<named-query>` en `orm.xml` o `@NamedQuery`) e invocarlas con `createNamedQuery(...)`. | Consultas de repositorio | Comprobar que las consultas de repositorio usan `createNamedQuery`. | `PDF p. 11-12`, `unidad.md#preparacion-y-ejecucion` |
| `JPA-U06-MUST-06` | En **instanciación dinámica** (`select new ...`), indicar el **nombre completo con paquete** de la clase o Java `record` destino. | Proyecciones DTO | Comprobar paquete completo en toda expresión `select new`. | `PDF p. 26`, `unidad.md#proyecciones` |
| `JPA-U06-MUST-07` | Limitar los **joins implícitos** con `.` en `SELECT` y `WHERE` exclusivamente a rutas de navegación **`N:1` o `1:1`** (un único resultado al final). | Navegación JPQL | Confirmar que ninguna ruta con `.` atraviesa colecciones (`1:N` / `N:M`). | `PDF p. 33-34`, `unidad.md#consultas-varias-entidades` |
| `JPA-U06-MUST-08` | Al usar **`join fetch`** sobre una colección, incluir **`DISTINCT`** en `SELECT` para eliminar referencias duplicadas a la entidad raíz. | Consultas con `join fetch` | Comprobar `select distinct <alias>` en toda consulta con `join fetch` de colección. | `PDF p. 37-38`, `unidad.md#consultas-varias-entidades` |
| `JPA-U06-MUST-09` | En consultas con **`GROUP BY`**, asegurar que toda expresión del `SELECT` sea una función de agregado o aparezca en `GROUP BY`; en **`HAVING`**, filtrar solo por agregados o expresiones de `GROUP BY`. | Consultas de agregación | Verificar `SELECT`, `GROUP BY` y `HAVING` conjuntamente. | `PDF p. 43-44`, `unidad.md#consultas-con-agregados` |
| `JPA-U06-MUST-10` | Escribir las **subconsultas** únicamente en **`WHERE` o `HAVING`** y siempre **entre paréntesis**, empleando un cuantificador (`ALL`, `ANY`/`SOME`, `IN`) cuando la subconsulta pueda devolver varias filas. | Subconsultas JPQL | Verificar ubicación, paréntesis y cuantificador si no devuelve un escalar único. | `PDF p. 46-49`, `unidad.md#subconsultas` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JPA-U06-CONV-01` | Encadenar configuración y ejecución de `TypedQuery` en estilo de **interfaz fluida**. | `em.createQuery(q, WorkOrder.class).setParameter(1, id).getResultList();` | Consultas Java | `PDF p. 4, 10-11`, `unidad.md#preparacion-y-ejecucion` |
| `JPA-U06-CONV-02` | Nombrar las consultas con nombre como **`<Entidad>.<operacion>`** y externalizarlas en `orm.xml` (coherente con `JPA-U01-MUST-06`). | `WorkOrder.findByVehicleId`, `Client.findByNif` | `orm.xml` / `@NamedQuery` | `PDF p. 10-12`, `unidad.md#preparacion-y-ejecucion` |
| `JPA-U06-CONV-03` | Usar las funciones y operadores estándar de **JPQL 3.2** (`||`, `LEFT`, `RIGHT`, `REPLACE`, `ID`, `VERSION`, `CAST`, `SIZE`, `MEMBER OF`, `IS EMPTY`, etc.). | `select w from WorkOrder w where size(w.interventions) > 3` | Portabilidad JPQL | `PDF p. 19-21`, `unidad.md#consultas-basicas` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JPA-U06-NO-01` | Concatenar entrada de usuario o cadenas variables en JPQL (`"... like '" + search + "'"`). | **Vulnerabilidad de inyección SQL** (p. 6: permite leer órdenes de trabajo de cualquier mecánico). | Usar parámetros enlazados (`:search` o `?1`). | `PDF p. 6-8`, `unidad.md#preparacion-y-ejecucion` |
| `JPA-U06-NO-02` | Invocar **`getSingleResult()`** cuando 0 resultados es una situación válida (p. ej. `findByNif`, `findById`). | Lanza `NoResultException` (o `NonUniqueResultException` si hay > 1). | Usar `.getResultStream().findFirst()` (o `.orElse(null)`). | `PDF p. 9-10`, `unidad.md#preparacion-y-ejecucion` |
| `JPA-U06-NO-03` | Usar nombres de tabla SQL en `FROM` JPQL u omitir el alias de la entidad. | JPQL opera sobre entidades con alias obligatorio; SQL directo solo corresponde a `createNativeQuery`. | Escribir `from <Entidad> <alias>` (o usar `createNativeQuery` solo si se requiere SQL nativo). | `PDF p. 3, 16`, `unidad.md#consultas-basicas` |
| `JPA-U06-NO-04` | Navegar colecciones mediante **join implícito** (p. ej. `vehicle.workOrders.invoice`). | No es válido en JPQL: los joins implícitos solo admiten rutas `N:1` o `1:1`. | Usar un `join` explícito en `FROM`. | `PDF p. 34`, `unidad.md#consultas-varias-entidades` |
| `JPA-U06-NO-05` | Declarar un **alias** en un `join fetch` (p. ej. `left join fetch c.vehicles v`). | Limitación explícita de JPQL indicada en p. 38. | Escribir `left join fetch c.vehicles` sin alias. | `PDF p. 38`, `unidad.md#consultas-varias-entidades` |
| `JPA-U06-NO-06` | Hacer **`join fetch` de varias colecciones en paralelo** en la misma consulta (como `c.vehicles` y `c.paymentMeans`). | Los joins SQL multiplican el número de filas (producto cartesiano). | Precargar como máximo una colección por consulta. | `PDF p. 38`, `unidad.md#consultas-varias-entidades` |
| `JPA-U06-NO-07` | Colocar subconsultas en **`SELECT` o `FROM`**. | En JPQL solo se permiten subconsultas en **`WHERE` o `HAVING`**. | Reescribir en `WHERE`/`HAVING` o usar joins/agregaciones. | `PDF p. 46`, `unidad.md#subconsultas` |
| `JPA-U06-NO-08` | Usar comparaciones simples (`=`, `>`, `<`) frente a subconsultas que pueden devolver varias filas sin cuantificador. | Una comparación simple necesita un único valor de la subconsulta. | Añadir `ALL`, `ANY`/`SOME` o `IN`. | `PDF p. 48-49`, `unidad.md#subconsultas` |
| `JPA-U06-NO-09` | Listar varias entidades en `FROM A a, B b` sin condición de join. | Genera un **producto cartesiano** con combinaciones sin sentido. | Usar `join` explícito por asociación o condición en `WHERE` (estilo *theta*). | `PDF p. 24, 36`, `unidad.md#proyecciones` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### 1. `JPA-U06-NO-01` — Concatenación (inyección SQL) vs parámetros enlazados

**PROHIBIDO (MAL):**

```java
String q = "select w from WorkOrder w where w.mechanic.id = :mechanicId "
         + "and w.description like '" + search + "'"; // Inyección SQL
```

**OBLIGATORIO (BIEN):**

```java
String q = "select w from WorkOrder w where w.mechanic.id = :mechanicId "
         + "and w.description like :search";
List<WorkOrder> res = em.createQuery(q, WorkOrder.class)
    .setParameter("mechanicId", mechanicId)
    .setParameter("search", search)
    .getResultList();
```

#### 2. `JPA-U06-NO-02` — `getSingleResult()` vs `getResultStream().findFirst()`

**PROHIBIDO (MAL):**

```java
// Lanza NoResultException si no existe el NIF
return em.createNamedQuery("Client.findByNif", Client.class)
    .setParameter(1, nif)
    .getSingleResult();
```

**OBLIGATORIO (BIEN):**

```java
return em.createNamedQuery("Client.findByNif", Client.class)
    .setParameter(1, nif)
    .getResultStream()
    .findFirst(); // Optional<Client> (o .orElse(null))
```

#### 3. `JPA-U06-NO-04`, `JPA-U06-NO-05` y `JPA-U06-NO-06` — Joins y `JOIN FETCH`

**PROHIBIDO (MAL):**

```sql
-- Join implícito sobre colección (inválido)
select v from Vehicle v where v.workOrders.invoice is not null

-- join fetch con alias y múltiples colecciones en paralelo
select c from Client c
left join fetch c.vehicles v
left join fetch c.paymentMeans pm
```

**OBLIGATORIO (BIEN):**

```sql
-- Join explícito sobre colección
select v from Vehicle v join v.workOrders w where w.invoice is not null

-- join fetch de una sola colección, sin alias y con DISTINCT
select distinct c from Client c
left join fetch c.vehicles
where c.address.city = 'Oviedo'
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JPA-U06-IF-01` | Se necesita unir dos entidades **sin una asociación mapeada** entre ellas. | Usar estilo ***theta* en `WHERE`** (p. ej. `from Client c, Mechanic m where c.nif.value = m.nif.value`). | `PDF p. 36`, `unidad.md#consultas-varias-entidades` |
| `JPA-U06-IF-02` | Se necesita cargar anticipadamente una colección perezosa para una consulta concreta. | Usar **`left join fetch`** (o `join fetch`) con `DISTINCT`, sin alias y evitando varias colecciones en paralelo. | `PDF p. 37-38`, `unidad.md#consultas-varias-entidades` |
| `JPA-U06-IF-03` | Se evalúa una subconsulta **correlada**. | Revisar su rendimiento (puede reevaluarse por cada fila externa); valorar alternativas no correladas ojoins/operaciones de colección. | `PDF p. 47`, `unidad.md#subconsultas` |
| `JPA-U06-IF-04` | Se necesita filtrar por tamaño, pertenencia o colección vacía. | Preferir las operaciones **`SIZE(c.col)`**, **`:x MEMBER OF c.col`** o **`c.col IS EMPTY`** (equivalentes lógicos a subconsultas implícitas). | `PDF p. 20, 50`, `unidad.md#subconsultas` |

## 6. Contratos técnicos exactos

- **Tres formas de consultar (`PDF p. 3`):** JPQL (`em.createQuery(str, Class)`), API Criteria (`em.getCriteriaBuilder()`) y SQL nativo (`em.createNativeQuery(str, Class)`).
- **Precedencia de operadores (`PDF p. 19`):** `.` > `+,- (unario)` > `*,/` > `+,- (binario)` > `|| (JPA 3.2+)` > comparaciones / `[NOT] BETWEEN` / `[NOT] LIKE` / `[NOT] IN` / `IS [NOT] NULL` / `IS [NOT] EMPTY` / `[NOT] MEMBER [OF]` / `[NOT] EXISTS` > `NOT` > `AND` > `OR`.
- **Novedades JPQL 3.2 (`PDF p. 19, 21`):** `||`, `LEFT`, `RIGHT`, `REPLACE`, `ID`, `VERSION`, `CAST`. Posiciones de cadena empiezan en **1**; `ENTRY` restringido a `SELECT`.
- **Restricciones de `join fetch` (`PDF p. 38`):** sin alias, no varias colecciones en paralelo, usar `DISTINCT`.
- **Ubicación de subconsultas (`PDF p. 46`):** solo `WHERE` o `HAVING`.

## 7. Excepciones, transacciones y ciclo de vida

- **`getSingleResult()` (`PDF p. 9`):** lanza `NoResultException` (0 filas) o `NonUniqueResultException` (> 1 fila).
- **Entidades proyectadas (`PDF p. 23`):** se devuelven en estado **`Persistent`**, por lo que se puede navegar por su grafo asociado mientras el `EntityManager` esté abierto.

## 8. Límites, erratas y ambigüedades de la fuente

- **Errata en PDF p. 11:** la cadena de ejemplo dice `"WorkOrder.findByVehcileId"` (en p. 12 aparece correctamente como `"WorkOrder.findByVehicleId"`).
- **Ejemplos avanzados:** la unidad 8 (`08-ejemplos-de-consultas-jpql`) ampliará los patrones prácticos de consulta cuando se incorpore su PDF.

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JPA-U06-MUST-01`: ¿Todos los valores dinámicos usan parámetros enlazados (`:nombre` o `?1` desde 1)?
- [ ] `PASS / FAIL` — `JPA-U06-MUST-02`: ¿Las consultas usan `TypedQuery<T>` pasando la clase destino?
- [ ] `PASS / FAIL` — `JPA-U06-MUST-03`: ¿`FROM` usa nombres de entidad (no de tabla) y siempre incluye alias?
- [ ] `PASS / FAIL` — `JPA-U06-MUST-04`: ¿Las búsquedas de 0..1 resultados usan `getResultStream().findFirst()` y `getSingleResult()` solo donde siempre hay exactamente 1?
- [ ] `PASS / FAIL` — `JPA-U06-MUST-05`: ¿Las consultas reutilizables están externalizadas como consultas con nombre (`orm.xml` / `@NamedQuery`)?
- [ ] `PASS / FAIL` — `JPA-U06-MUST-06`: ¿Las expresiones `select new` indican el nombre completo con paquete?
- [ ] `PASS / FAIL` — `JPA-U06-MUST-07`: ¿Todos los joins implícitos (`.`) siguen únicamente rutas `N:1` o `1:1`?
- [ ] `PASS / FAIL` — `JPA-U06-MUST-08`: ¿Las consultas con `join fetch` sobre colección usan `DISTINCT`?
- [ ] `PASS / FAIL` — `JPA-U06-MUST-09`: ¿Se cumplen las reglas de `GROUP BY` y `HAVING`?
- [ ] `PASS / FAIL` — `JPA-U06-MUST-10`: ¿Las subconsultas van solo en `WHERE`/`HAVING`, entre paréntesis y con cuantificador si devuelven varias filas?
- [ ] `PASS / FAIL` — `JPA-U06-CONV-01`: ¿Se usa interfaz fluida en `TypedQuery`?
- [ ] `PASS / FAIL` — `JPA-U06-CONV-02`: ¿Los nombres de consultas con nombre siguen `<Entidad>.<operacion>` en `orm.xml`?
- [ ] `PASS / FAIL` — `JPA-U06-CONV-03`: ¿Se usan funciones estándar de JPQL 3.2?
- [ ] `PASS / FAIL` — `JPA-U06-NO-01`: ¿Ausencia total de concatenación de entradas externas en JPQL?
- [ ] `PASS / FAIL` — `JPA-U06-NO-02`: ¿Ausencia de `getSingleResult()` en búsquedas de 0..1 resultados?
- [ ] `PASS / FAIL` — `JPA-U06-NO-03`: ¿Ausencia de nombres de tabla SQL o falta de alias en `FROM` JPQL?
- [ ] `PASS / FAIL` — `JPA-U06-NO-04`: ¿Ausencia de joins implícitos atravesando colecciones?
- [ ] `PASS / FAIL` — `JPA-U06-NO-05`: ¿Ausencia de alias en `join fetch`?
- [ ] `PASS / FAIL` — `JPA-U06-NO-06`: ¿Ausencia de múltiples `join fetch` de colecciones en paralelo?
- [ ] `PASS / FAIL` — `JPA-U06-NO-07`: ¿Ausencia de subconsultas en `SELECT` o `FROM`?
- [ ] `PASS / FAIL` — `JPA-U06-NO-08`: ¿Ausencia de comparadores simples frente a subconsultas multifila sin cuantificador?
- [ ] `PASS / FAIL` — `JPA-U06-NO-09`: ¿Ausencia de `FROM A, B` sin condición de join?
- [ ] `PASS / FAIL` — `JPA-U06-IF-01`: (O `N/A`) Entidades sin asociación mapeada → ¿estilo *theta* en `WHERE`?
- [ ] `PASS / FAIL` — `JPA-U06-IF-02`: (O `N/A`) Precarga puntual de colección → ¿`left join fetch` + `DISTINCT` sin alias?
- [ ] `PASS / FAIL` — `JPA-U06-IF-03`: (O `N/A`) Subconsulta correlada → ¿revisado su impacto de rendimiento?
- [ ] `PASS / FAIL` — `JPA-U06-IF-04`: (O `N/A`) Condiciones sobre colecciones → ¿uso de `SIZE` / `MEMBER OF` / `IS EMPTY`?
