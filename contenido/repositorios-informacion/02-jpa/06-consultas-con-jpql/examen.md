---
asignatura: Repositorios de Información
titulo: Consultas con JPQL — claves de examen
resumen: Qué dominar, distinguir, aplicar y evitar en Consultas con JPQL, con reglas clave, errores frecuentes y enlaces a los apuntes y test.
fuente: ES. JPQL.pdf
---

# Consultas con JPQL — claves de examen

Esta guía complementa al [resumen](?u=repositorios-informacion%2Fjpa-consultas-con-jpql&vista=resumen) y a los [apuntes completos](?u=repositorios-informacion%2Fjpa-consultas-con-jpql) de la unidad **Consultas con JPQL**. No promete qué preguntará el profesor ni sustituye la lectura del material: ordena qué **saber**, **distinguir**, **aplicar**, **depurar en código y consultas** y **evitar** al resolver ejercicios prácticos y cuestionarios.

## 1. Preparación, API `Query`, parámetros seguros y ejecución {#claves-preparacion-ejecucion}

Ampliación en los apuntes: [1. Preparación, parámetros seguros, ejecución y consultas con nombre](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#preparacion-y-ejecucion) · [Tres formas de consultar](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#tres-formas-de-consultar-en-jpa-p-3) · [Parámetros seguros](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#parametros-seguros-frente-a-inyeccion-sql-p-6-8) · [`getSingleResult()`](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#ejecucion-y-la-trampa-de-getsingleresult-p-9-10) · [Consultas con nombre](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#consultas-con-nombre-createnamedquery-p-11-12).

- **Qué saber:**
  - En JPA existen tres vías de consulta: **JPQL** (`em.createQuery(jpql, Vehicle.class)`), **API Criteria** (`CriteriaBuilder` / `CriteriaQuery` / `Root` + `em.createQuery(query)`) y **SQL nativo** (`em.createNativeQuery(sql, Vehicle.class)`).
  - La interfaz `Query` / `TypedQuery` funciona con **interfaz fluida**: la consulta solo se ejecuta al invocar `getResultList()`, `getResultStream()`, `getSingleResult()` o `executeUpdate()`.
  - Métodos de configuración visibles en la interfaz `Query` (p. 5): `setFirstResult(int)`, `setMaxResults(int)`, `setFlushMode(FlushModeType)`, `setHint(String, Object)` y las sobrecargas `setParameter(...)` (por `int` o `String`, y con `Calendar`/`Date` + `TemporalType`).
  - Las consultas con nombre se declaran con `@NamedQuery` sobre la entidad o externalizadas en `orm.xml` mediante `<named-query name="...">`, y se ejecutan con `createNamedQuery(nombre, Clase.class)`.
- **Qué distinguir:**
  - **SQL nativo frente a JPQL:** en el ejemplo de p. 3, SQL nativo consulta la tabla `TVEHICLES` y la columna `MAKE` (`select v.* from TVEHICLES v where v.MAKE like 'Ford%'`), mientras que JPQL consulta la entidad `Vehicle` y el atributo `make` (`select v from Vehicle v where v.make like 'Ford%'`).
  - **Parámetros por nombre (`:param`) frente a parámetros por posición (`?1`):** ambos evitan la inyección SQL. Los posicionales **empiezan en 1**, nunca en 0.
  - **`getSingleResult()` frente a `getResultStream().findFirst()`:**
    - `getSingleResult()` exige **exactamente 1 fila** (p. ej. `select count(w) from WorkOrder w`). Con 0 filas lanza `NoResultException`; con más de 1 lanza `NonUniqueResultException`.
    - `getResultStream().findFirst()` gestiona búsquedas de **0..1 resultados** (p. ej. `findByNif`) devolviendo `Optional<T>`, o `null` si se encadena `.orElse(null)`.
- **Cómo depurar código Java JPA:**
  - Si ves una concatenación como `"... where w.description like '" + search + "'"`, identifica vulnerabilidad de **inyección SQL**: una entrada como `"brake' or '1' = '1"` altera la lógica del `WHERE` y filtra órdenes de otros mecánicos incluso aunque `mechanicId` sí esté parametrizado con `:mechanicId`.
  - Si un método `findByNif` devuelve `Client` o `Optional<Client>` y usa `getSingleResult()`, el fallo aparecerá cuando el NIF no exista (`NoResultException`). Sustitúyelo por `getResultStream().findFirst()` (+ `.orElse(null)` si la firma no es `Optional`).

::: aviso Ojo con el índice de los parámetros posicionales
En JPQL se escribe `?1`, `?2`, ... y se enlaza con `.setParameter(1, ...)`, `.setParameter(2, ...)`. Usar `?0` o `setParameter(0, ...)` es un error clásico heredado de los índices de arrays en Java.
:::

::: examen Regla de seguridad y cardinalidad al ejecutar consultas
Antes de dar por buena una consulta Java/JPA, comprueba tres cosas en orden: (1) ¿todas las entradas variables usan `:nombre` o `?1`?, (2) ¿se llama a un método ejecutor (`getResultList`, `getResultStream`, `getSingleResult`)?, y (3) si usa `getSingleResult()`, ¿es imposible que la consulta devuelva 0 o más de 1 fila?
:::

## 2. Consultas básicas, precedencia y funciones JPQL 3.2 {#claves-consultas-basicas}

Ampliación en los apuntes: [2. Consultas básicas](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#consultas-basicas) · [`FROM`](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#from-p-16) · [`WHERE` y colecciones](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#where-y-restricciones-sobre-colecciones-p-17-20) · [Funciones JPQL 3.2](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#funciones-estandar-jpql-3-2-p-21) · [`ORDER BY`](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#ordenacion-order-by-p-22).

- **Qué saber:**
  - Flujo lógico de una consulta básica (p. 15): `FROM` (origen de datos) → `WHERE` (filtrado de filas/objetos) → `SELECT` (proyección).
  - En `FROM` se nombra **la entidad** (no la tabla), el **alias es obligatorio** (`Vehicle v` o `Vehicle as v`) y las consultas son **polimórficas** (`select pm from PaymentMean pm` devuelve todas sus subclases).
  - Predicados de `WHERE` tratados en p. 17–20: `=`, `between`, `in`, `is null`, `is not null`, `not like ... escape '!'`, aritmética, y predicados sobre colecciones (`is not empty`, `member of`, `size(...)`).
  - Ordenación: `order by ... asc|desc`, con `asc` por defecto.
- **Qué regla aplicar — precedencia de operadores (Figura 4, p. 19):**
  1. Navegación `.` (máxima prioridad).
  2. Unarios `+`, `-`.
  3. `*`, `/`.
  4. Binarios `+`, `-`.
  5. Concatenación `||` (añadido en JPA 3.2+).
  6. Comparaciones y predicados: `=`, `<>`, `<`, `>`, `<=`, `>=`, `[NOT] BETWEEN`, `[NOT] LIKE`, `[NOT] IN`, `IS [NOT] NULL`, `IS [NOT] EMPTY`, `[NOT] MEMBER [OF]`, `[NOT] EXISTS`.
  7. `NOT`.
  8. `AND`.
  9. `OR` (mínima prioridad).
- **Qué distinguir — funciones estándar JPQL 3.2 (Figura 5, p. 21):**
  - **Cadenas:** `UPPER`, `LOWER`, `LENGTH`, `CONCAT`, `SUBSTRING(s, start [, length])`, `TRIM([[LEADING | TRAILING | BOTH] [char] FROM] s)`, `LOCATE(search, s [, start])` y las novedades 3.2 **`LEFT`**, **`RIGHT`**, **`REPLACE`**. Las posiciones de cadena **empiezan en 1**.
  - **Números:** `ABS`, `SQRT`, `MOD`, `CEILING`, `FLOOR`, `ROUND(n, digits)`, `SIGN`, `EXP`, `LN`, `POWER`.
  - **Fecha y hora:** `CURRENT_DATE`, `CURRENT_TIME`, `CURRENT_TIMESTAMP`, `LOCAL DATE`, `LOCAL TIME`, `LOCAL DATETIME` y `EXTRACT(field FROM d)` (`YEAR`, `QUARTER`, `MONTH`, `WEEK`, `DAY`, `HOUR`, `MINUTE`, `SECOND`, `DATE`, `TIME`).
  - **Colecciones y mapas:** `SIZE(collection)`, `INDEX(listAlias)` (requiere lista anotada con `@OrderColumn`), `KEY(mapAlias)`, `VALUE(mapAlias)`, `ENTRY(mapAlias)` (**restringida a `SELECT`**).
  - **Entidades y conversiones:** `TYPE(e)`, `TREAT(path AS Subtype)` y las novedades 3.2 **`ID(e)`**, **`VERSION(e)`**, **`CAST(expr AS STRING)`**, **`CAST(stringExpr AS INTEGER | LONG | FLOAT | DOUBLE)`**.
  - **Nulos, condicionales y BD:** `COALESCE`, `NULLIF`, `CASE WHEN ... THEN ... ELSE ... END`, `CASE x WHEN ... THEN ... ELSE ... END`, agregados (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) y `FUNCTION('name', args...)` (invocación estándar a función específica del SGBD).
- **Cómo interpretar `escape` en `LIKE`:** en `s.code not like 'BR!_%' escape '!'`, el carácter `!` hace que `_` se interprete literalmente como guion bajo y no como comodín de un solo carácter; `%` sigue actuando como comodín de cualquier secuencia.

## 3. Proyecciones e instanciación dinámica en `SELECT` {#claves-proyecciones}

Ampliación en los apuntes: [3. Proyecciones e instanciación dinámica en `SELECT`](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#proyecciones).

- **Qué saber y distinguir entre los 4 tipos de proyección:**
  1. **Una única entidad (`select v from Vehicle v`):** devuelve instancias de `Vehicle` en **estado persistente**, permitiendo seguir navegando por su grafo asociado.
  2. **Varios tipos (`select w, i from ...`):** devuelve `List<Object[]>`, donde cada elemento del array corresponde al orden del `SELECT`.
  3. **Proyección escalar (`select w.id, w.description, w.amount.amount ...`):** devuelve atributos, cálculos o funciones (`distinct`, `LOCAL DATETIME`, `CURRENT_DATE`, `upper(...)`).
  4. **Instanciación dinámica (`select new paquete.Clase(...)`):** construye un objeto **no entidad** (DTO o Java `record`) directamente en la consulta.
- **Cómo leer y comprobar `select new` (p. 26):**
  - El nombre de la clase/record debe llevar el **paquete completo** (`uo.ri.WorkOrderInterventionSummary`).
  - Los argumentos proyectados deben encajar con el constructor del DTO o los componentes del `record`. En el ejemplo de p. 26: `i.workOrder.id` → `String`, `count(i)` → `Long`, `avg(i.minutes)` → `Double`.
  - Si hay funciones de agregación mezcladas con `i.workOrder.id`, se requiere `group by i.workOrder.id`.
- **Error típico:** escribir `select w, i from WorkOrder w, Intervention i` sin condición en `WHERE` ni `JOIN` produce un **producto cartesiano** sin sentido entre todas las órdenes y todas las intervenciones.

## 4. Consultas sobre varias entidades: joins y `JOIN FETCH` {#claves-joins}

Ampliación en los apuntes: [4. Consultas sobre varias entidades](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#consultas-varias-entidades) · [Explícitos](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#4-1-joins-explicitos-en-from-p-30-32) · [Implícitos](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#4-2-joins-implicitos-con-p-33-35) · [*Theta*](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#4-3-estilo-theta-en-where-p-36) · [`JOIN FETCH`](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#4-4-join-fetch-en-from-p-37-38).

- **Qué distinguir — los 4 estilos de join en JPQL:**

| Estilo | Cuándo usarlo | Comportamiento SQL / regla crítica |
| --- | --- | --- |
| **Explícito en `FROM`** (`join` / `left join`) | Al recorrer colecciones o controlar `INNER` vs `LEFT OUTER` | El mapeador traduce entidades a tablas, asociaciones a `ON` y entidades proyectadas a todas sus columnas mapeadas (p. 32) |
| **Implícito con `.`** | Navegar en `SELECT`/`WHERE` por rutas de **valor único** | **Solo `N:1` o `1:1`**. Prohibido atravesar colecciones. Cada salto genera un `INNER JOIN` implícito |
| **Estilo *theta* en `WHERE`** | Unir entidades **sin asociación mapeada** | Ejemplo p. 36: `from Client c, Mechanic m where c.nif.value = m.nif.value` |
| **`JOIN FETCH` en `FROM`** | Precargar una colección *lazy* en **una consulta concreta** | Cambia la carga perezosa solo para esa consulta; sujeto a 3 restricciones estrictas |

- **Cómo interpretar la tabla de `INNER JOIN` frente a `LEFT OUTER JOIN` (Figura 6, p. 29):**
  - Con `TWORKORDERS` (`W1` con 3 intervenciones `I1, I2, I3`; `W2` con 1 intervención `I4`; `W3` sin intervenciones):
    - `INNER JOIN` devuelve **4 filas** (`W1` tres veces y `W2` una vez). `W3` desaparece.
    - `LEFT OUTER JOIN` devuelve **5 filas** (las 4 anteriores más `W3` con `NULL` en `i.ID`, `i.WORKORDER_ID` e `i.MINUTES`).
- **Cómo depurar rutas con `.` (p. 34):**
  - Válida: `w.vehicle.id` o `i.workOrder.vehicle.make` (cada paso es `N:1` o `1:1`).
  - Inválida: `vehicle.workOrders.invoice` (atraviesa la colección `workOrders`). Solución: declarar un join explícito `from Vehicle v join v.workOrders w` y usar `w.invoice`.

::: examen Las 3 limitaciones estrictas de `JOIN FETCH` (p. 38)
1. **No puede declarar alias** (no se permite `left join fetch c.vehicles v`).
2. **Evita precargar varias colecciones en paralelo** (p. ej. `c.vehicles` y `c.paymentMeans` en la misma consulta), porque los joins SQL multiplican el número de filas.
3. Los *fetch joins* sobre colecciones repiten referencias a la entidad raíz en el resultado: **usa `DISTINCT`** (`select distinct c from Client c left join fetch c.vehicles ...`).
:::

## 5. Agregación, `GROUP BY` y `HAVING` {#claves-agregados}

Ampliación en los apuntes: [5. Consultas con agregados](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#consultas-con-agregados).

- **Qué saber:**
  - Funciones de agregación en `SELECT`: `count()`, `min()`, `max()`, `sum()` y `avg()`. Se admite `count(distinct v.make)` (p. 40).
  - **Orden lógico exacto (Figura 8, p. 41):** `JOIN` → `WHERE` (filtra filas individuales) → `GROUP BY` (forma grupos) → funciones de agregación (calcula sobre cada grupo) → `HAVING` (filtra grupos) → `SELECT` (proyecta resultados).
- **Qué regla aplicar:**
  - **`GROUP BY` (p. 43):** toda expresión que aparezca en `SELECT` debe ser **una función de agregado** o **figurar en `GROUP BY`**.
  - **`HAVING` (p. 44):** solo puede filtrar **grupos** usando funciones de agregación o expresiones presentes en `GROUP BY`.
- **Qué distinguir:** `WHERE` actúa **antes** de agrupar (p. ej. `where w.invoice is null` descarta órdenes ya facturadas antes de contar sus intervenciones), mientras que `HAVING` actúa **después** de agrupar y agregar (p. ej. `having count(i) > 10` conserva solo los grupos con más de 10 intervenciones).

## 6. Subconsultas, cuantificación y equivalencias sobre colecciones {#claves-subconsultas}

Ampliación en los apuntes: [6. Subconsultas](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#subconsultas) · [Cuantificación](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#cuantificacion-p-48-49) · [Subconsultas implícitas](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#subconsultas-implicitas-sobre-colecciones-p-50).

- **Qué saber y distinguir:**
  - **Dónde se permiten (p. 46):** en SQL pueden aparecer en `SELECT`, `FROM`, `WHERE` o `HAVING`; **en JPQL solo en `WHERE` o `HAVING`**, y la base de datos subyacente debe admitirlas.
  - **Sintaxis:** paréntesis obligatorios (p. 47).
  - **Correlada frente a no correlada:** una subconsulta **correlada** referencia un alias de la consulta externa (puede reevaluarse por fila y tener **rendimiento pobre**); una **no correlada** no depende de alias externos (se evalúa una vez y puede reutilizarse).
- **Qué regla aplicar — cuantificación con varias filas (p. 48–49):**
  - Una comparación simple (`=`, `>`, `<`, …) requiere que la subconsulta devuelva **un único valor**.
  - Si puede devolver varias filas: **`ALL`** (cierto para todos), **`ANY` / `SOME`** (sinónimos: cierto para al menos uno) o **`IN`** (el valor externo coincide con alguno).
- **Equivalencias lógicas de subconsultas implícitas (Figura 9, p. 50):**

| Operación JPQL | Subconsulta equivalente (con alias externo `c`) |
| --- | --- |
| `SIZE(c.vehicles)` | `(SELECT COUNT(v) FROM c.vehicles v)` |
| `:vehicle MEMBER OF c.vehicles` | `EXISTS (SELECT v FROM c.vehicles v WHERE v = :vehicle)` |
| `c.vehicles IS EMPTY` | `NOT EXISTS (SELECT v FROM c.vehicles v)` |

## 7. Errores frecuentes y distinciones críticas {#errores-frecuentes}

| Error frecuente | Por qué falla / regla correcta | Apartado |
| --- | --- | --- |
| Concatenar entrada de usuario en el JPQL | Permite inyección SQL (`brake' or '1' = '1`). Usar siempre `:nombre` o `?1` | [p. 6–8](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#parametros-seguros-frente-a-inyeccion-sql-p-6-8) |
| Numerar parámetros posicionales desde `0` | En JPQL los parámetros posicionales **empiezan en 1** (`?1`, `setParameter(1, ...)`) | [p. 8](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#parametros-seguros-frente-a-inyeccion-sql-p-6-8) |
| Usar `getSingleResult()` en `findByNif` | Lanza `NoResultException` con 0 filas o `NonUniqueResultException` con > 1. Usar `getResultStream().findFirst()` | [p. 9–10](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#ejecucion-y-la-trampa-de-getsingleresult-p-9-10) |
| Poner el nombre de la tabla o omitir el alias en `FROM` | `FROM` usa el nombre de la **entidad** y exige **alias siempre** | [p. 16](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#from-p-16) |
| Creer que `OR` tiene más prioridad que `AND` | La precedencia es `NOT` > `AND` > `OR` (Fig. 4) | [p. 19](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#where-y-restricciones-sobre-colecciones-p-17-20) |
| Usar `ENTRY(mapAlias)` en `WHERE` | Según la tabla de funciones JPQL 3.2, `ENTRY` está **restringida a `SELECT`** | [p. 21](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#funciones-estandar-jpql-3-2-p-21) |
| Omitir el paquete en `select new` | La instanciación dinámica exige el **nombre completo del paquete** | [p. 26](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#proyecciones) |
| Listar dos entidades en `FROM` sin condición | Genera un **producto cartesiano** (filas combinadas sin relación) | [p. 24](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#proyecciones) |
| Escribir `vehicle.workOrders.invoice` | Prohibido atravesar colecciones con join implícito `.` (solo `N:1` o `1:1`) | [p. 34](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#4-2-joins-implicitos-con-p-33-35) |
| Poner alias a `join fetch` u omitir `DISTINCT` | Los *fetch joins* **no admiten alias**, repiten la entidad raíz (usar `DISTINCT`) y conviene evitar varias colecciones en paralelo | [p. 38](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#4-4-join-fetch-en-from-p-37-38) |
| Filtrar `count(i) > 10` en `WHERE` | Los agregados filtran grupos en **`HAVING`**, no filas en `WHERE` | [p. 41–44](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#consultas-con-agregados) |
| Poner una subconsulta en `SELECT` o `FROM` en JPQL | En SQL se permite, pero **en JPQL solo en `WHERE` o `HAVING`** | [p. 46](?u=repositorios-informacion%2Fjpa-consultas-con-jpql#subconsultas) |

## 8. Límites, matices y erratas del material {#limites-y-erratas}

- **Errata tipográfica en la diapositiva 11:** en la cadena de `@NamedQuery` / `createNamedQuery` aparece `"WorkOrder.findByVehcileId"` (con `ci` invertido). En la diapositiva 12 (`orm.xml`) figura correctamente `"WorkOrder.findByVehicleId"`. En una aplicación real, ambos nombres deben coincidir exactamente o la consulta no se encontrará.
- **Dependencias de la base de datos y el mapeo:**
  - Las subconsultas en JPQL requieren que el SGBD subyacente las admita (p. 46).
  - `FUNCTION('name', args...)` tiene invocación estándar en JPQL, pero la función invocada es **específica de la base de datos** (p. 21).
  - `INDEX(listAlias)` exige una lista anotada con **`@OrderColumn`** (p. 21).
- **Alcance de la versión JPQL 3.2:** las marcas `★` de la Figura 5 (p. 21) y la indicación `JPA 3.2+` de `||` en la Figura 4 (p. 19) corresponden a novedades de Jakarta Persistence 3.2; no debe asumirse que existan en versiones anteriores no cubiertas por el material.
- **Límite sobre `JOIN FETCH` con varias colecciones:** la diapositiva 38 aconseja **evitar** cargar varias colecciones en paralelo por la multiplicación de filas en los joins SQL; el material no profundiza en excepciones específicas de cada proveedor ORM.

## 9. Cómo abordar preguntas con afirmaciones combinadas (I, II, III, IV) {#afirmaciones-combinadas}

En los cuestionarios difíciles de esta unidad aparecen preguntas con varias afirmaciones numeradas (`I`, `II`, `III`, y a veces `IV`). Para resolverlas sin caer en trampas:

1. **Evalúa cada afirmación por separado** como verdadera (`V`) o falsa (`F`) contrastándola con la regla exacta de `unidad.md`, sin dejarte influir por las otras.
2. **Distingue con precisión el cuantificador de las opciones:**
   - **«Todas son correctas»** exige `V, V, V` (o `V, V, V, V`).
   - **«Todas son falsas»** exige `F, F, F` (o `F, F, F, F`).
   - **«Alguna es incorrecta»** se cumple con **una o más** falsas (no necesariamente solo una).
   - **«Exactamente una es incorrecta»** exige que todas las demás sean verdaderas.
   - Si las opciones enumeran conjuntos exactos (p. ej. `Solo I y III`), la única válida es la que incluye **todas y solo** las verdaderas.
3. **Ejemplo de verificación:** si `I` dice que JPQL admite subconsultas en `FROM` (`F`), `II` dice que `getResultStream().findFirst()` evita `NoResultException` en búsquedas 0..1 (`V`) y `III` dice que los parámetros posicionales empiezan en `1` (`V`), entonces **solo II y III** son correctas (exactamente una es incorrecta, pero «alguna es incorrecta» también sería cierta si apareciera mal combinada). Por eso el test usa opciones mutuamente excluyentes.

## Enlaces de estudio y práctica {#enlaces-estudio}

- **Apuntes completos:** [Consultas con JPQL](?u=repositorios-informacion%2Fjpa-consultas-con-jpql)
- **Resumen de primera lectura:** [Consultas con JPQL — resumen](?u=repositorios-informacion%2Fjpa-consultas-con-jpql&vista=resumen)
- **Cuestionarios de práctica:** [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-consultas-con-jpql--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-consultas-con-jpql--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-consultas-con-jpql--dificil)
- **PDF original:** [ES. JPQL.pdf](ES.%20JPQL.pdf) ([p. 3](ES.%20JPQL.pdf#page=3) · [p. 5](ES.%20JPQL.pdf#page=5) · [p. 6](ES.%20JPQL.pdf#page=6) · [p. 10](ES.%20JPQL.pdf#page=10) · [p. 11–12](ES.%20JPQL.pdf#page=11) · [p. 19](ES.%20JPQL.pdf#page=19) · [p. 21](ES.%20JPQL.pdf#page=21) · [p. 26](ES.%20JPQL.pdf#page=26) · [p. 29](ES.%20JPQL.pdf#page=29) · [p. 34](ES.%20JPQL.pdf#page=34) · [p. 38](ES.%20JPQL.pdf#page=38) · [p. 41](ES.%20JPQL.pdf#page=41) · [p. 46](ES.%20JPQL.pdf#page=46) · [p. 50](ES.%20JPQL.pdf#page=50))
