---
bloque: 01-jdbc
unidad: 01-jdbc
id_unidad: jdbc
fuente_pdf: JDBC_original.pdf
paginas_revisadas: 1-60
estado: Activa
cargar_cuando: escribir, modificar o revisar código JDBC de bajo nivel (DriverManager, DataSource, JNDI, pool de conexiones, Statement, PreparedStatement, ResultSet, manejo de SQL NULL, fetchSize, SQLException o configuración de conexión)
---

# Reglas de código — JDBC

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Gobernar el uso correcto de la API JDBC (`java.sql`, `javax.sql`) en el proyecto paralelo: conexiones, sentencias parametrizadas, cursores `ResultSet`, detección de SQL `NULL`, manejo de transacciones a nivel de `Connection`, `DataSource`/JNDI y pools de conexiones.
- **Reglas críticas (máxima prioridad):**
  - `JDBC-U01-MUST-02`: Cerrar siempre `ResultSet`, `Statement`/`PreparedStatement` y `Connection` mediante `try-with-resources`.
  - `JDBC-U01-MUST-03` y `JDBC-U01-NO-01`: Usar `PreparedStatement` con marcadores `?` para cualquier valor dinámico; nunca concatenar datos en SQL.
  - `JDBC-U01-MUST-04` y `JDBC-U01-NO-03`: Comprobar `rs.wasNull()` inmediatamente después del getter para detectar SQL `NULL` (especialmente con tipos primitivos).
  - `JDBC-U01-MUST-06` y `JDBC-U01-NO-02`: Numeración base **1** en columnas y parámetros `?`, y avanzar siempre con `rs.next()`.
  - `JDBC-U01-MUST-08` y `JDBC-U01-NO-09`: Externalizar credenciales y parámetros de conexión fuera del código fuente.
