---
bloque: 02-jpa
unidad: 04-gestion-de-objetos-persistentes
id_unidad: jpa-gestion-de-objetos-persistentes
fuente_pdf: ES. Gestion de objetos persistentes en JPA.pdf
paginas_revisadas: 1-18
estado: Activa
cargar_cuando: gestionar el ciclo de vida de entidades con EntityManager (persist, merge, remove, find, getReference, flush, clear, close), demarcar transacciones con EntityTransaction o manejar excepciones en la unidad de trabajo JPA
---

# Reglas de código — Gestión de objetos persistentes

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Garantizar el uso correcto de `EntityManager`, `EntityTransaction`, los estados de persistencia (`Transient`, `Persistent`, `Detached`, `Removed`), `flush()` y `merge()` sin fugas de sesión ni pérdida silenciosa de cambios.
- **Reglas críticas (máxima prioridad):**
  - `JPA-U04-MUST-01` y `JPA-U04-NO-01`: **Reasignar siempre el retorno de `em.merge(x)`** (`x = em.merge(x)`) al trabajar con entidades `Detached` o `Transient`.
  - `JPA-U04-MUST-02` y `JPA-U04-NO-02`: Aplicar la plantilla transaccional segura (`if (trx.isActive()) trx.rollback(); throw ex;` y `em.close()` en `finally`).
  - `JPA-U04-MUST-03` y `JPA-U04-NO-04`: Navegar partes no cargadas del grafo **únicamente con el `EntityManager` abierto**.
  - `JPA-U04-NO-03`: No asumir identidad por referencia (`==`) entre dos contextos de persistencia distintos.
- **Dependencias con otras fichas:** Refina el concepto de *Unit of Work* y `EntityManager` por hilo de [01-introduccion.md](01-introduccion.md) y [02-desadaptacion-objeto-relacional.md](02-desadaptacion-objeto-relacional.md). Se complementa con [05-mapeo-de-clases.md](05-mapeo-de-clases.md) y [06-consultas-con-jpql.md](06-consultas-con-jpql.md).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JPA-U04-MUST-01` | Capturar y usar siempre la instancia devuelta por **`em.merge(obj)`** (`obj = em.merge(obj)`) cuando se siga operando sobre la entidad dentro de la transacción. | Repositorios / comandos JPA | Comprobar que no existen llamadas `em.merge(x);` sueltas seguidas de modificaciones sobre `x`. | `PDF p. 8-9, 18`, `unidad.md#funcionamiento-merge` |
| `JPA-U04-MUST-02` | Demarcar cada unidad de trabajo JPA comprobando **`if (trx.isActive()) trx.rollback();`**, relanzando la excepción (`throw ex;`) en `catch` y cerrando siempre **`em.close()`** en `finally`. | Gestión de transacciones JPA | Auditar todos los bloques `EntityTransaction` / `EntityManager`. | `PDF p. 16-17`, `unidad.md#api-jpa-excepciones` |
| `JPA-U04-MUST-03` | Realizar toda navegación hacia partes no cargadas del grafo de entidades **mientras el `EntityManager` (contexto de persistencia) esté abierto**. | Servicios / comandos / assemblers | Verificar que la lectura/conversión a DTO ocurre antes de `em.close()`. | `PDF p. 11`, `unidad.md#navegacion-flush-transacciones` |
| `JPA-U04-MUST-04` | Distinguir **`flush()`** (sincroniza cambios pendientes dentro de la transacción actual, aún revertibles con `rollback()`) de **`commit()`** (confirma definitivamente la transacción). | Persistencia / tests | Comprobar que no se confía en `flush()` como confirmación definitiva ante fallos posteriores. | `PDF p. 12`, `unidad.md#navegacion-flush-transacciones` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JPA-U04-CONV-01` | Obtener la fábrica con `Persistence.createEntityManagerFactory(...)`, el contexto con `emf.createEntityManager()` y la transacción con `em.getTransaction()`. | `EntityManager em = emf.createEntityManager(); EntityTransaction trx = em.getTransaction();` | Inicialización JPA | `PDF p. 14, 16-17`, `unidad.md#api-jpa-excepciones` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JPA-U04-NO-01` | Invocar `em.merge(c);` descartando su retorno y continuar modificando `c` (como en el contra ejemplo de p. 8). | `c` sigue en estado `Detached` si no estaba en sesión; las modificaciones posteriores no se sincronizan con la BD. | Reasignar el retorno: `c = em.merge(c);` y modificar la instancia devuelta. | `PDF p. 8-9, 18`, `unidad.md#transiciones-identidad` |
| `JPA-U04-NO-02` | Hacer `trx.rollback()` sin comprobar `trx.isActive()`, silenciar la excepción o no cerrar `em.close()` en `finally`. | Puede ocultar fallos o dejar contextos de persistencia abiertos. | Seguir exactamente la plantilla `try / catch / finally` de la diapositiva 17. | `PDF p. 17`, `unidad.md#api-jpa-excepciones` |
| `JPA-U04-NO-03` | Confiar en igualdad por referencia Java (`a == c`) para entidades cargadas en **dos `EntityManager` distintos**. | La identidad garantizada solo se cumple dentro del **mismo** contexto de persistencia (`assert(a == b)` en `em`, `assert(a != c)` entre `em` y `em2`). | Mantener la unidad de trabajo en un mismo `EntityManager` o comparar mediante `equals()` / identidad lógica. | `PDF p. 7, 10`, `unidad.md#transiciones-identidad` |
| `JPA-U04-NO-04` | Intentar navegar asociaciones no cargadas sobre entidades `Detached` tras `em.close()`. | Una vez cerrado el contexto, solo puede navegarse por lo que ya está en memoria. | Cargar/navegar antes de cerrar `em` (o usar `join fetch` según unidad 6). | `PDF p. 11`, `unidad.md#navegacion-flush-transacciones` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### 1. `JPA-U04-NO-01` — Descartar retorno de `merge()`

