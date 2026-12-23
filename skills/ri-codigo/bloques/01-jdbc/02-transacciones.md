---
bloque: 01-jdbc
unidad: 02-transactions
id_unidad: transacciones
fuente_pdf: Transacciones_original.pdf
paginas_revisadas: 1-55
estado: Activa
cargar_cuando: delimitar transacciones JDBC, configurar autoCommit, commit, rollback, niveles de aislamiento, concurrencia o comprobar condiciones de consistencia y filas afectadas
---

# Reglas de código — Transacciones

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Garantizar la correcta delimitación de transacciones ACID, gestión de errores (`rollback`) y selección de niveles de aislamiento en JDBC.
- **Reglas críticas (máxima prioridad):**
  - `JDBC-U02-MUST-01`, `JDBC-U02-MUST-02`, `JDBC-U02-MUST-03`: Patrón estricto `setAutoCommit(false)` → operaciones → `commit()` / `rollback()` ante error.
  - `JDBC-U02-MUST-04`: Todas las sentencias de una transacción sobre la **misma `Connection`**.
  - `JDBC-U02-MUST-06`: Configurar `setTransactionIsolation` solo con las 4 constantes estándar y **antes** de iniciar las operaciones de la transacción.
  - `JDBC-U02-NO-02`: Nunca asumir que cerrar la conexión confirma cambios pendientes.