- **Dependencias con otras fichas:** Refinada en transacciones por [02-transacciones.md](02-transacciones.md) y en arquitectura por capas/DAO/Command por [03-patrones-estandares-acceso-datos.md](03-patrones-estandares-acceso-datos.md) y [03-2-separar-logica-negocio-persistencia.md](03-2-separar-logica-negocio-persistencia.md). En el proyecto final, estas reglas de bajo nivel se aplican **dentro** de la capa `persistence` (y la gestión de conexión de hilo en `CommandExecutor`).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JDBC-U01-MUST-01` | Programar contra las interfaces estándar de `java.sql` y `javax.sql` (`Connection`, `Statement`, `PreparedStatement`, `ResultSet`, `DataSource`), sin acoplar el código cliente en compilación a clases concretas del driver JDBC. | Clases de acceso a datos | Revisar `imports`: usar solo `java.sql.*` / `javax.sql.*` (salvo bootstrap explícito de servidor/pool si se exige). | `PDF p. 4, 7-8`, `unidad.md#fundamentos` |
| `JDBC-U01-MUST-02` | Liberar siempre `ResultSet`, `Statement`/`PreparedStatement` y `Connection` en orden inverso mediante `try-with-resources`, garantizando el cierre también si ocurre una excepción. | Todo método que abra recursos JDBC o `InputStream` de configuración | Comprobar que cada `Connection`, `Statement`, `PreparedStatement` y `ResultSet` creado localmente se declara en el encabezado de `try (...)` (o su ciclo de vida lo gobierna `CommandExecutor` para `Connection`). | `PDF p. 12, 21, 56`, `unidad.md#proceso`, `unidad.md#buenas-practicas` |
| `JDBC-U01-MUST-03` | Usar `PreparedStatement` con marcadores `?` y llamadas `setXXX(indice, valor)` (asignando todos los parámetros antes de ejecutar) para cualquier consulta o DML con valores dinámicos o ejecutada repetidamente. | Consultas y DML parametrizados | Confirmar ausencia de concatenación de variables en SQL y que todos los `?` tienen su `setXXX` correspondiente. | `PDF p. 26-30`, `unidad.md#sentencias` |
| `JDBC-U01-MUST-04` | Invocar `rs.wasNull()` **inmediatamente después** del getter de una columna potencialmente SQL `NULL` (obligatorio con primitivos como `getInt`, `getLong`, `getDouble`, donde SQL `NULL` retorna `0`), antes de llamar a cualquier otro getter sobre `rs`. | Lectura de columnas anulables en `ResultSet` | Revisar que entre `rs.getXXX(...)` y `rs.wasNull()` no exista ninguna otra lectura de columna. | `PDF p. 21-23`, `unidad.md#null-errores` |
| `JDBC-U01-MUST-05` | Elegir el método de ejecución correcto: `executeQuery()` para `SELECT`, `executeUpdate()` para DML (`INSERT`/`UPDATE`/`DELETE`) y DDL, y `execute()` solo cuando el tipo de sentencia no se conoce de antemano (interpretando su `boolean` como «el primer resultado es un `ResultSet`»). | Ejecución de sentencias SQL | Comprobar que no se usa `executeQuery()` para DML ni se interpreta el retorno `false` de `execute()` como error. | `PDF p. 16-17`, `unidad.md#proceso` |
| `JDBC-U01-MUST-06` | Avanzar el cursor con `rs.next()` (o método de posicionamiento en cursores scrollable) antes de leer columnas —el cursor nace **antes** de la primera fila— y usar siempre índices base **1** en `getXXX(i)`, `updateXXX(i)` y `setXXX(i, v)`. | Lectura/escritura de `ResultSet` y parámetros `PreparedStatement` | Buscar índices `<= 0` y lecturas previas a `next()`/`first()`/`last()`. | `PDF p. 18-20, 26`, `unidad.md#proceso` |
| `JDBC-U01-MUST-07` | Cuando varias operaciones SQL formen una unidad atómica, ejecutarlas sobre la **misma `Connection`** con `setAutoCommit(false)`, `commit()` explícito al finalizar y `rollback()` explícito ante error. | Operaciones transaccionales JDBC | Comprobar que ninguna sentencia del mismo flujo abre una segunda conexión y que el bloque `catch` ejecuta `rollback()`. | `PDF p. 31-33`, `unidad.md#transacciones` |
| `JDBC-U01-MUST-08` | Externalizar URL, usuario, contraseña y parámetros de conexión (archivo `config.properties`, `DataSource`/JNDI o configuración de entorno); no incrustar credenciales en las clases Java. | Configuración de conexión | Revisar que no haya literales de contraseña, host o IP reales en el código fuente. | `PDF p. 49-54`, `unidad.md#datasource`, `unidad.md#entorno`, `unidad.md#buenas-practicas` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JDBC-U01-CONV-01` | Respetar el mapeo estándar SQL ↔ Java de la asignatura para tipos columna/parámetro. | `NUMERIC`/`DECIMAL` → `BigDecimal`; `DATE` → `java.sql.Date`; `TIME` → `java.sql.Time`; `TIMESTAMP` → `java.sql.Timestamp` | Getters, setters y tipos de datos JDBC | `PDF p. 10`, `unidad.md#fundamentos` |
| `JDBC-U01-CONV-02` | Escribir columnas explícitas en las sentencias `SELECT` en vez de `SELECT *`, y aplicar filtros en la cláusula `WHERE` de SQL en lugar de traer filas innecesarias para filtrar en Java. | `SELECT id, nif, name, surname FROM TMechanics WHERE id = ?` | Todas las consultas SQL | `PDF p. 37-38`, `unidad.md#null-errores`, `unidad.md#resultset` |
| `JDBC-U01-CONV-03` | Preferir `javax.sql.DataSource` (idealmente respaldado por pool de conexiones como servidor de aplicaciones, `HikariCP` o `BasicDataSource`) frente a abrir conexiones físicas directas con `DriverManager` por cada petición. | `try (Connection c = ds.getConnection()) { ... }` | Obtención de conexiones | `PDF p. 49-57`, `unidad.md#datasource`, `unidad.md#pool` |
| `JDBC-U01-CONV-04` | Al diagnosticar o registrar una `SQLException`, consultar `getSQLState()`, `getErrorCode()` y `getMessage()` (y recorrer excepciones encadenadas cuando proceda), traduciendo el fallo hacia capas superiores en vez de imprimir el *stack trace* en la interfaz. | `log("SQLState=" + e.getSQLState() + " code=" + e.getErrorCode() + " msg=" + e.getMessage())` | Bloques `catch (SQLException e)` | `PDF p. 21`, `unidad.md#null-errores` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JDBC-U01-NO-01` | Concatenar datos dinámicos o entradas de usuario en cadenas SQL ejecutadas con `Statement`. | Permite inyección SQL e impide reutilizar la consulta compilada. | Usar `PreparedStatement` con marcadores `?` y `setXXX(...)`. | `PDF p. 26-30`, `unidad.md#sentencias` |
| `JDBC-U01-NO-02` | Usar índice `0` en `ResultSet.getXXX(0)`, `updateXXX(0, ...)` o `PreparedStatement.setXXX(0, ...)`. | En JDBC tanto columnas como parámetros empiezan en **1**, no en 0. | Usar índice `1..N` o nombre/etiqueta de columna en `ResultSet`. | `PDF p. 18-20, 26`, `unidad.md#proceso` |
| `JDBC-U01-NO-03` | Usar `rs.getInt(col) == 0` o asignar `getInt()` a un `Integer` para comprobar SQL `NULL`, o invocar `rs.wasNull()` después de haber leído otra columna. | `getInt()` siempre devuelve `int` (`0` para SQL `NULL`); `wasNull()` refleja únicamente la **última** columna leída. | Llamar a `rs.wasNull()` inmediatamente tras el getter de la columna evaluada (o comprobar `== null` con getters de referencia como `getString()`). | `PDF p. 21-23`, `unidad.md#null-errores` |
| `JDBC-U01-NO-04` | Dejar `ResultSet`, `Statement`, `PreparedStatement`, `Connection` o `FileInputStream` sin cerrar, o usar bloques `finally` manuales defectuosos (como cerrar `conn` dentro de `if (statement != null)`). | Retiene cursores y recursos limitados del SGBD y provoca fugas o dobles cierres. | Declarar los recursos en `try-with-resources`. | `PDF p. 12, 21`, `unidad.md#proceso`, `unidad.md#buenas-practicas` |
| `JDBC-U01-NO-05` | Intentar parametrizar nombres de tablas o columnas con marcadores `?`. | Los marcadores `?` de `PreparedStatement` representan únicamente **valores de datos**, no identificadores SQL. | Fijar tablas y columnas en la plantilla SQL (o validarlos contra una lista cerrada). | `PDF p. 30`, `unidad.md#sentencias` |
| `JDBC-U01-NO-06` | Abrir una segunda `Connection` para parte de una transacción o suponer que `close()` equivale a `commit()`. | Cada transacción pertenece a una sola `Connection`; cerrar no garantiza confirmación. | Reutilizar la misma `Connection` y ejecutar `commit()` / `rollback()` explícitos. | `PDF p. 31-33`, `unidad.md#transacciones` |
| `JDBC-U01-NO-07` | Invocar `previous()`, `beforeFirst()`, `afterLast()` o `first()` sobre un cursor `TYPE_FORWARD_ONLY`; llamar a `updateRow()` o `deleteRow()` desde la fila de inserción; o solicitar cursor actualizable/sensible sobre consultas con `SELECT *`, `JOIN` o funciones agregadas (`SUM`, `MAX`, etc.). | Incumple las capacidades del tipo de cursor y las restricciones SQL para cursores actualizables/sensibles del temario. | Solicitar un tipo `TYPE_SCROLL_*` y `CONCUR_UPDATABLE` sobre una sola tabla, columnas explícitas sin agregados, y volver con `moveToCurrentRow()` tras insertar. | `PDF p. 35-44`, `unidad.md#resultset` |
| `JDBC-U01-NO-08` | Reconfigurar parámetros del pool dentro de un bucle de operaciones; asumir que `setFetchSize(n)` es un límite estricto de memoria/red; o tratar `Statement.execute() == false` como fallo. | La configuración del pool se hace una vez; `fetchSize` es solo una sugerencia al driver; `execute()` devuelve `false` para DML sin `ResultSet`. | Configurar el pool al inicializarlo; usar `executeUpdate()` para DML y tratar `fetchSize` como sugerencia. | `PDF p. 16-17, 41, 55-57`, `unidad.md#proceso`, `unidad.md#resultset`, `unidad.md#pool` |
| `JDBC-U01-NO-09` | Dejar contraseñas, usuarios, hosts o IPs reales incrustados en el código fuente o en repositorios públicos. | Riesgo de seguridad y acoplamiento al entorno. | Externalizar en configuración local no versionada o variables de entorno / `DataSource`. | `unidad.md#entorno`, `unidad.md#buenas-practicas` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### `JDBC-U01-NO-01` — Inyección SQL con `Statement`