**PROHIBIDO (MAL):**

```java
em.merge(c);
c.setName("Golden"); // c sigue Detached; no se sincroniza
```

**OBLIGATORIO (BIEN):**

```java
c = em.merge(c);
c.setName("First class"); // instancia Persistent gestionada
```

#### 2. `JPA-U04-NO-02` — Transacción y cierre de `EntityManager`

**PROHIBIDO (MAL):**

```java
EntityManager em = emf.createEntityManager();
em.getTransaction().begin();
// lógica de negocio
em.getTransaction().commit();
em.close(); // si hay excepción, no hay rollback ni cierre
```

**OBLIGATORIO (BIEN):**

```java
EntityManager em = emf.createEntityManager();
try {
    EntityTransaction trx = em.getTransaction();
    trx.begin();
    try {
        // lógica de negocio
        trx.commit();
    } catch (Exception ex) {
        if (trx.isActive()) {
            trx.rollback();
        }
        throw ex;
    }
} finally {
    em.close();
}
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JPA-U04-IF-01` | Se necesita controlar cuándo se sincronizan cambios pendientes antes de consultas. | Configurar `entityManager.setFlushMode(...)` con `FlushModeType.AUTO` (sincroniza antes de consultas si es necesario) o `FlushModeType.COMMIT` (solo al confirmar). | `PDF p. 12`, `unidad.md#navegacion-flush-transacciones` |
| `JPA-U04-IF-02` | Un mismo `EntityManager` permanece abierto durante varias transacciones sucesivas. | Tener presente que las entidades cargadas siguen en estado `Persistent` entre `commit()` y el siguiente `begin()`, y sus cambios se guardarán en el siguiente `commit()`. | `PDF p. 13`, `unidad.md#navegacion-flush-transacciones` |
| `JPA-U04-IF-03` | Se invoca `merge(obj)` sobre un objeto. | Prever sus 3 ramas: si es `Persistent`, devuelve el mismo `obj`; si es `Detached`, lo carga de BD y copia su estado al gestionado; si es `Transient`, crea una nueva instancia gestionada y copia su estado. | `PDF p. 18`, `unidad.md#funcionamiento-merge` |