- **Dependencias con otras fichas:** Complementa [01-jdbc.md](01-jdbc.md). Cuando el proyecto aplica la arquitectura de [03-2-separar-logica-negocio-persistencia.md](03-2-separar-logica-negocio-persistencia.md), estas operaciones de transacción **no se repiten** en cada comando, sino que se centralizan en `CommandExecutor`.

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JDBC-U02-MUST-01` | Desactivar la confirmación automática (`con.setAutoCommit(false)`) antes de ejecutar cualquier grupo de sentencias SQL que deban tratarse como una unidad atómica (todo o nada). | Inicio de transacción JDBC | Verificar que `setAutoCommit(false)` precede a la primera sentencia SQL del bloque transaccional. | `PDF p. 52-53`, `unidad.md#jdbc` |
| `JDBC-U02-MUST-02` | Invocar `con.commit()` de forma explícita únicamente cuando **todas** las operaciones y validaciones de negocio de la transacción hayan terminado sin error. | Fin correcto de transacción | Comprobar que `commit()` está al final del bloque `try` interno, nunca dentro del bucle ni antes de comprobar todas las reglas. | `PDF p. 8, 52`, `unidad.md#introduccion`, `unidad.md#jdbc` |
| `JDBC-U02-MUST-03` | Invocar `con.rollback()` explícitamente en el `catch` ante cualquier error que invalide la transacción, preservando la excepción original (p. ej. `error.addSuppressed(falloRollback)` si `rollback()` también lanza `SQLException`). | Ruta de error transaccional | Verificar que todo fallo tras `setAutoCommit(false)` ejecuta `rollback()` y propaga la excepción sin silenciarla. | `PDF p. 8, 12, 52`, `unidad.md#acid`, `unidad.md#jdbc` |
| `JDBC-U02-MUST-04` | Ejecutar todas las lecturas y escrituras pertenecientes a la misma unidad lógica de trabajo sobre la **misma instancia de `Connection`**. | Flujos multi-sentencia o multi-DAO | Confirmar que los métodos que cooperan dentro de una transacción comparten la misma `Connection` (p. ej. conexión ligada al hilo en `CommandExecutor`). | `PDF p. 52`, `unidad.md#jdbc` |
| `JDBC-U02-MUST-05` | Validar las reglas de consistencia de negocio que el SGBD no garantiza por sí solo y comprobar el número de filas afectadas retornado por `executeUpdate()` antes de llamar a `commit()`. | Operaciones DML críticas | Comprobar que se verifica `executeUpdate() == esperado` y se lanza excepción (provocando `rollback`) si no coincide. | `PDF p. 13`, `unidad.md#acid`, `unidad.md#jdbc` |
| `JDBC-U02-MUST-06` | Configurar el nivel de aislamiento con `con.setTransactionIsolation(int)` usando exclusivamente una de las 4 constantes de `Connection` (`TRANSACTION_READ_UNCOMMITTED`, `TRANSACTION_READ_COMMITTED`, `TRANSACTION_REPEATABLE_READ`, `TRANSACTION_SERIALIZABLE`) y **antes** de comenzar las operaciones de la transacción. | Configuración de aislamiento JDBC | Comprobar constante válida de `Connection` y ubicación previa al inicio de lecturas/escrituras. | `PDF p. 46-49, 53`, `unidad.md#aislamiento`, `unidad.md#jdbc` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JDBC-U02-CONV-01` | Si una `Connection` se va a reutilizar (p. ej. pool), guardar el nivel de aislamiento previo con `getTransactionIsolation()` y restaurarlo (junto con `autoCommit` si procede) al finalizar la transacción. | `int prev = con.getTransactionIsolation(); ... con.setTransactionIsolation(prev);` | Conexiones reutilizadas | `unidad.md#jdbc` |
| `JDBC-U02-CONV-02` | Elegir el nivel de aislamiento estrictamente según las anomalías que deban evitarse en la matriz del tema (no usar niveles insuficientes ni subir a `SERIALIZABLE` sin justificación). | `Connection.TRANSACTION_READ_COMMITTED` para evitar dirty reads | Diseño de transacciones concurrentes | `PDF p. 48-49`, `unidad.md#aislamiento` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JDBC-U02-NO-01` | Ejecutar operaciones compuestas dependientes (p. ej. cargo + abono) con `autoCommit = true`. | Cada sentencia se confirma de forma independiente; un fallo intermedio rompe la atomicidad. | Desactivar `autoCommit` con `setAutoCommit(false)` y confirmar al final. | `PDF p. 7, 52`, `unidad.md#introduccion`, `unidad.md#jdbc` |
| `JDBC-U02-NO-02` | Suponer que `con.close()` o cerrar un `Statement` confirma los cambios de una transacción con `autoCommit = false`. | El cierre de la conexión finaliza la transacción y **no debe suponerse que equivalga a `COMMIT`**. | Llamar explícitamente a `commit()` o `rollback()` antes de cerrar. | `PDF p. 8, 52`, `unidad.md#introduccion`, `unidad.md#jdbc` |
| `JDBC-U02-NO-03` | Confiar en `rollback()` para deshacer cambios ya confirmados mediante `commit()`. | Por **durabilidad**, una vez ejecutado `COMMIT` los efectos son permanentes y se inicia una transacción nueva. | Verificar todas las condiciones y reglas **antes** de ejecutar `commit()`. | `PDF p. 8, 15, 52`, `unidad.md#acid` |
| `JDBC-U02-NO-04` | Cambiar `setTransactionIsolation(...)` en mitad de una transacción o asumir que el aislamiento de una transacción modifica la visibilidad de otras transacciones concurrentes. | El aislamiento se configura por transacción/conexión y condiciona sobre todo las lecturas de **esa** transacción. | Configurarlo antes de iniciar las operaciones y aplicarlo en cada transacción que lo requiera. | `PDF p. 46-47`, `unidad.md#aislamiento`, `unidad.md#jdbc` |
| `JDBC-U02-NO-05` | Intentar manipular bloqueos internos o versiones MVCC manualmente desde la aplicación para suplir el control de concurrencia del SGBD. | La aplicación no gestiona bloqueos ni vistas internas: solicita el nivel de aislamiento y el SGBD aplica sus mecanismos. | Solicitar el nivel de aislamiento adecuado vía `setTransactionIsolation(...)`. | `PDF p. 46`, `unidad.md#control-concurrencia`, `unidad.md#aislamiento` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### `JDBC-U02-NO-01` y `JDBC-U02-NO-02` — Transferencia sin atomicidad ni `rollback`

**PROHIBIDO (MAL):**

```java
try (Connection con = ds.getConnection()) {
    // autoCommit sigue en true: el cargo queda confirmado aunque falle el abono
    try (PreparedStatement cargo = con.prepareStatement(
            "UPDATE cuentas SET saldo = saldo - ? WHERE id = ?")) {
        cargo.setBigDecimal(1, importe);
        cargo.setInt(2, origen);
        cargo.executeUpdate();
    }
    try (PreparedStatement abono = con.prepareStatement(
            "UPDATE cuentas SET saldo = saldo + ? WHERE id = ?")) {
        abono.setBigDecimal(1, importe);
        abono.setInt(2, destino);
        abono.executeUpdate();
    }
}
```