**PROHIBIDO (MAL):**

```java
Statement st = conn.createStatement();
ResultSet rs = st.executeQuery(
    "SELECT name, surname FROM TCLIENTS WHERE town = '" + town + "'");
```

**OBLIGATORIO (BIEN):**

```java
String sql = "SELECT name, surname FROM TCLIENTS WHERE town = ?";
try (PreparedStatement ps = conn.prepareStatement(sql)) {
    ps.setString(1, town);
    try (ResultSet rs = ps.executeQuery()) {
        while (rs.next()) {
            // Procesar columnas explícitas
        }
    }
}
```

#### `JDBC-U01-NO-03` — Detección incorrecta de SQL `NULL`

**PROHIBIDO (MAL):**

```java
int invoiceId = rs.getInt("invoice_id");
String desc = rs.getString("description");
if (invoiceId == 0 || rs.wasNull()) { // 0 no distingue NULL y wasNull() evalúa description
    // ...
}
```

**OBLIGATORIO (BIEN):**

```java
int invoiceId = rs.getInt("invoice_id");
if (rs.wasNull()) {
    // SQL NULL real en invoice_id
} else {
    // Valor entero real (incluso si es 0)
}
```

#### `JDBC-U01-NO-04` — Cierre manual defectuoso en `finally`

