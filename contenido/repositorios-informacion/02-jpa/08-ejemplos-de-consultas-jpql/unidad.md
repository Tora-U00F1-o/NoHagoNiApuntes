---
asignatura: Repositorios de Información
titulo: Ejemplos de consultas JPQL
resumen: Repertorio de 30 consultas JPQL sobre CarWorkshop: consultas sencillas, enumerados cualificados, intervalos de fechas, joins implícitos y explícitos, treat(), agregaciones con left join y + 0.0, GROUP BY/HAVING con type() y subconsultas con IN y >= ALL.
fuente: ES. JPQL. Ejemplos de consultas.pdf
---

# Ejemplos de consultas JPQL

Esta unidad recoge y analiza las **30 consultas JPQL** del repertorio oficial de *CarWorkshop*, organizadas en seis bloques progresivos: **consultas sencillas**, **joins implícitos**, **joins explícitos**, **funciones de agregación**, **`GROUP BY` / `HAVING`** y **subconsultas**. Cada ejemplo conserva el enunciado, la nota del profesor y el código JPQL literal, añadiendo explicaciones didácticas para fijar los patrones clave y evitar errores frecuentes.

[Abrir el documento original](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf).

::: cifras
4 | páginas del documento original
30 | consultas JPQL completas
6 | bloques temáticos (sencillas, implícito, explícito, agregados, `GROUP BY`, subconsultas)
:::

## Contenido {#contenido}