**OBLIGATORIO (BIEN):**

```java
try (Connection con = ds.getConnection()) {
    con.setAutoCommit(false);
    try {
        try (PreparedStatement cargo = con.prepareStatement(
                 "UPDATE cuentas SET saldo = saldo - ? WHERE id = ?");
             PreparedStatement abono = con.prepareStatement(
                 "UPDATE cuentas SET saldo = saldo + ? WHERE id = ?")) {
            cargo.setBigDecimal(1, importe);
            cargo.setInt(2, origen);
            abono.setBigDecimal(1, importe);
            abono.setInt(2, destino);

            if (cargo.executeUpdate() != 1 || abono.executeUpdate() != 1) {
                throw new SQLException("No se actualizaron ambas cuentas");
            }
        }
        con.commit();
    } catch (SQLException error) {
        try {
            con.rollback();
        } catch (SQLException falloRollback) {
            error.addSuppressed(falloRollback);
        }
        throw error;
    }
}
```

#### `JDBC-U02-NO-04` — Cambio de aislamiento tardío

**PROHIBIDO (MAL):**

```java
con.setAutoCommit(false);
ps1.executeQuery();
con.setTransactionIsolation(Connection.TRANSACTION_SERIALIZABLE); // Ya iniciada la txn
ps2.executeUpdate();
```

**OBLIGATORIO (BIEN):**

```java
int anterior = con.getTransactionIsolation();
con.setTransactionIsolation(Connection.TRANSACTION_SERIALIZABLE);
con.setAutoCommit(false);
try {
    // Todas las operaciones de la transacción
    con.commit();
} catch (SQLException error) {
    con.rollback();
    throw error;
} finally {
    con.setTransactionIsolation(anterior);
}
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JDBC-U02-IF-01` | No pueden tolerarse lecturas sucias (*dirty read*). | Usar como mínimo `Connection.TRANSACTION_READ_COMMITTED`. | `PDF p. 48-49`, `unidad.md#aislamiento` |
| `JDBC-U02-IF-02` | Tampoco pueden tolerarse lecturas no repetibles (*unrepeatable read*). | Usar como mínimo `Connection.TRANSACTION_REPEATABLE_READ`. | `PDF p. 48-49`, `unidad.md#aislamiento` |
| `JDBC-U02-IF-03` | Tampoco pueden tolerarse lecturas fantasma (*phantom read*) o se exige equivalencia estricta con ejecución serie. | Usar `Connection.TRANSACTION_SERIALIZABLE`. | `PDF p. 48-49`, `unidad.md#aislamiento` |
| `JDBC-U02-IF-04` | El proyecto aplica la arquitectura de [03-2-separar-logica-negocio-persistencia.md](03-2-separar-logica-negocio-persistencia.md). | No repetir `setAutoCommit`/`commit`/`rollback` dentro de cada comando o caso de uso; delegar la demarcación transaccional a `CommandExecutor`. | `PDF p. 37-41` (en `32.DesignPrinciplesES.pdf`), `unidad.md#jdbc` |

## 6. Contratos técnicos exactos

- **Métodos de `java.sql.Connection` para transacciones (`PDF p. 53`):**
  - `boolean getAutoCommit()`
  - `void setAutoCommit(boolean b)`
  - `void commit()`
  - `void rollback()`
  - `boolean isClosed()`
  - `int getTransactionIsolation()`
  - `void setTransactionIsolation(int level)`
- **Matriz de anomalías frente a niveles de aislamiento (`PDF p. 49`, tabla didáctica del curso):**

| Constante `Connection` | Lectura sucia | Lectura no repetible | Lectura fantasma |
| --- | --- | --- | --- |
| `TRANSACTION_READ_UNCOMMITTED` | Sí | Sí | Sí |
| `TRANSACTION_READ_COMMITTED` | No | Sí | Sí |
| `TRANSACTION_REPEATABLE_READ` | No | No | Sí |
| `TRANSACTION_SERIALIZABLE` | No | No | No |

- **Ciclo de vida:** `inicio → activa → parcialmente confirmada → confirmada → fin` (o camino de error `activa / parcialmente confirmada → fallida → abortada → fin`).

## 7. Excepciones, transacciones y ciclo de vida