## 6. Contratos técnicos exactos

- **Arquitectura de la API `jakarta.persistence` (`PDF p. 14`):** `Persistence` → `EntityManagerFactory` → `EntityManager` → (`Query`, `EntityTransaction`, gestiona `* Entity`).
- **Transiciones del ciclo de vida (`PDF p. 3, 8-9`):**
  - `new` → `Transient`
  - `persist()` / `merge()` / `find()` / `getReference()` / `Query.getResultList()` / `Query.getSingleResult()` → `Persistent`
  - `close()` / `clear()` → `Detached`
  - `remove()` → `Removed` / `Transient` tras confirmar y cerrar.
- **Disparadores de `flush()` (`PDF p. 12`):** `commit()`, antes de consulta si es necesario (en modo `AUTO`), o llamada explícita `entityManager.flush()`.

## 7. Excepciones, transacciones y ciclo de vida

- **Delimitación de transacciones:** plantilla obligatoria `try / catch / finally` con `if (trx.isActive()) trx.rollback(); throw ex;` y `finally { em.close(); }` (`PDF p. 17`).
- **Gestión de estados y caché de primer nivel:** cada fila de la BD se carga como máximo una vez en un mismo `EntityManager` (`PDF p. 6-7, 10`).

## 8. Límites, erratas y ambigüedades de la fuente

- Las diapositivas 8–9 redeclaran `em` y `tx` varias veces seguidas por claridad visual (no compilable literalmente en un mismo ámbito).
- La diapositiva 13 usa `new Long(1234)` (constructor deprecado en Java moderno; preferir `1234L`).
- La captura de métodos de `p. 15` incluye sobrecargas clásicas con `TemporalType` para `Date`/`Calendar`.

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JPA-U04-MUST-01`: ¿Todas las llamadas a `em.merge(x)` reasignan y usan el objeto devuelto?
- [ ] `PASS / FAIL` — `JPA-U04-MUST-02`: ¿Las transacciones comprueban `trx.isActive()` antes de `rollback()`, relanzan la excepción y cierran `em.close()` en `finally`?
- [ ] `PASS / FAIL` — `JPA-U04-MUST-03`: ¿Toda navegación por asociaciones no cargadas ocurre con el `EntityManager` abierto?
- [ ] `PASS / FAIL` — `JPA-U04-MUST-04`: ¿Se distingue correctamente `flush()` (reversible) de `commit()` (definitivo)?
- [ ] `PASS / FAIL` — `JPA-U04-CONV-01`: ¿Se usan `Persistence.createEntityManagerFactory(...)`, `emf.createEntityManager()` y `em.getTransaction()`?
- [ ] `PASS / FAIL` — `JPA-U04-NO-01`: ¿Ausencia de `em.merge(x);` sueltos seguidos de mutaciones sobre `x`?
- [ ] `PASS / FAIL` — `JPA-U04-NO-02`: ¿Ausencia de `rollback()` incondicional, excepciones silenciadas o falta de `em.close()` en `finally`?
- [ ] `PASS / FAIL` — `JPA-U04-NO-03`: ¿Ausencia de comparaciones `==` asumiendo identidad entre dos `EntityManager` distintos?
- [ ] `PASS / FAIL` — `JPA-U04-NO-04`: ¿Ausencia de navegación diferida tras `em.close()`?
- [ ] `PASS / FAIL` — `JPA-U04-IF-01`: (O `N/A`) Si se ajusta el modo de sincronización, ¿se usa `FlushModeType.AUTO` o `COMMIT`?
- [ ] `PASS / FAIL` — `JPA-U04-IF-02`: (O `N/A`) Si un `EntityManager` abarca varias transacciones, ¿se contempla que las entidades siguen `Persistent`?
- [ ] `PASS / FAIL` — `JPA-U04-IF-03`: (O `N/A`) Al usar `merge()`, ¿se han tenido en cuenta las ramas `Persistent`, `Detached` y `Transient`?
