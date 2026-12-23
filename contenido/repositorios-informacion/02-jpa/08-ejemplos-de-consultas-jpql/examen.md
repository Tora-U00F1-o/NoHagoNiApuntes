---
asignatura: Repositorios de Información
titulo: Ejemplos de consultas JPQL — claves de examen
resumen: Qué dominar, detectar y evitar al escribir y depurar las 30 consultas JPQL de CarWorkshop, con trampas típicas, tabla de errores y enlaces a apuntes y test.
fuente: ES. JPQL. Ejemplos de consultas.pdf
---

# Ejemplos de consultas JPQL — claves de examen

Esta guía complementa al [resumen](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql&vista=resumen) y a los [apuntes completos](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql) de **Ejemplos de consultas JPQL**. Se centra en **detectar fallos en consultas reales**, **elegir el patrón correcto** y **evitar las trampas más frecuentes**.

## 1. Consultas sencillas, enumerados y fechas {#claves-sencillas}

Ampliación: [1. Consultas sencillas (1–5)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#consultas-sencillas).

- **Qué saber:**
  - `c.address.city` (ej. 2) funciona porque `address` es un *Value Object* embebido, no una colección ni una asociación.
  - **Enumerados (ej. 4):** deben escribirse **con paquete completo**: `uo.ri.cws.domain.WorkOrder.WorkOrderState.FINISHED` (o `uo.ri.cws.domain.Invoice.InvoiceState.ISSUED`).
  - **Fechas (ej. 5, 19, 27):** literales con formato ISO `'YYYY-MM-DD'` (`'2012-11-01'`) y rangos **semiabiertos**: `a.date >= '2012-11-01' and a.date < '2012-12-01'`.
  - **Búsqueda textual insensible a mayúsculas (ej. 3, 10):** `lower(campo) like '%nissan%'` o con parámetro `lower(campo) like concat('%', concat(?1, '%'))`.

## 2. Joins implícitos, joins explícitos, `treat()` y comparación de entidades {#claves-joins}

Ampliación: [2. Join implícito (6–10)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#navegacion-join-implicito) · [3. Join explícito (11–14)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#navegacion-join-explicito).

- **Qué distinguir:**
  - **Join implícito (`.`):** válido en `s.intervention.workOrder.vehicle` (ej. 10) porque los tres pasos son `N:1`.
  - **Join explícito (`join`):** obligatorio en `from Invoice f join f.workOrders a` (ej. 11) porque `workOrders` es una colección.
  - **`treat(mp as CreditCard).number` (ej. 13):** imprescindible cuando la referencia estática es la superclase (`PaymentMean`) y el atributo (`number`) solo existe en una subclase (`CreditCard`).
  - **Comparación directa de entidades (ej. 14):** `where a.vehicle.client <> mp.client` detecta incoherencias comparando identidad de entidades directamente.
  - **Invertir el punto de partida (ej. 9):** partir de `Voucher b` y proyectar `b.client` evita recorrer una colección desde `Client`.

## 3. Agregaciones, `left join`, `count(distinct ...)` y el truco `+ 0.0` {#claves-agregaciones}

Ampliación: [4. Funciones de agregación (15–22)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#funciones-agregacion).

- **Qué aplicar siempre en medias por entidad (ej. 20–22):**

| Elemento | Por qué es necesario | Qué falla si lo quitas |
| --- | --- | --- |
| **`left join`** | Incluye clientes/órdenes con **0** elementos asociados | El `inner join` los excluye e infla artificialmente la media |
| **`count(distinct raíz)`** | Cuenta cada cliente/orden **una sola vez** | Los joins duplican filas y reducen erróneamente la media |
| **`+ 0.0`** en numerador entero | Convierte `Long`/`Integer` a `double` | División entera que **trunca los decimales** (ej. 21 y 22) |

- **Otros detalles clave:**
  - `count(distinct i.workOrder)` (ej. 19): evita contar varias veces una misma orden atendida en varias intervenciones por el mismo mecánico.
  - `avg(a.invoice.date - a.date)` (ej. 16): según la nota del PDF, la resta de dos fechas devuelve días.
  - `a.amount = (select max(aa.amount) from WorkOrder aa)` (ej. 17): devuelve la orden más cara (o todas si hay empate).

::: examen Trampa de los ejemplos 21 y 22
En `(count(s) + 0.0) / count(distinct a)` y `sum(s.quantity + 0.0) / count(distinct a)`, quitar el **`+ 0.0`** hace que JPQL realice una **división entera** y pierda la parte decimal.
:::

## 4. `GROUP BY`, `HAVING`, `type()` y subconsultas `IN` / `>= ALL` {#claves-group-by-subconsultas}

Ampliación: [5. `GROUP BY` y `HAVING` (23–27)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#consultas-group-by) · [6. Subconsultas (28–30)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#consultas-subconsultas).

- **Qué saber:**
  - **`having a.mechanic.id is not null` (ej. 24):** descarta el grupo de órdenes terminadas que ya no tienen mecánico asignado.
  - **`type(mp)` (ej. 25):** devuelve el tipo concreto de entidad en una jerarquía polimórfica; debe aparecer tanto en `SELECT` como en `GROUP BY`.
  - **`in (select ... group by ... having sum(i.minutes) > 240)` (ej. 28):** convierte 4 horas a **240 minutos** y suma todas las intervenciones de cada orden.
  - **Máximo sobre agregados (ej. 29 y 30):** patrón **`select distinct ... where (subconsulta correlada) >= ALL (subconsulta agrupada)`**. `distinct` evita filas repetidas de la entidad cuando la tabla externa tiene varias filas para el mismo cliente/repuesto; `>= ALL` conserva también posibles empates.

## 5. Tabla de trampas y errores frecuentes {#errores-frecuentes}

| Error frecuente | Corrección | Ejemplo |
| --- | --- | --- |
| Escribir `where a.state = FINISHED` sin paquete | `uo.ri.cws.domain.WorkOrder.WorkOrderState.FINISHED` | [ej. 4](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#consultas-sencillas) |
| Usar `<= '2012-11-30'` para filtrar noviembre | Rango semiabierto `>= '2012-11-01' and < '2012-12-01'` | [ej. 5](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#consultas-sencillas) |
| Escribir `mp.number = ?1` sobre `PaymentMean` | `treat(mp as CreditCard).number = ?1` | [ej. 13](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#navegacion-join-explicito) |
| Usar `count(i.workOrder)` sin `distinct` | `count(distinct i.workOrder)` | [ej. 19](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#funciones-agregacion) |
| Usar `inner join` o `count(a)` sin `distinct` en medias | `left join` + `count(distinct a)` | [ej. 20–22](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#funciones-agregacion) |
| Omitir `+ 0.0` al dividir `count(s)` o `sum(s.quantity)` | Añadir `+ 0.0` para división en `double` | [ej. 21–22](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#funciones-agregacion) |
| Olvidar `having a.mechanic.id is not null` | Excluir el grupo de órdenes sin mecánico asignado | [ej. 24](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#consultas-group-by) |
| Omitir `distinct` en el `select` de `>= ALL` | `select distinct mp.client` / `select distinct s.sparePart` | [ej. 29–30](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#consultas-subconsultas) |

## 6. Límites y matices del documento original {#limites-y-matices}

- En el **ej. 5** (p. 1), la nota cita `"2012-10-01"` y la consulta usa `'2012-11-01'` y `'2012-12-01'`.
- En el **ej. 9** (p. 1), `select b.client` puede repetir clientes con varios bonos positivos al no incluir `distinct`.
- En los **ej. 26–27** (p. 3–4), se proyecta `.id` mientras se agrupa por la entidad completa (`s.sparePart`, `i.mechanic`); ten en cuenta la posible exigencia estricta de algunos SGBD/proveedores.
- En el **ej. 16** (p. 2), la resta de fechas (`a.invoice.date - a.date`) depende de la nota del PDF de que devuelve días.

## Enlaces de estudio y práctica {#enlaces-estudio}

- **Apuntes completos:** [Ejemplos de consultas JPQL](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql)
- **Resumen:** [Ejemplos de consultas JPQL — resumen](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql&vista=resumen)
- **Cuestionarios de práctica:** [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-ejemplos-de-consultas-jpql--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-ejemplos-de-consultas-jpql--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-ejemplos-de-consultas-jpql--dificil)
- **PDF original:** [ES. JPQL. Ejemplos de consultas.pdf](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf)