**PROHIBIDO (MAL):**

```java
try {
    statement = conn.createStatement();
    rs = statement.executeQuery(sql);
} finally {
    if (statement != null) try { conn.close(); } catch (SQLException e) {}
    if (conn != null) try { conn.close(); } catch (SQLException e) {}
}
```

**OBLIGATORIO (BIEN):**

```java
try (Connection conn = ds.getConnection();
     PreparedStatement ps = conn.prepareStatement(sql);
     ResultSet rs = ps.executeQuery()) {
    while (rs.next()) {
        // ...
    }
}
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JDBC-U01-IF-01` | Se necesita navegar hacia atrás o posicionarse arbitrariamente (`previous()`, `first()`, `last()`, `beforeFirst()`, `afterLast()`). | Solicitar explícitamente `ResultSet.TYPE_SCROLL_INSENSITIVE` o `TYPE_SCROLL_SENSITIVE` al crear el `Statement`/`PreparedStatement`, y verificar capacidades reales del driver con `DatabaseMetaData` (`ownUpdatesAreVisible`, `ownInsertsAreVisible`, `ownDeletesAreVisible`, `others*AreVisible`). | `PDF p. 35-44`, `unidad.md#resultset` |
| `JDBC-U01-IF-02` | Se modifican filas directamente mediante el cursor (`CONCUR_UPDATABLE`). | Usar `SELECT` de una sola tabla, sin `JOIN`, sin `SELECT *` ni agregados; para `INSERT`, incluir columnas obligatorias sin valor por defecto y seguir `moveToInsertRow()` → `updateXXX()` → `insertRow()` → `moveToCurrentRow()`; para `UPDATE`, `updateXXX()` → `updateRow()` (o `cancelRowUpdates()`); para `DELETE`, posicionarse en una fila válida y llamar a `deleteRow()`. | `PDF p. 37-47`, `unidad.md#resultset` |
| `JDBC-U01-IF-03` | El `DataSource` se obtiene desde un servidor de aplicaciones o registro JNDI. | Obtenerlo mediante `Context ctx = new InitialContext()` y `(DataSource) ctx.lookup(nombreLogico)`, sin conocer URL, puerto ni driver en el cliente. | `PDF p. 49-54`, `unidad.md#datasource` |
| `JDBC-U01-IF-04` | Se utiliza un pool de conexiones. | Mantener `try-with-resources` sobre `Connection`: `close()` devuelve la conexión lógica al pool para su reutilización, no destruye la conexión física. | `PDF p. 55-57`, `unidad.md#pool`, `unidad.md#entorno` |

## 6. Contratos técnicos exactos

- **Paquetes estándar:** `java.sql` (interfaces básicas) y `javax.sql` (`DataSource` y extensiones).
- **Forma orientativa de URL JDBC:** `jdbc:[subprotocol]:[host[:port]]:[dbName][;attribute=value]*`. Protocolos vistos: `oracle:thin`, `hsqldb:hsql`, `hsqldb:mem`.
- **Mapeo de tipos SQL ↔ Java (`PDF p. 10`):**
  - `CHAR`, `VARCHAR` ↔ `String`
  - `NUMERIC`, `DECIMAL` ↔ `java.math.BigDecimal`
  - `INTEGER` ↔ `int` / `Integer`
  - `BIGINT` ↔ `long` / `Long`
  - `FLOAT`, `DOUBLE` ↔ `double`
  - `DATE` ↔ `java.sql.Date`
  - `TIME` ↔ `java.sql.Time`
  - `TIMESTAMP` ↔ `java.sql.Timestamp`