- [1. Consultas sencillas (ejemplos 1–5)](#consultas-sencillas)
- [2. Navegación con join implícito (ejemplos 6–10)](#navegacion-join-implicito)
- [3. Navegación con join explícito (ejemplos 11–14)](#navegacion-join-explicito)
- [4. Funciones de agregación y medias con división real (ejemplos 15–22)](#funciones-agregacion)
- [5. Consultas con `GROUP BY` y `HAVING` (ejemplos 23–27)](#consultas-group-by)
- [6. Consultas con subconsultas (ejemplos 28–30)](#consultas-subconsultas)
- [Síntesis y referencias](#sintesis)

## 1. Consultas sencillas (ejemplos 1–5) {#consultas-sencillas}

[Ver página 1 del PDF](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=1).

### Ejemplo 1. Todos los clientes

```sql title="Consulta 1 — Todos los clientes" origen="página 1"
select c
from Client c
```

Proyección de entidad completa con alias obligatorio `c`. Devuelve instancias `Client` en estado persistente.

### Ejemplo 2. Todos los clientes de Oviedo

```sql title="Consulta 2 — Clientes de Oviedo" origen="página 1"
select c
from Client c
where c.address.city = 'Oviedo'
```

**Explicación didáctica:** `c.address` es un *Value Object* (embebido), por lo que la navegación con punto accede directamente a su atributo `city` sin generar ningún *join* entre tablas.

### Ejemplo 3. Todos los vehículos de la marca «NISSAN»

```sql title="Consulta 3 — Vehículos marca NISSAN" origen="página 1"
select v
from Vehicle v
where lower(v.make) like '%nissan%'
```

Normaliza la marca a minúsculas con `lower(...)` para realizar una búsqueda insensible a mayúsculas/minúsculas.

### Ejemplo 4. Todas las órdenes de trabajo terminadas (pero no facturadas)

> **Nota original del PDF:** *los enumerados requieren el paquete; p. ej. `uo.ri.cws.domain.Invoice.InvoiceState.ISSUED`.*

```sql title="Consulta 4 — Órdenes terminadas" origen="página 1"
select a
from WorkOrder a
where a.state = uo.ri.cws.domain.WorkOrder.WorkOrderState.FINISHED
```

En JPQL los literales de enumerado deben escribirse **con el nombre cualificado completo** (paquete + clase envolvente si es un enum interno + tipo enum + constante).

### Ejemplo 5. Todas las órdenes de trabajo reparadas entre dos fechas

> **Nota original del PDF:** *constantes de fecha con formato `"2012-10-01"`.*

```sql title="Consulta 5 — Órdenes entre dos fechas" origen="página 1"
select a
from WorkOrder a
where a.date >= '2012-11-01'
and a.date < '2012-12-01'
```

El intervalo utiliza un rango **semiabierto** (`>=` límite inferior y `<` límite superior exclusivo). **Explicación didáctica:** este patrón evita perder registros del último día que incluyan hora distinta de `00:00:00` y evita solapamientos entre meses consecutivos. *(Observación: la nota menciona `"2012-10-01"` como ejemplo de formato, mientras que el predicado filtra noviembre de 2012.)*

## 2. Navegación con join implícito (ejemplos 6–10) {#navegacion-join-implicito}

[Ver páginas 1–2 del PDF](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=1).

Todos estos ejemplos navegan exclusivamente por asociaciones de **valor único (`N:1` o `1:1`)**, por lo que está permitido usar el operador punto (`.`).

### Ejemplo 6. Órdenes de trabajo asignadas a un mecánico indicado por su NIF

```sql title="Consulta 6 — Órdenes por NIF de mecánico" origen="página 1"
select a
from WorkOrder a
where a.mechanic.nif = ?1
```

### Ejemplo 7. Todas las órdenes de trabajo de los vehículos de un cliente determinado por su NIF

```sql title="Consulta 7 — Órdenes de vehículos de un cliente" origen="página 1"
select a
from WorkOrder a
where a.vehicle.client.nif = ?1
```

### Ejemplo 8. Todos los vehículos de un cliente indicado por su NIF

```sql title="Consulta 8 — Vehículos de un cliente" origen="página 1"
select v
from Vehicle v
where v.client.nif = ?1
```

### Ejemplo 9. Clientes con saldo (`available > 0`) en sus bonos

```sql title="Consulta 9 — Clientes con saldo en bonos" origen="página 1"
select b.client
from Voucher b
where b.available > 0
```

**Explicación didáctica:** observa que la consulta parte de `Voucher b` y navega en sentido `N:1` (`b.client`), evitando atravesar la colección `client.paymentMeans`. Si un cliente tiene varios bonos con saldo positivo, esta consulta puede devolver referencias repetidas salvo que se añada `distinct`.

### Ejemplo 10. Todos los vehículos en los que se ha cambiado un determinado repuesto indicado por su descripción

```sql title="Consulta 10 — Vehículos por descripción de repuesto" origen="página 2"
select s.intervention.workOrder.vehicle
from Substitution s
where lower(s.sparePart.description) like concat('%', concat(?1, '%'))
```

La ruta `s.intervention.workOrder.vehicle` encadena tres saltos `N:1`, todos válidos para *join* implícito. Además, utiliza `concat('%', concat(?1, '%'))` anidado para envolver el parámetro posicional `?1` con comodines sin concatenar cadenas en Java (evitando inyección SQL).

## 3. Navegación con join explícito (ejemplos 11–14) {#navegacion-join-explicito}

[Ver página 2 del PDF](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=2).

Cuando la navegación requiere atravesar una **colección (`1:N` / `N:M`)**, debe declararse un **`join` explícito** en `FROM`.

### Ejemplo 11. Vehículos incluidos en una factura determinada por su número

```sql title="Consulta 11 — Vehículos de una factura" origen="página 2"
select a.vehicle
from Invoice f
    join f.workOrders a
where f.number = ?1
```

`f.workOrders` es una colección, por lo que requiere `join f.workOrders a`; a partir del alias `a` sí se puede navegar implícitamente `a.vehicle`.

### Ejemplo 12. Medios de pago utilizados para pagar una orden de trabajo indicada por su id

```sql title="Consulta 12 — Medios de pago de una orden" origen="página 2"
select c.paymentMean
from Charge c
    join c.invoice f
    join f.workOrders a
where a.id = ?1
```

### Ejemplo 13. Órdenes de trabajo pagadas con una tarjeta de crédito indicada por su número

```sql title="Consulta 13 — Órdenes pagadas con tarjeta (treat)" origen="página 2"
select a
from Charge c
    join c.invoice f
    join f.workOrders a
    join c.paymentMean mp
where treat(mp as CreditCard).number = ?1
```

::: examen Uso de `treat(mp as CreditCard)` en JPQL
`c.paymentMean` tiene tipo estático `PaymentMean` (superclase), que **no** declara el atributo `number`. Para acceder a un atributo propio de la subclase `CreditCard` es obligatorio realizar un *downcast* JPQL con **`treat(mp as CreditCard).number`**.
:::

### Ejemplo 14. Incoherencias: órdenes pagadas por clientes que no son dueños del vehículo

```sql title="Consulta 14 — Comparación directa de entidades" origen="página 2"
select a
from WorkOrder a
    join a.invoice f
    join f.charges c
    join c.paymentMean mp
where a.vehicle.client <> mp.client
```

JPQL permite comparar **entidades directamente** mediante `<>` (o `=`), delegando en el mapeador la comparación por su identidad.

## 4. Funciones de agregación y medias con división real (ejemplos 15–22) {#funciones-agregacion}

[Ver páginas 2–3 del PDF](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=2).

### Ejemplo 15. Tiempo medio de intervención

```sql title="Consulta 15 — Tiempo medio de intervención" origen="página 2"
select avg(i.minutes)
from Intervention i
```

### Ejemplo 16. Tiempo medio (en días) que tardan los clientes en recoger sus vehículos

> **Nota original del PDF:** *la resta de dos fechas devuelve días.*

```sql title="Consulta 16 — Tiempo medio de recogida en días" origen="página 2"
select avg(a.invoice.date - a.date)
from WorkOrder a
```

### Ejemplo 17. La orden de trabajo más cara

```sql title="Consulta 17 — Orden de trabajo más cara" origen="página 2"
select a
from WorkOrder a
where a.amount = (
    select max(aa.amount)
    from WorkOrder aa
)
```

Combina una subconsulta escalar no correlada con `max(...)` en el `WHERE`. Si hubiera empate en el importe máximo, devolvería todas las órdenes empatadas.

### Ejemplo 18. El último número de factura generado

```sql title="Consulta 18 — Último número de factura" origen="página 2"
select max(f.number)
from Invoice f
```

### Ejemplo 19. Número de órdenes de trabajo atendidas por un mecánico entre dos fechas

```sql title="Consulta 19 — Órdenes atendidas por un mecánico" origen="página 3"
select count(distinct i.workOrder)
from Intervention i
where i.mechanic.nif = ?1
    and i.workOrder.date >= ?2
    and i.workOrder.date < ?3
```

Un mismo mecánico puede registrar **varias intervenciones** sobre la misma orden de trabajo; usar **`distinct`** dentro de `count(distinct i.workOrder)` evita contar la misma orden varias veces.

### Ejemplo 20. Gasto medio por cliente en el taller

```sql title="Consulta 20 — Gasto medio por cliente" origen="página 3"
select sum(mp.accumulated.amount) / count(distinct c)
from Client c
    left join c.paymentMeans mp
```

**Explicación didáctica:** se combinan dos decisiones críticas: **`left join`** para incluir también en el denominador a los clientes sin medios de pago registrados, y **`count(distinct c)`** para no contar repetido a un cliente que tiene varios medios de pago.

### Ejemplo 21. Número medio de sustituciones por orden de trabajo

> **Nota original del PDF:** *`count(s) + 0.0` es un truco para convertir a `double`. Sin ello, el resultado es una división entera (trunca los decimales).*

```sql title="Consulta 21 — Media de sustituciones por orden (+ 0.0)" origen="página 3"
select (count(s) + 0.0) / count(distinct a)
from WorkOrder a
    left join a.interventions i
    left join i.substitutions s
```

### Ejemplo 22. Número medio de repuestos utilizados por orden de trabajo

> **Nota original del PDF:** *`s.quantity` es un entero, `s.quantity + 0.0` es un `double`, por lo que la división devuelve un `double` en lugar de un entero.*

```sql title="Consulta 22 — Media de repuestos por orden (+ 0.0)" origen="página 3"
select sum(s.quantity + 0.0) / count(distinct a)
from WorkOrder a
    left join a.interventions i
    left join i.substitutions s
```

::: aviso Trampa clásica en medias con `count` y `sum` (ejemplos 20–22)
Para calcular una media real por entidad raíz sin perder entidades con 0 hijos ni decimales:
1. Usa **`left join`** (no `inner join`).
2. Usa **`count(distinct entidadRaiz)`** en el denominador.
3. Convierte el numerador entero a real con **`+ 0.0`** para evitar la **división entera truncada**.
:::

## 5. Consultas con `GROUP BY` y `HAVING` (ejemplos 23–27) {#consultas-group-by}

[Ver páginas 3–4 del PDF](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=3).

### Ejemplo 23. Importe gastado en nuestro taller por cada cliente, ordenado de mayor a menor

```sql title="Consulta 23 — Gasto por cliente (descendente)" origen="página 3"
select sum(mp.accumulated.amount)
from PaymentMean mp
group by mp.client.nif
order by sum(mp.accumulated.amount) desc
```

### Ejemplo 24. ¿Cuántas órdenes de trabajo tiene asignadas cada mecánico?

> **Nota original del PDF:** *proyecta el id del mecánico y la cantidad. A los mecánicos se les asignan las órdenes de trabajo del día; una vez terminada la orden, deja de tener un mecánico asignado.*

```sql title="Consulta 24 — Órdenes asignadas por mecánico" origen="página 3"
select a.mechanic.id, count(a)
from WorkOrder a
group by a.mechanic.id
having a.mechanic.id is not null
```

`having a.mechanic.id is not null` elimina el grupo correspondiente a las órdenes que ya no tienen mecánico asignado. *(Explicación didáctica: también podría filtrarse con `where a.mechanic is not null` antes de agrupar.)*

### Ejemplo 25. Importe abonado en nuestro taller con cada tipo de medio de pago, ordenado de mayor a menor

> **Nota original del PDF:** *la función `type(o)` devuelve el tipo del objeto `o`.*

```sql title="Consulta 25 — Importe por tipo de medio de pago" origen="página 3"
select sum(mp.accumulated.amount), type(mp)
from PaymentMean mp
group by type(mp)
order by sum(mp.accumulated.amount) desc
```

La función **`type(mp)`** permite agrupar polimórficamente instancias de `PaymentMean` según su subclase concreta (`Cash`, `CreditCard`, `Voucher`).

### Ejemplo 26. Listado de gastos en repuestos, de mayor a menor

```sql title="Consulta 26 — Gasto en repuestos" origen="página 3"
select s.sparePart.id, sum(s.quantity * s.sparePart.price)
from Substitution s
group by s.sparePart
order by sum(s.quantity * s.sparePart.price) desc
```

### Ejemplo 27. Tiempo trabajado en órdenes de trabajo por cada mecánico entre dos fechas

```sql title="Consulta 27 — Tiempo trabajado por mecánico entre fechas" origen="página 4"
select i.mechanic.id, sum(i.minutes)
from Intervention i
where i.workOrder.date >= ?1
    and i.workOrder.date < ?2
group by i.mechanic
```

**Explicación didáctica:** en los ejemplos 26 y 27 el PDF agrupa por la entidad completa (`s.sparePart`, `i.mechanic`) y proyecta su `.id`. Conviene tenerlo presente porque algunos motores SQL/proveedores JPA estrictos exigen que la expresión exacta proyectada (`s.sparePart.id`, `i.mechanic.id`) figure en `GROUP BY` (como sí ocurre en el ejemplo 24).

## 6. Consultas con subconsultas (ejemplos 28–30) {#consultas-subconsultas}

[Ver página 4 del PDF](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=4).

### Ejemplo 28. Todas las órdenes de trabajo cuyo tiempo total de intervención supera las 4 horas

> **Nota original del PDF:** *una orden de trabajo puede tener varias intervenciones.*

```sql title="Consulta 28 — Órdenes con más de 240 minutos totales" origen="página 4"
select a
from WorkOrder a
where a.id in (
    select i.workOrder.id
    from Intervention i
    group by i.workOrder.id
    having sum(i.minutes) > 240
)
```

Usa una subconsulta **no correlada** con `group by` + `having sum(i.minutes) > 240` (4 h = 240 min) y el operador **`in`** porque puede devolver múltiples IDs.

### Ejemplo 29. El cliente que más ha gastado en nuestro taller

```sql title="Consulta 29 — Cliente con mayor gasto (>= ALL)" origen="página 4"
select distinct mp.client
from PaymentMean mp
where (
    select sum(mp2.accumulated.amount)
    from PaymentMean mp2
    where mp2.client = mp.client
) >= ALL (
    select sum(mp3.accumulated.amount)
    from PaymentMean mp3
    group by mp3.client
)
```

### Ejemplo 30. El repuesto más utilizado (del que se ha usado mayor cantidad)

```sql title="Consulta 30 — Repuesto más utilizado (>= ALL)" origen="página 4"
select distinct s.sparePart
from Substitution s
where (
    select sum(ss.quantity)
    from Substitution ss
    where ss.sparePart = s.sparePart
) >= ALL (
    select sum(sss.quantity)
    from Substitution sss
    group by sss.sparePart
)
```

En los ejemplos 29 y 30 se repite el mismo patrón: **subconsulta correlada** (suma para la entidad actual, `mp2.client = mp.client` / `ss.sparePart = s.sparePart`) comparada con **`>= ALL`** frente a la subconsulta agrupada de todas las sumas, y **`select distinct`** para no devolver el cliente o repuesto repetido por cada medio de pago o sustitución.

## Síntesis y referencias {#sintesis}

| Patrón JPQL | Ejemplos | Regla clave |
| --- | --- | --- |
| **Atributo de *Value Object*** | 2, 20, 23, 29 | Navegación directa `c.address.city`, `mp.accumulated.amount` sin *join* |
| **Enum cualificado** | 4 | Escribir el paquete completo (`uo.ri.cws.domain.WorkOrder.WorkOrderState.FINISHED`) |
| **Intervalo de fechas semiabierto** | 5, 19, 27 | `>= inicio and < fin`; formato de literal `'YYYY-MM-DD'` |
| **`concat` anidado con `lower`** | 3, 10 | `lower(...) like concat('%', concat(?1, '%'))` |
| **Join implícito (`N:1`) vs explícito (`1:N`)** | 6–10 vs 11–14 | Punto (`.`) solo en valor único; `join` explícito para colecciones |
| ***Downcast* polimórfico `treat`** | 13 | `treat(mp as CreditCard).number` para atributos de subclase |
| **Comparación directa de entidades** | 14 | `a.vehicle.client <> mp.client` |
| **Medias sin pérdida ni truncado** | 20–22 | `left join` + `count(distinct raíz)` + `+ 0.0` |
| **Agrupación polimórfica y filtro nulo** | 24, 25 | `having a.mechanic.id is not null` y `group by type(mp)` |
| **Máximo sobre agregados** | 29–30 | `select distinct ...` + subconsulta correlada `>= ALL (select sum(...) group by ...)` |

::: pregunta ¿Por qué el ejemplo 21 escribe `(count(s) + 0.0) / count(distinct a)` en vez de `count(s) / count(a)`?
Tres motivos: (1) `+ 0.0` fuerza aritmética real (`double`) evitando división entera truncada; (2) `distinct a` evita contar varias veces una orden con múltiples intervenciones o sustituciones; y (3) combinado con `left join`, conserva las órdenes con 0 sustituciones en el denominador (p. 3).
:::

::: pregunta ¿Por qué se usa `select distinct` en los ejemplos 29 y 30?
Porque la consulta externa recorre `PaymentMean` (o `Substitution`), donde un mismo cliente (o repuesto) puede aparecer en varias filas. `distinct` garantiza una única referencia por cada cliente/repuesto ganador (p. 4).
:::

::: examen Checklist de depuración JPQL
1. ¿Los enumerados incluyen su paquete completo? (ej. 4).
2. ¿Se usa `>= inicio and < fin` en rangos de fechas? (ej. 5, 19, 27).
3. ¿Se usa `treat(alias as Subclase)` para atributos de subtipo? (ej. 13).
4. ¿En medias por entidad se aplicó `left join` + `count(distinct raíz)` + `+ 0.0`? (ej. 20–22).
5. ¿Se eliminaron grupos nulos o duplicados con `having ... is not null` / `distinct`? (ej. 19, 24, 29–30).
:::

**Enlaces al PDF original:**

- [Ejemplos 1–9 (sencillas e implícito)](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=1) · [Ejemplos 10–18 (explícito, `treat`, agregados)](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=2) · [Ejemplos 19–26 (medias, `+ 0.0`, `GROUP BY`, `type`)](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=3) · [Ejemplos 27–30 (subconsultas `IN` y `>= ALL`)](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=4).

### Cobertura y notas de revisión

- **Páginas analizadas:** 1–4 (100 % del PDF `ES. JPQL. Ejemplos de consultas.pdf`).
- **Figuras extraídas:** 0 (el PDF contiene únicamente texto y código JPQL).
- **Consultas incluidas:** 30 de 30 (numeración original 1–30 conservada íntegramente).
- **Matices y observaciones sobre el original:**
  1. En el **ejemplo 5** (p. 1), la nota indica `"2012-10-01"` como ejemplo de formato mientras que la consulta filtra `>= '2012-11-01' and < '2012-12-01'`.
  2. En el **ejemplo 9** (p. 1), no se incluye `distinct` en `select b.client`, por lo que un cliente con varios bonos con saldo positivo podría repetirse.
  3. En los **ejemplos 26 y 27** (p. 3–4), se proyecta el atributo `.id` (`s.sparePart.id`, `i.mechanic.id`) mientras `group by` agrupa por la entidad (`s.sparePart`, `i.mechanic`), a diferencia del ejemplo 24 que agrupa por `a.mechanic.id`.
  4. El **ejemplo 16** (p. 2) aplica la resta de fechas `a.invoice.date - a.date` bajo la nota del propio PDF de que devuelve días (sujeto al soporte del dialecto/SGBD subyacente).
