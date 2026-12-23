---
bloque: 02-jpa
unidad: 08-ejemplos-de-consultas-jpql
id_unidad: jpa-ejemplos-de-consultas-jpql
fuente_pdf: ES. JPQL. Ejemplos de consultas.pdf
paginas_revisadas: 1-4
estado: Activa
cargar_cuando: escribir o revisar consultas JPQL sobre CarWorkshop (enumerados, fechas, LIKE parametrizado, treat(), comparación de entidades, medias con left join/+ 0.0, GROUP BY/type() o subconsultas IN y >= ALL)
---

# Reglas de código — Ejemplos de consultas JPQL

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Aplicar con exactitud los patrones prácticos verificados en las 30 consultas JPQL oficiales de *CarWorkshop* para evitar errores de sintaxis, pérdida de precisión decimal, conteos duplicados y filtros incorrectos.
- **Reglas críticas (máxima prioridad):**
  - `JPA-U08-MUST-01`: Cualificar siempre los **enumerados** con su paquete completo en JPQL.
  - `JPA-U08-MUST-02`: Filtrar intervalos de fechas con rango **semiabierto** (`>= inicio and < fin`).
  - `JPA-U08-MUST-03`: Usar **`treat(alias as Subclase)`** para acceder a atributos propios de una subclase.
  - `JPA-U08-MUST-04` y `JPA-U08-MUST-05`: En medias por entidad raíz, usar **`left join`**, **`count(distinct entidadRaiz)`** y **`+ 0.0`** en numeradores enteros.
  - `JPA-U08-MUST-06` y `JPA-U08-MUST-07`: Usar **`distinct`** en conteos/proyecciones afectados por multiplicidad de joins y **`type(alias)`** para agrupar por subtipo.