- **Inicio implícito:** al establecer una conexión o al terminar (`commit` / `rollback`) la transacción anterior.
- **Fin:** explícito con `commit()` / `rollback()` (abriendo una nueva transacción en esa conexión), o implícito al cerrar la conexión / caída del sistema.
- **Propagación de errores:** si `rollback()` falla dentro del `catch`, no sustituir la excepción original; adjuntarla con `addSuppressed`.

## 8. Límites, erratas y ambigüedades de la fuente

- **Comportamiento real por SGBD:** la tabla de anomalías (`PDF p. 49`) es la tabla didáctica del tema; no enumera por sí sola todas las variantes de pérdida de actualización y el soporte exacto de cada nivel depende del driver y del SGBD.
- **Matiz MVCC:** el esquema de validación de la diapositiva 45 (`write_set(T1) ∩ write_set(Ti) ≠ ∅`) es el ejemplo optimista dibujado en el PDF, no una descripción universal de todas las implementaciones MVCC.
- **Ejemplos Java de la unidad:** en `unidad.md`, los fragmentos `Transferencia.java` y `Aislamiento.java` son ejemplos didácticos independientes (no literales del PDF) y no implementan restricciones como saldo no negativo.

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JDBC-U02-MUST-01`: ¿Se llama a `setAutoCommit(false)` antes de la primera sentencia del bloque atómico?
- [ ] `PASS / FAIL` — `JDBC-U02-MUST-02`: ¿Se llama a `commit()` explícitamente solo tras completar todas las operaciones y validaciones?
- [ ] `PASS / FAIL` — `JDBC-U02-MUST-03`: ¿El bloque `catch` ejecuta `rollback()` y preserva/propaga la excepción original?
- [ ] `PASS / FAIL` — `JDBC-U02-MUST-04`: ¿Comparten todas las operaciones de la transacción la misma instancia de `Connection`?
- [ ] `PASS / FAIL` — `JDBC-U02-MUST-05`: ¿Se validan reglas de consistencia de negocio y recuentos de `executeUpdate()` antes de confirmar?
- [ ] `PASS / FAIL` — `JDBC-U02-MUST-06`: ¿Se usa una de las 4 constantes estándar de `Connection` para aislamiento y se aplica antes de iniciar las operaciones?
- [ ] `PASS / FAIL` — `JDBC-U02-CONV-01`: ¿Se restaura el nivel de aislamiento previo al devolver/reutilizar la conexión?
- [ ] `PASS / FAIL` — `JDBC-U02-CONV-02`: ¿El nivel de aislamiento elegido se justifica por las anomalías de la matriz del tema?
- [ ] `PASS / FAIL` — `JDBC-U02-NO-01`: ¿Ausencia de operaciones compuestas dependientes ejecutándose con `autoCommit = true`?
- [ ] `PASS / FAIL` — `JDBC-U02-NO-02`: ¿Ausencia de código que dependa de `close()` para confirmar cambios pendientes?
- [ ] `PASS / FAIL` — `JDBC-U02-NO-03`: ¿Ausencia de intentos de revertir mediante `rollback()` operaciones ya confirmadas con `commit()`?
- [ ] `PASS / FAIL` — `JDBC-U02-NO-04`: ¿Ausencia de cambios de nivel de aislamiento en mitad de una transacción?
- [ ] `PASS / FAIL` — `JDBC-U02-NO-05`: ¿Ausencia de gestión manual de bloqueos/MVCC desde Java en sustitución del aislamiento JDBC?
- [ ] `PASS / FAIL` — `JDBC-U02-IF-01`: (O `N/A`) Si deben evitarse dirty reads, ¿se usa al menos `TRANSACTION_READ_COMMITTED`?
- [ ] `PASS / FAIL` — `JDBC-U02-IF-02`: (O `N/A`) Si deben evitarse unrepeatable reads, ¿se usa al menos `TRANSACTION_REPEATABLE_READ`?
- [ ] `PASS / FAIL` — `JDBC-U02-IF-03`: (O `N/A`) Si deben evitarse phantom reads, ¿se usa `TRANSACTION_SERIALIZABLE`?
- [ ] `PASS / FAIL` — `JDBC-U02-IF-04`: (O `N/A`) Si se aplica la unidad 3.2, ¿se delega la gestión transaccional en `CommandExecutor`?
