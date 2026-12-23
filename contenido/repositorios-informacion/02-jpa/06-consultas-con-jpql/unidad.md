---
asignatura: Repositorios de Información
titulo: Consultas con JPQL
resumen: Lenguaje de consultas JPQL (Jakarta Persistence 3.2): API Query/TypedQuery, parámetros seguros, ejecución y trampa de getSingleResult(), consultas con nombre en orm.xml, consultas básicas, proyecciones e instanciación dinámica, joins (explícitos, implícitos, theta y join fetch), agregación y subconsultas.
fuente: ES. JPQL.pdf
---

# Consultas con JPQL

Esta unidad desarrolla el lenguaje de consultas orientado a objetos **JPQL** (*Jakarta Persistence Query Language*) en **Jakarta Persistence 3.2**. Partiendo de cómo preparar, parametrizar y ejecutar consultas de forma segura (evitando inyección SQL y las trampas de `getSingleResult()`), recorre consultas básicas, proyecciones e instanciación dinámica de DTO, **joins** (explícitos, implícitos, *theta* y **`join fetch`**), funciones de agregación con `GROUP BY`/`HAVING` y subconsultas.

[Abrir el documento original](ES.%20JPQL.pdf).

::: cifras
50 | diapositivas originales
3 | formas de consultar en JPA (JPQL, API Criteria, SQL directo)
4 | estilos de join en JPQL (`FROM`, implícito, *theta*, `join fetch`)
3 | cuantificadores de subconsulta (`ALL`, `ANY`/`SOME`, `IN`)
:::

## Contenido {#contenido}