- **Dependencias con otras fichas:** Complementa y ejemplifica [06-consultas-con-jpql.md](06-consultas-con-jpql.md).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JPA-U08-MUST-01` | Escribir los literales de enumerado en JPQL con su **nombre cualificado completo** (paquete + clase envolvente + enum + constante). | Predicados sobre enums | Confirmar paquete completo en toda constante enum JPQL. | `PDF p. 1 (ej. 4)`, `unidad.md#consultas-sencillas` |
| `JPA-U08-MUST-02` | Expresar los intervalos de fechas mediante **rango semiabierto** (`>= inicio and < fin`). | Filtros temporales | Verificar `>=` en límite inferior y `<` en límite superior. | `PDF p. 1 (ej. 5), p. 3 (ej. 19), p. 4 (ej. 27)`, `unidad.md#consultas-sencillas` |
| `JPA-U08-MUST-03` | Usar **`treat(alias as Subclase)`** cuando se acceda en JPQL a un atributo específico de una subclase a través de una referencia de su superclase. | Consultas polimórficas | Revisar accesos a atributos de subtipo (`CreditCard.number`). | `PDF p. 2 (ej. 13)`, `unidad.md#navegacion-join-explicito` |
| `JPA-U08-MUST-04` | En medias por entidad raíz que deban incluir entidades con 0 elementos hijos, usar **`left join`** y **`count(distinct entidadRaiz)`** en el denominador. | Medias agregadas | Comprobar `left join` y `count(distinct ...)` en la consulta. | `PDF p. 3 (ej. 20-22)`, `unidad.md#funciones-agregacion` |
| `JPA-U08-MUST-05` | Convertir numeradores enteros (`count(...)` o `sum(entero)`) a `double` sumando **`+ 0.0`** antes de dividir cuando se espera una media decimal. | Medias agregadas | Verificar `+ 0.0` en divisiones de `count` o `sum` entero. | `PDF p. 3 (ej. 21-22)`, `unidad.md#funciones-agregacion` |
| `JPA-U08-MUST-06` | Usar **`distinct`** dentro de `count(distinct ...)` cuando los joins o el origen `N` puedan repetir la entidad contada, y **`select distinct`** al proyectar el lado `N:1` en consultas `>= ALL`. | Conteos y subconsultas | Auditar `count(...)` y `select` con joins o subconsultas. | `PDF p. 3 (ej. 19-22), p. 4 (ej. 29-30)`, `unidad.md#funciones-agregacion` |
| `JPA-U08-MUST-07` | Usar **`type(alias)`** tanto en `SELECT` como en `GROUP BY` al agregar resultados por tipo concreto de una jerarquía de entidades. | Agrupación polimórfica | Comprobar `type(mp)` en `SELECT` y `GROUP BY`. | `PDF p. 3 (ej. 25)`, `unidad.md#consultas-group-by` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JPA-U08-CONV-01` | Para búsqueda parcial insensible a mayúsculas con parámetro, combinar `lower(...)` con `concat` anidado. | `where lower(s.sparePart.description) like concat('%', concat(?1, '%'))` | Búsqueda textual | `PDF p. 1 (ej. 3), p. 2 (ej. 10)`, `unidad.md#navegacion-join-implicito` |
| `JPA-U08-CONV-02` | Comparar entidades directamente con `=` / `<>` en lugar de comparar manualmente sus campos internos. | `where a.vehicle.client <> mp.client` | Comparación de identidad | `PDF p. 2 (ej. 14)`, `unidad.md#navegacion-join-explicito` |
| `JPA-U08-CONV-03` | Usar el formato ISO `'YYYY-MM-DD'` cuando se incluya un literal constante de fecha. | `where a.date >= '2012-11-01' and a.date < '2012-12-01'` | Literales de fecha | `PDF p. 1 (ej. 5)`, `unidad.md#consultas-sencillas` |
| `JPA-U08-CONV-04` | Excluir grupos nulos en agregaciones sobre asociaciones opcionales (`WorkOrder.mechanic`). | `group by a.mechanic.id having a.mechanic.id is not null` | Agrupación | `PDF p. 3 (ej. 24)`, `unidad.md#consultas-group-by` |
| `JPA-U08-CONV-05` | Obtener máximos sobre sumas por grupo mediante subconsulta correlada comparada con `>= ALL (...)` (conservando empates). | `where (select sum(...) where ...) >= ALL (select sum(...) group by ...)` | Subconsultas | `PDF p. 4 (ej. 29-30)`, `unidad.md#consultas-subconsultas` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JPA-U08-NO-01` | Usar constantes enum sin paquete completo en JPQL (`where a.state = FINISHED`). | El PDF exige el nombre cualificado completo para enumerados. | Escribir `uo.ri.cws.domain.WorkOrder.WorkOrderState.FINISHED`. | `PDF p. 1 (ej. 4)`, `unidad.md#consultas-sencillas` |
| `JPA-U08-NO-02` | Dividir `count(s) / count(distinct a)` o `sum(s.quantity) / count(distinct a)` sin `+ 0.0` al calcular una media. | Produce una **división entera** que trunca los decimales. | Escribir `(count(s) + 0.0) / count(distinct a)` o `sum(s.quantity + 0.0) / count(distinct a)`. | `PDF p. 3 (ej. 21-22)`, `unidad.md#funciones-agregacion` |
| `JPA-U08-NO-03` | Usar `inner join` cuando la media debe incluir entidades con 0 elementos relacionados. | Descarta del denominador las entidades sin hijos y distorsiona la media. | Usar `left join` y `count(distinct entidadRaiz)`. | `PDF p. 3 (ej. 20-22)`, `unidad.md#funciones-agregacion` |
| `JPA-U08-NO-04` | Acceder directamente a `mp.number` sobre una referencia de superclase `PaymentMean`. | `number` pertenece solo a `CreditCard`, no a `PaymentMean`. | Usar `treat(mp as CreditCard).number`. | `PDF p. 2 (ej. 13)`, `unidad.md#navegacion-join-explicito` |
| `JPA-U08-NO-05` | Omitir `distinct` en `count(...)` sobre un join que multiplica filas (p. ej. `count(i.workOrder)` o `count(a)` en ej. 19–22). | Cuenta varias veces la misma orden o cliente. | Escribir `count(distinct i.workOrder)` / `count(distinct a)`. | `PDF p. 3 (ej. 19-22)`, `unidad.md#funciones-agregacion` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### 1. `JPA-U08-NO-02`, `JPA-U08-NO-03` y `JPA-U08-NO-05` — Media de sustituciones por orden

**PROHIBIDO (MAL):**

```sql
-- Trunca decimales, ignora órdenes sin intervenciones y repite órdenes
select count(s) / count(a)
from WorkOrder a
    join a.interventions i
    join i.substitutions s
```

**OBLIGATORIO (BIEN):**

```sql
select (count(s) + 0.0) / count(distinct a)
from WorkOrder a
    left join a.interventions i
    left join i.substitutions s
```

#### 2. `JPA-U08-NO-04` — Acceso a atributo de subclase

**PROHIBIDO (MAL):**

```sql
select a
from Charge c join c.invoice f join f.workOrders a join c.paymentMean mp
where mp.number = ?1
```

**OBLIGATORIO (BIEN):**

```sql
select a
from Charge c join c.invoice f join f.workOrders a join c.paymentMean mp
where treat(mp as CreditCard).number = ?1
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JPA-U08-IF-01` | Se navega por un *Value Object* embebido (`address`, `accumulated`) | Usar notación con punto directamente (`c.address.city`, `mp.accumulated.amount`) sin `join` explícito. | `PDF p. 1 (ej. 2), p. 3 (ej. 20)`, `unidad.md#consultas-sencillas` |
| `JPA-U08-IF-02` | Se busca una condición sobre un agregado de una entidad con múltiples filas (p. ej. tiempo total > 4 h) | Agrupar en una subconsulta con `GROUP BY` + `HAVING sum(...) > 240` y filtrar la externa con `in (...)`. | `PDF p. 4 (ej. 28)`, `unidad.md#consultas-subconsultas` |
| `JPA-U08-IF-03` | La consulta externa parte de una entidad hija (`Voucher`, `PaymentMean`, `Substitution`) y proyecta el padre (`client`, `sparePart`) | Añadir **`distinct`** si se requiere evitar duplicados cuando un padre tiene múltiples hijos (como en ej. 29–30). | `PDF p. 1 (ej. 9), p. 4 (ej. 29-30)`, `unidad.md#consultas-subconsultas` |