- **Sobrecargas para tipo y concurrencia del cursor (`PDF p. 36`):**
  - `Connection.createStatement(int resultSetType, int resultSetConcurrency)`
  - `Connection.prepareStatement(String sql, int resultSetType, int resultSetConcurrency)`
- **Tipos `ResultSet`:** `TYPE_FORWARD_ONLY`, `TYPE_SCROLL_INSENSITIVE`, `TYPE_SCROLL_SENSITIVE`.
- **Concurrencias `ResultSet`:** `CONCUR_READ_ONLY`, `CONCUR_UPDATABLE`.
- **Visibilidad reportada por el PDF para Oracle JDBC (`PDF p. 41-43`, `unidad.md#resultset`):**
  - `TYPE_FORWARD_ONLY`: propio UPDATE sí; resto no.
  - `TYPE_SCROLL_SENSITIVE`: propio DELETE/UPDATE sí, INSERT no; ajeno UPDATE sí, DELETE/INSERT no.
  - `TYPE_SCROLL_INSENSITIVE`: propio DELETE/UPDATE sí, INSERT no; ajenos todos no.
- **Arquitectura / capas:** Esta unidad no define aún el árbol de paquetes de la aplicación; ver [03-patrones-estandares-acceso-datos.md](03-patrones-estandares-acceso-datos.md) y [03-2-separar-logica-negocio-persistencia.md](03-2-separar-logica-negocio-persistencia.md).

## 7. Excepciones, transacciones y ciclo de vida

- **Excepciones:** `SQLException` para errores de acceso/SGBD/conexión; `ClassNotFoundException` únicamente si se carga explícitamente una clase de driver.
- **Orden de cierre en `try-with-resources`:** declarar `Connection` → `Statement`/`PreparedStatement` → `ResultSet`; Java los cierra automáticamente en orden inverso (`ResultSet` → `Statement` → `Connection`).
- **Transacciones:** con `autoCommit = true` (por defecto), cada sentencia se confirma sola. Para atomicidad de varias sentencias usar `setAutoCommit(false)` → ejecutar sobre la misma `Connection` → `commit()` o `rollback()`. Detalle completo en [02-transacciones.md](02-transacciones.md).

## 8. Límites, erratas y ambigüedades de la fuente

- **Incidencias en el código de los laboratorios docentes** (no copiar como patrón):
  - `unit1-manage-nulls` (`Problem1`/`Problem2`): en el `finally` la condición `if (statement != null)` cierra por error `conn.close()` en vez de `statement.close()`, y no cierra `ResultSet`. Además usa `SELECT *` y filtra `mechanic_id` en Java.
  - `ResultSet-Sensitivity-Oracle`: `FileInputStream("config.properties")` no se cierra; en `Insensitive.java` un comentario indica fetch size `1` pero el código usa `100`.
  - `HSQLdb-ConnectionPool`: configura `p.setUrl`/`setUser`/`setPassword` dentro del bucle `for` y no cierra explícitamente el `ResultSet`.
  - `JNDI-DataSource-Client`: coexisten dos estrategias de carga de propiedades (`FileInputStream` en `Client` frente a recurso del *classpath* en `Conf`), y falta el código Java del servidor (`JNDI-DataSource-Server`).