- [1. Preparación, parámetros seguros, ejecución y consultas con nombre](#preparacion-y-ejecucion)
- [2. Consultas básicas: `FROM`, `WHERE`, operadores, funciones y `ORDER BY`](#consultas-basicas)
- [3. Proyecciones e instanciación dinámica en `SELECT`](#proyecciones)
- [4. Consultas sobre varias entidades: joins explícitos, implícitos, *theta* y `JOIN FETCH`](#consultas-varias-entidades)
- [5. Consultas con agregados: funciones, `GROUP BY` y `HAVING`](#consultas-con-agregados)
- [6. Subconsultas, cuantificación y subconsultas implícitas](#subconsultas)
- [Síntesis y referencias](#sintesis)

## 1. Preparación, parámetros seguros, ejecución y consultas con nombre {#preparacion-y-ejecucion}

[Ver diapositivas 2–12](ES.%20JPQL.pdf#page=2).

![Mapa mental del tema JPQL](figuras/pagina-002-mapa-mental-jpql.png)

*Figura 1. Mapa general de JPQL (página real 2). [Ver figura en el PDF](ES.%20JPQL.pdf#page=2).*

### Tres formas de consultar en JPA (p. 3)

```java title="JPQL, API Criteria y SQL directo" origen="diapositiva 3"
// 1. JPQL
em.createQuery(
    "select v from Vehicle v where v.make like 'Ford%'",
    Vehicle.class
);

// 2. API Criteria
CriteriaBuilder cb = em.getCriteriaBuilder();
CriteriaQuery<Vehicle> query = cb.createQuery(Vehicle.class);
Root<Vehicle> v = query.from(Vehicle.class);
query.select(v).where(cb.like(v.get("make"), "Ford%"));
em.createQuery(query);

// 3. SQL directo (consulta nativa)
em.createNativeQuery(
    "select v.* from TVEHICLES v where v.MAKE like 'Ford%'",
    Vehicle.class
);
```

Los objetos `Query` / `TypedQuery` permiten encadenar llamadas con estilo de **interfaz fluida** (p. 4–5):

```java title="Consulta JPQL con interfaz fluida" origen="diapositiva 4"
String query = "select w " +
               "from WorkOrder w " +
               "where w.vehicle.id = ?1";

List<WorkOrder> result = entityManager
    .createQuery(query, WorkOrder.class)
    .setParameter(1, id)
    .getResultList(); // Ejecuta la consulta
```

![Métodos principales de la interfaz Query](figuras/pagina-005-api-query.png)

*Figura 2. Métodos de la interfaz `Query`: ejecución y asignación de parámetros (página real 5). [Ver figura en el PDF](ES.%20JPQL.pdf#page=5).*

### Parámetros seguros frente a inyección SQL (p. 6–8)

Concatenar entradas externas en la cadena JPQL abre una **vulnerabilidad de inyección SQL** (p. 6):

```java title="INSEGURO: concatenación de entrada externa (p. 6)" origen="diapositiva 6"
// ¡No hagas esto!
String mechanicId = authenticatedMechanic.getId();
String search = "brake' or '1' = '1"; // Attacker-controlled input

String queryString =
    "select w from WorkOrder w " +
    "where w.mechanic.id = :mechanicId " +
    "and w.description like '" + search + "'";

List<WorkOrder> result = em
    .createQuery(queryString, WorkOrder.class)
    .setParameter("mechanicId", mechanicId)
    .getResultList();
// ¡Devuelve órdenes de trabajo asignadas a cualquier mecánico!
```

La forma segura es usar **parámetros enlazados** (p. 7–8):

```java title="Parámetros por nombre (p. 7) y por posición empezando en 1 (p. 8)" origen="diapositivas 7–8"
// Por nombre
String searchString = "%brake%";
LocalDateTime minDate = LocalDateTime.of(2026, 10, 1, 0, 0);

String queryString =
    "select w from WorkOrder w " +
    "where w.description like :search " +
    "and w.date > :minDate";

TypedQuery<WorkOrder> q = em
    .createQuery(queryString, WorkOrder.class)
    .setParameter("search", searchString)
    .setParameter("minDate", minDate);

// Por posición (¡empieza en 1!)
String queryPos =
    "select w from WorkOrder w " +
    "where w.description like ?1 " +
    "and w.date > ?2";

TypedQuery<WorkOrder> q2 = em
    .createQuery(queryPos, WorkOrder.class)
    .setParameter(1, searchString)
    .setParameter(2, minDate);
```

### Ejecución y la trampa de `getSingleResult()` (p. 9–10)

La consulta se ejecuta al invocar:

- `getResultList()`
- `getResultStream()`
- `getSingleResult()`: **úsalо solo si esperas exactamente un resultado** (p. ej. `select count(w) from WorkOrder w`). En caso contrario lanza `NoResultException` (0 filas) o `NonUniqueResultException` (> 1 fila).

En búsquedas por clave natural/identificador donde no encontrar nada es un caso normal, usa **`getResultStream().findFirst()`** (p. 10):

```java title="Patrón seguro para búsquedas de 0..1 resultados" origen="diapositiva 10"
public Client findByNifOrNull(Nif nif) {
    return Jpa.getManager()
        .createNamedQuery("Client.findByNif", Client.class)
        .setParameter(1, nif)
        .getResultStream()
        .findFirst()
        .orElse(null);
}

public Optional<Client> findByNif(Nif nif) {
    return Jpa.getManager()
        .createNamedQuery("Client.findByNif", Client.class)
        .setParameter(1, nif)
        .getResultStream()
        .findFirst();
}
```

### Consultas con nombre (`createNamedQuery`, p. 11–12)

Permiten externalizar la consulta en anotaciones (`@NamedQuery`) o en **`orm.xml`** (`<named-query>`):

```java title="Invocación y definición con @NamedQuery (p. 11–12)" origen="diapositivas 11–12"
List<WorkOrder> result = entityManager
    .createNamedQuery("WorkOrder.findByVehicleId", WorkOrder.class)
    .setParameter(1, id)
    .getResultList();

@Entity
@Table(name = "TWORKORDERS")
@NamedQuery(
    name = "WorkOrder.findByVehicleId",
    query = "select w from WorkOrder w where w.vehicle.id = ?1"
)
public class WorkOrder { ... }
```

```xml title="Definición externalizada en orm.xml (p. 12)" origen="diapositiva 12"
<named-query name="WorkOrder.findByVehicleId">
    <query>
        select w
        from WorkOrder w
        where w.vehicle.id = ?1
    </query>
</named-query>
```

*(Errata detectada en la diapositiva 11: en la cadena de ejemplo aparece escrito `"WorkOrder.findByVehcileId"` con `ci` invertido; en p. 12 sí figura `"WorkOrder.findByVehicleId"`.)*

## 2. Consultas básicas: `FROM`, `WHERE`, operadores, funciones y `ORDER BY` {#consultas-basicas}

[Ver diapositivas 13–22](ES.%20JPQL.pdf#page=13).

Una consulta básica sigue el esquema lógico **`FROM`** (selección: origen de datos) → **`WHERE`** (restricción: filtra objetos) → **`SELECT`** (proyección: qué devolver):

![Flujo FROM WHERE SELECT en consultas SQL/JPQL](figuras/pagina-015-partes-consulta-sql.png)

*Figura 3. Esquema `FROM → WHERE → SELECT` (página real 15). [Ver figura en el PDF](ES.%20JPQL.pdf#page=15).*

### `FROM` (p. 16)

- Se nombra **la entidad**, no la tabla (`select v from Vehicle v`).
- **Alias siempre** (`from Vehicle as v` o `from Vehicle v`).
- En JPQL las consultas son **polimórficas** (`select pm from PaymentMean pm` devuelve todas las subclases).

### `WHERE` y restricciones sobre colecciones (p. 17–20)

```sql title="Ejemplos de filtros WHERE en JPQL (p. 17–18 y 20)" origen="diapositivas 17–18 y 20"
select c from Client c where c.email.value = 'alex@example.org'
select w from WorkOrder w where w.state = :state
select i from Intervention i where i.minutes between 30 and 60
select c from Client c where c.email.value in ('alex@example.org', 'sam@example.org')
select w from WorkOrder w where w.mechanic is null
select w from WorkOrder w where w.invoice is not null
select s from SparePart s where s.code not like 'BR!_%' escape '!'
select i from Intervention i where (i.minutes / 60.0) - 1.0 > 0.0

-- Sobre colecciones
select w from WorkOrder w where w.interventions is not empty
select w, i from WorkOrder w, Intervention i
where w.id = :workOrderId and i member of w.interventions
select c from Client c where lower(c.email.value) = 'alex@example.org'
select c from Client c where concat(c.fullName.name, ' ', c.fullName.surname) like 'A% G%'
select w from WorkOrder w where size(w.interventions) > 3
```

![Precedencia de operadores en JPQL incluyendo || de JPA 3.2+](figuras/pagina-019-precedencia-operadores.png)

*Figura 4. Precedencia de operadores de comparación en JPQL de mayor (`+`) a menor (`-`) prioridad, incluyendo el operador `||` añadido en JPA 3.2+ (página real 19). [Ver figura en el PDF](ES.%20JPQL.pdf#page=19).*

### Funciones estándar JPQL 3.2 (p. 21)

![Tabla completa de funciones y expresiones estándar JPQL 3.2](figuras/pagina-021-funciones-estandar-jpql32.png)

*Figura 5. Funciones estándar de JPQL 3.2; las marcadas con estrella azul fueron añadidas en Jakarta Persistence 3.2 (página real 21). [Ver figura en el PDF](ES.%20JPQL.pdf#page=21).*

::: aviso Novedades destacadas de JPQL 3.2 (marcadas con ★ en p. 19 y 21)
- Operador de concatenación `||` (p. 19).
- Cadenas: `LEFT(s, length)`, `RIGHT(s, length)`, `REPLACE(s, search, replacement)`.
- Entidades: `ID(e)`, `VERSION(e)`.
- Conversiones: `CAST(expr AS STRING)` y `CAST(stringExpr AS INTEGER | LONG | FLOAT | DOUBLE)`.
- Las posiciones de cadena empiezan en **1**; `ENTRY` solo se permite en `SELECT`.
:::

### Ordenación (`ORDER BY`, p. 22)

Funciona como en SQL (`asc` por defecto o `desc`): `order by c.fullName.surname asc, c.fullName.name asc`.

## 3. Proyecciones e instanciación dinámica en `SELECT` {#proyecciones}

[Ver diapositivas 23–26](ES.%20JPQL.pdf#page=23).

- **Entidades (p. 23):** lo más habitual es proyectar un único tipo de entidad; las instancias devueltas quedan en **estado persistente** y se puede navegar por su grafo asociado.
- **Varios tipos (p. 24):** devuelve `List<Object[]>` (un array por fila). Cuidado con `select w, i from WorkOrder w, Intervention i` sin condición: produce un **producto cartesiano** sin sentido.
- **Proyección escalar (p. 25):** proyecta atributos, cálculos o funciones (`select w.id, w.description, w.amount.amount from WorkOrder w where w.date < LOCAL DATETIME`), `select distinct w.description ...`, `CURRENT_DATE`, `upper(...)`.
- **Instanciación dinámica en `SELECT` (p. 26):** crea un objeto no entidad (útil para devolver **DTO / Java `record`**) usando el **nombre completo del paquete**:

```java title="Instanciación dinámica de un Java record en SELECT" origen="diapositiva 26"
// Consulta JPQL
select new uo.ri.WorkOrderInterventionSummary(
    i.workOrder.id, count(i), avg(i.minutes)
)
from Intervention i
where i.workOrder.invoice is null
group by i.workOrder.id

// Record destino
package uo.ri;

public record WorkOrderInterventionSummary(
    String workOrderId,
    Long interventionCount,
    Double averageMinutes
) {}
```

## 4. Consultas sobre varias entidades: joins explícitos, implícitos, *theta* y `JOIN FETCH` {#consultas-varias-entidades}

[Ver diapositivas 27–38](ES.%20JPQL.pdf#page=27).

![Comparación INNER JOIN frente a LEFT OUTER JOIN](figuras/pagina-029-joins-inner-vs-left-outer.png)

*Figura 6. Diferencia entre `INNER JOIN` (solo órdenes con intervenciones) y `LEFT OUTER JOIN` (incluye `W3` con nulos) (página real 29). [Ver figura en el PDF](ES.%20JPQL.pdf#page=29).*

### 4.1 Joins explícitos en `FROM` (p. 30–32)

```sql title="INNER JOIN y LEFT OUTER JOIN en JPQL" origen="diapositivas 30–31"
select w from WorkOrder w join w.interventions i
where w.description like '%brake%' and i.minutes > 60

select v, w from Vehicle v left join v.workOrders w
where v.make = 'Ford'
```

![Traducción de JPQL left join a SQL](figuras/pagina-032-traduccion-jpql-a-sql.png)

*Figura 7. El mapeador traduce los nombres de entidades a tablas, las asociaciones a condiciones `JOIN` y la selección de entidades a todas sus columnas mapeadas (página real 32). [Ver figura en el PDF](ES.%20JPQL.pdf#page=32).*

### 4.2 Joins implícitos con `.` (p. 33–35)

En `SELECT` y `WHERE` se puede navegar usando `.` cuando la ruta produce **un único valor**:

- **Solo en sentido muchos a uno (`N:1`) o uno a uno (`1:1`).**
- **Prohibido atravesar colecciones:** `vehicle.workOrders.invoice` **no es válido** y necesita un join explícito (p. 34).
- Cada salto por asociación (`i.workOrder.vehicle.make`) introduce un **`INNER JOIN` implícito** en el SQL generado (p. 35).

### 4.3 Estilo *theta* en `WHERE` (p. 36)

Útil para unir **entidades sin una asociación mapeada**:

```sql title="Join estilo theta por NIF entre Client y Mechanic" origen="diapositiva 36"
select c, m
from Client c, Mechanic m
where c.nif.value = m.nif.value
```

### 4.4 `JOIN FETCH` en `FROM` (p. 37–38)

Por defecto, un mapeador JPA carga todas las colecciones **de forma perezosa** (*lazy*). `join fetch` permite cambiar esa política **para una consulta concreta**:

```sql title="Precarga de colección con left join fetch y DISTINCT" origen="diapositivas 37–38"
select distinct c
from Client c left join fetch c.vehicles
where c.address.city = 'Oviedo'
```

::: examen Las 3 limitaciones estrictas de `JOIN FETCH` (p. 38)
1. **Los *fetch joins* no pueden declarar alias.**
2. **Evita cargar varias colecciones en paralelo** (como `c.vehicles` y `c.paymentMeans` a la vez): los joins SQL multiplican el número de filas.
3. Los *fetch joins* de colecciones repiten referencias a la entidad raíz: **usa `DISTINCT`** para eliminar resultados duplicados.
:::

## 5. Consultas con agregados: funciones, `GROUP BY` y `HAVING` {#consultas-con-agregados}

[Ver diapositivas 39–44](ES.%20JPQL.pdf#page=39).

Las funciones de agregación en `SELECT` son `count()`, `min()`, `max()`, `sum()` y `avg()` (admiten `count(distinct v.make)`, p. 40).

![Flujo de consultas de agregación: JOIN, WHERE, GROUP BY, agregados, HAVING, SELECT](figuras/pagina-041-flujo-consultas-agregacion.png)

*Figura 8. Orden lógico de una consulta de agregación (página real 41). [Ver figura en el PDF](ES.%20JPQL.pdf#page=41).*

- **`GROUP BY` (p. 43):** cada expresión de `SELECT` debe ser una función de agregado o aparecer en `GROUP BY`.
- **`HAVING` (p. 44):** filtra **grupos** mediante funciones de agregación o expresiones incluidas en `GROUP BY`.

```sql title="Ejemplos de GROUP BY y HAVING en JPQL" origen="diapositivas 43–44"
select i.workOrder.id, count(i), avg(i.minutes)
from Intervention i
where i.workOrder.invoice is null
group by i.workOrder.id

select w.id, count(i), avg(i.minutes)
from WorkOrder w join w.interventions i
where w.invoice is null
group by w.id
having count(i) > 10
```

## 6. Subconsultas, cuantificación y subconsultas implícitas {#subconsultas}

[Ver diapositivas 45–50](ES.%20JPQL.pdf#page=45).

- **Dónde se permiten (p. 46):** en SQL pueden ir en `SELECT`, `FROM`, `WHERE` o `HAVING`; **en JPQL solo en `WHERE` o `HAVING`** (y la BD subyacente debe admitirlas).
- **Paréntesis obligatorios** (p. 47).
- **Correlada** (referencia un alias externo; puede reevaluarse por fila y tener **rendimiento pobre**) frente a **no correlada** (se evalúa una vez y puede reutilizarse).

### Cuantificación (p. 48–49)

Una comparación simple (`=`, `>`, `<`…) requiere un único valor de la subconsulta. Si devuelve **varias filas**, se usa un cuantificador:

- **`ALL`:** verdadero si se cumple para **todos**.
- **`ANY` / `SOME`:** verdadero si se cumple para **al menos uno**.
- **`IN`:** verdadero si el valor externo coincide con **alguno**.

```sql title="Ejemplos de cuantificación en JPQL" origen="diapositiva 49"
select i from Intervention i
where i.minutes > all (
    select j.minutes from Intervention j where j.workOrder.id = :workOrderId
)

select i from Intervention i
where i.minutes > any (
    select j.minutes from Intervention j where j.workOrder.id = :workOrderId
)

select i from Intervention i
where i.minutes = some (
    select j.minutes from Intervention j where j.workOrder.id = :workOrderId
)

select i from Intervention i
where i.minutes in (
    select j.minutes from Intervention j where j.workOrder.id = :workOrderId
)
```

### Subconsultas implícitas sobre colecciones (p. 50)

![Operaciones sobre colecciones equivalentes a subconsultas implícitas](figuras/pagina-050-subconsultas-implicitas.png)

*Figura 9. Equivalencias lógicas entre `SIZE`, `MEMBER OF` e `IS EMPTY` y sus subconsultas equivalentes (página real 50). [Ver figura en el PDF](ES.%20JPQL.pdf#page=50).*

## Síntesis y referencias {#sintesis}

- JPQL consulta **entidades** (con alias obligatorio y soporte polimórfico), no tablas SQL.
- Evita concatenación de strings (**inyección SQL**): usa parámetros por nombre (`:param`) o por posición (`?1`, empezando en **1**).
- En búsquedas de 0..1 resultados usa **`getResultStream().findFirst()`** (o `.orElse(null)`), reservando `getSingleResult()` para consultas que siempre devuelven exactamente 1 fila.
- **Joins implícitos (`.`):** solo en rutas `N:1` / `1:1`; prohibido atravesar colecciones.
- **`JOIN FETCH`:** precarga colecciones perezosas por consulta, **sin alias**, evitando varias colecciones en paralelo y usando **`DISTINCT`**.
- **Subconsultas:** en JPQL **solo en `WHERE` o `HAVING`**, entre paréntesis; con varias filas usa `ALL`, `ANY`/`SOME` o `IN`.

::: pregunta ¿Por qué `select w from WorkOrder w where w.vehicle.workOrders.invoice is not null` no es válido?
Porque atraviesa una colección (`workOrders`) con un join implícito (`.`). Los joins implícitos solo se admiten en rutas muchos a uno (`N:1`) o uno a uno (`1:1`) que producen un único valor (p. 34).
:::

::: pregunta ¿Qué ventaja tiene `getResultStream().findFirst()` frente a `getSingleResult()` en `findByNif`?
`getSingleResult()` lanza `NoResultException` cuando no hay ningún cliente con ese NIF (y `NonUniqueResultException` si hay varios). `getResultStream().findFirst()` devuelve `Optional.empty()` (o `null` con `.orElse(null)`) de forma limpia (p. 9–10).
:::

::: examen Claves rápidas de esta unidad
1. Parámetros seguros (`:nombre` o `?1` empezando en 1) frente a inyección SQL (p. 6–8).
2. `getSingleResult()` solo cuando se espera exactamente 1 fila; `getResultStream().findFirst()` para 0..1 (p. 9–10).
3. Instanciación dinámica con `select new paquete.Clase(...)` (p. 26).
4. Joins implícitos (solo `N:1` / `1:1`), *theta* (sin asociación) y las 3 limitaciones de `JOIN FETCH` (p. 33–38).
5. Subconsultas JPQL **solo en `WHERE` o `HAVING`**, `ALL`/`ANY`/`SOME`/`IN` y equivalencias `SIZE`/`MEMBER OF`/`IS EMPTY` (p. 46–50).
:::

**Enlaces al PDF original:**

- [Tres formas y API `Query`](ES.%20JPQL.pdf#page=3) · [Parámetros e inyección SQL](ES.%20JPQL.pdf#page=6) · [`getSingleResult()`](ES.%20JPQL.pdf#page=9) · [Consultas con nombre](ES.%20JPQL.pdf#page=11) · [Funciones JPQL 3.2](ES.%20JPQL.pdf#page=21) · [Proyecciones y `select new`](ES.%20JPQL.pdf#page=23) · [Joins y `JOIN FETCH`](ES.%20JPQL.pdf#page=29) · [`GROUP BY` y `HAVING`](ES.%20JPQL.pdf#page=41) · [Subconsultas](ES.%20JPQL.pdf#page=46).

### Cobertura y notas de revisión

- **Páginas analizadas:** 1–50 (100 % del PDF `ES. JPQL.pdf`).
- **Figuras extraídas en `figuras/`:** 9 (`pagina-002`, `005`, `015`, `019`, `021`, `029`, `032`, `041`, `050`).
- **Erratas y límites detectados:** errata `"WorkOrder.findByVehcileId"` en p. 11 (corregida en p. 12 como `findByVehicleId`).