## 6. Contratos técnicos exactos

No introduce nuevos contratos de arquitectura ni paquetes; todas las consultas JPQL del documento se integran en las `named-query` de `orm.xml` siguiendo [06-consultas-con-jpql.md](06-consultas-con-jpql.md) y [07-arquitectura.md](07-arquitectura.md).

## 7. Excepciones, transacciones y ciclo de vida

No aplica en esta unidad (documento dedicado exclusivamente a patrones de consulta JPQL).

## 8. Límites, erratas y ambigüedades de la fuente

- En el **ejemplo 5** (p. 1), la nota indica `"2012-10-01"` y la consulta usa `'2012-11-01'` y `'2012-12-01'`.
- En el **ejemplo 9** (p. 1), `select b.client` no incluye `distinct` (podría repetir clientes con varios bonos con saldo).
- En los **ejemplos 26 y 27** (p. 3–4), se proyecta `.id` mientras se agrupa por la entidad completa (`s.sparePart`, `i.mechanic`); conviene verificar la compatibilidad con el SGBD/proveedor si exige coincidencia exacta en `GROUP BY`.
- En el **ejemplo 16** (p. 2), `a.invoice.date - a.date` asume la nota del PDF de que la resta de fechas devuelve días (dependiente del SGBD/dialecto).

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JPA-U08-MUST-01`: Todos los enumerados JPQL incluyen su paquete completo.
- [ ] `PASS / FAIL` — `JPA-U08-MUST-02`: Todos los intervalos de fechas usan rango semiabierto (`>= inicio and < fin`).
- [ ] `PASS / FAIL` — `JPA-U08-MUST-03`: Todo acceso a atributos de subclase desde superclase usa `treat(alias as Subclase)`.
- [ ] `PASS / FAIL` — `JPA-U08-MUST-04`: Medias por entidad raíz que incluyen ceros usan `left join` + `count(distinct entidadRaiz)`.
- [ ] `PASS / FAIL` — `JPA-U08-MUST-05`: Divisiones sobre `count(...)` o `sum(entero)` añaden `+ 0.0` cuando se requiere resultado decimal.
- [ ] `PASS / FAIL` — `JPA-U08-MUST-06`: Conteos afectados por joins usan `count(distinct ...)` y proyecciones `>= ALL` usan `select distinct`.
- [ ] `PASS / FAIL` — `JPA-U08-MUST-07`: Agrupaciones polimórficas usan `type(alias)` en `SELECT` y `GROUP BY`.
- [ ] `PASS / FAIL` — `JPA-U08-CONV-01`: Búsquedas parciales insensibles usan `lower(...) like concat('%', concat(?1, '%'))`.
- [ ] `PASS / FAIL` — `JPA-U08-CONV-02`: Identidad de entidades comparada directamente con `=` / `<>`.
- [ ] `PASS / FAIL` — `JPA-U08-CONV-03`: Literales de fecha en formato `'YYYY-MM-DD'`.
- [ ] `PASS / FAIL` — `JPA-U08-CONV-04`: Grupos nulos en asociaciones opcionales filtrados (`is not null`).
- [ ] `PASS / FAIL` — `JPA-U08-CONV-05`: Máximos sobre sumas por grupo implementados con subconsulta correlada y `>= ALL`.
- [ ] `PASS / FAIL` — `JPA-U08-NO-01`: Ausencia de enums sin paquete en JPQL.
- [ ] `PASS / FAIL` — `JPA-U08-NO-02`: Ausencia de división entera sin `+ 0.0` en medias.
- [ ] `PASS / FAIL` — `JPA-U08-NO-03`: Ausencia de `inner join` donde deban incluirse entidades con 0 hijos.
- [ ] `PASS / FAIL` — `JPA-U08-NO-04`: Ausencia de acceso directo a atributos de subclase sin `treat(...)`.
- [ ] `PASS / FAIL` — `JPA-U08-NO-05`: Ausencia de `count(...)` sin `distinct` sobre joins con multiplicidad.
- [ ] `PASS / FAIL` — `JPA-U08-IF-01`: *Value Objects* navegados directamente con punto (o `N/A`).
- [ ] `PASS / FAIL` — `JPA-U08-IF-02`: Condiciones sobre agregados de hijos resueltas con `in (select ... group by ... having ...)` (o `N/A`).
- [ ] `PASS / FAIL` — `JPA-U08-IF-03`: `distinct` añadido al proyectar el padre desde el hijo cuando se requieren resultados únicos (o `N/A`).