- **Alcance no cubierto por laboratorios:** los ejemplos docentes no incluyen código de `PreparedStatement`, `CallableStatement`, `commit()` ni `rollback()`, aunque sí están en la teoría del PDF. No se impone ningún sistema de build (Maven/Gradle) desde esta unidad.
- **Numeración del PDF:** la numeración interna salta de la sección 3 a la 5; el archivo tiene 60 páginas reales.

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JDBC-U01-MUST-01`: ¿Se programa solo contra interfaces `java.sql` / `javax.sql` sin depender en compilación del driver concreto?
- [ ] `PASS / FAIL` — `JDBC-U01-MUST-02`: ¿Todo `ResultSet`, `Statement`, `PreparedStatement`, `Connection` local y stream de config está en `try-with-resources`?
- [ ] `PASS / FAIL` — `JDBC-U01-MUST-03`: ¿Toda consulta/DML con valores dinámicos o repetida usa `PreparedStatement` con marcadores `?` y todos los `setXXX` asignados?
- [ ] `PASS / FAIL` — `JDBC-U01-MUST-04`: ¿Se llama a `rs.wasNull()` inmediatamente después del getter para columnas potencialmente `NULL` (especialmente primitivos)?
- [ ] `PASS / FAIL` — `JDBC-U01-MUST-05`: ¿Se usa `executeQuery()` para `SELECT`, `executeUpdate()` para DML/DDL y `execute()` solo cuando procede e interpretando bien su `boolean`?
- [ ] `PASS / FAIL` — `JDBC-U01-MUST-06`: ¿Se avanza el cursor con `rs.next()` antes de leer y todos los índices de columna y parámetro empiezan en `1`?
- [ ] `PASS / FAIL` — `JDBC-U01-MUST-07`: ¿Todas las sentencias de una operación atómica comparten la misma `Connection` con `setAutoCommit(false)`, `commit()` y `rollback()`?
- [ ] `PASS / FAIL` — `JDBC-U01-MUST-08`: ¿Están externalizados URL, usuario y contraseña fuera del código Java?
- [ ] `PASS / FAIL` — `JDBC-U01-CONV-01`: ¿Los tipos Java coinciden con la tabla de mapeo SQL ↔ Java (p. ej. `BigDecimal` para `NUMERIC`/`DECIMAL`)?
- [ ] `PASS / FAIL` — `JDBC-U01-CONV-02`: ¿Las consultas `SELECT` listan columnas explícitas y filtran en `WHERE`?
- [ ] `PASS / FAIL` — `JDBC-U01-CONV-03`: ¿Se obtiene la conexión desde `DataSource`/pool cuando la arquitectura lo permite?
- [ ] `PASS / FAIL` — `JDBC-U01-CONV-04`: ¿Los `catch (SQLException)` diagnostican `SQLState`, `ErrorCode` y `Message` sin volcar *stack traces* a la UI?
- [ ] `PASS / FAIL` — `JDBC-U01-NO-01`: ¿Ausencia total de concatenación de datos de usuario/dinámicos en cadenas SQL?
- [ ] `PASS / FAIL` — `JDBC-U01-NO-02`: ¿Ausencia total de índices `0` en `getXXX`/`setXXX`/`updateXXX`?
- [ ] `PASS / FAIL` — `JDBC-U01-NO-03`: ¿Ausencia de comprobaciones `getInt() == 0` para `NULL` y de `wasNull()` llamado tras otro getter?
- [ ] `PASS / FAIL` — `JDBC-U01-NO-04`: ¿Ausencia de recursos JDBC sin cerrar o `finally` defectuosos?
- [ ] `PASS / FAIL` — `JDBC-U01-NO-05`: ¿Ausencia de marcadores `?` usados para nombres de tablas o columnas?
- [ ] `PASS / FAIL` — `JDBC-U01-NO-06`: ¿Ausencia de segundas conexiones abiertas dentro de una misma transacción o de suposiciones de que `close()` confirma?
- [ ] `PASS / FAIL` — `JDBC-U01-NO-07`: ¿Ausencia de navegación inversa sobre `TYPE_FORWARD_ONLY`, de `updateRow`/`deleteRow` en fila de inserción, y de cursores actualizables con `SELECT *`/`JOIN`/agregados?
- [ ] `PASS / FAIL` — `JDBC-U01-NO-08`: ¿Ausencia de reconfiguración de pool dentro de bucles, suposiciones estrictas sobre `setFetchSize` o mal uso de `execute() == false`?
- [ ] `PASS / FAIL` — `JDBC-U01-NO-09`: ¿Ausencia de credenciales, contraseñas o IPs reales incrustadas en el código?
- [ ] `PASS / FAIL` — `JDBC-U01-IF-01`: (O `N/A`) Si se navega hacia atrás o posiciona arbitrariamente, ¿se solicita `TYPE_SCROLL_*` y consulta `DatabaseMetaData`?
- [ ] `PASS / FAIL` — `JDBC-U01-IF-02`: (O `N/A`) Si se modifica vía cursor, ¿se cumplen las restricciones SQL y secuencias exactas de `INSERT`/`UPDATE`/`DELETE`?
- [ ] `PASS / FAIL` — `JDBC-U01-IF-03`: (O `N/A`) Si se usa JNDI, ¿se resuelve el `DataSource` vía `InitialContext.lookup(nombre)`?
- [ ] `PASS / FAIL` — `JDBC-U01-IF-04`: (O `N/A`) Si se usa pool, ¿se garantiza el cierre lógico en `try-with-resources`?
