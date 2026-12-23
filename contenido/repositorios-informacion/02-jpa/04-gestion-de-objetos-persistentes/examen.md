---
asignatura: Repositorios de Información
titulo: Gestión de objetos persistentes — claves de examen
resumen: Qué dominar, distinguir, aplicar y evitar en Gestión de objetos persistentes, con reglas clave, errores frecuentes y enlaces a los apuntes y test.
fuente: ES. Gestion de objetos persistentes en JPA.pdf
---

# Gestión de objetos persistentes — claves de examen

Esta guía complementa al [resumen](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes&vista=resumen) y a los [apuntes completos](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes): se centra en **qué dominar, qué distinguir, qué regla aplicar, cómo leer los diagramas y el código** y **qué errores evitar** en esta unidad. No sustituye el estudio de `unidad.md` ni adelanta qué preguntará el profesor.

## 1. Ciclo de vida y estados de persistencia

Apuntes: [1. Ciclo de vida y estados de persistencia](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#ciclo-vida-estados) · [PDF p. 2–4](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=2).

- **Qué saber:**
  - En Java puro (p. 2), un objeto se crea con `new`, permanece *En memoria* (p. ej. `Client c = new Client(...); c.increaseSalary(10%);`) y, al perder sus referencias (`c = null;`), pasa a *garbage* para su recolección.
  - JPA añade estados ligados a la sincronización con la base de datos alrededor de **`Persistent`** (*«Donde ocurre la magia»*).
  - Equivalencias terminológicas del material: `Transient` (`New`), `Persistent` (`Managed`), `Detached` (desvinculado) y `Removed` (mostrado en código en p. 9, sin caja propia en el diagrama de p. 3).
- **Cómo interpretar el diagrama de estados (p. 3):**
  - **Entradas a `Transient`:** `new`.
  - **Entradas a `Persistent` desde `Transient`:** `persist()` y `merge() **`.
  - **Entradas a `Persistent` desde el estado inicial (consulta/carga):** `find()`, `getReference()`, `Query.getResultList()` y `Query.getSingleResult()`.
  - **Salida de `Persistent` a `Detached`:** `close() *` y `clear() *`.
  - **Reentrada de `Detached` a `Persistent`:** `merge()`.
  - **Salida de `Persistent` a `Transient`:** `remove()` (tras eliminar en BD al confirmar y cerrar).
  - **Salidas hacia `garbage`:** únicamente desde `Transient` y `Detached`, no directamente desde `Persistent`.
- **Qué distinguir:**
  - `Transient` solo existe en memoria de la JVM y nunca se ha vinculado al gestor de persistencia.
  - `Detached` sí fue persistido previamente y sigue existiendo en Java y en la BD, pero ha perdido la sincronización con el gestor.
  - `Removed` marca la entidad para borrado con `em.remove(c)`; solo tras confirmar y cerrar deja de existir en BD y la referencia Java queda en `Transient`.

::: examen Regla de lectura de transiciones
Ante un diagrama o secuencia de código, comprueba siempre **dos cosas**: si la entidad está **dentro o fuera del contexto de persistencia** (`EntityManager`) y si existe o no **fila correspondiente en la BD**. Ese par distingue inmediatamente `Transient`, `Persistent` y `Detached`.
:::

## 2. Contexto de persistencia, caché L1 y unidad de trabajo

Apuntes: [2. Contexto de persistencia y caché de primer nivel](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#contexto-persistencia) · [PDF p. 5–7](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=5).

- **Qué saber:**
  - El **`EntityManager`** se denomina también **sesión**, **sesión de persistencia** o **contexto de persistencia**. Su ámbito vive en la memoria de la JVM; decir que un objeto «está en sesión» equivale a que está en estado `Persistent`.
  - Actúa como **caché de primer nivel** con dos objetivos inseparables:
    1. **Garantizar la identidad** en Java y en la BD (no habrá dos objetos Java distintos para la misma identidad dentro de una misma sesión).
    2. **Optimizar el tráfico SQL** mediante **detección de cambios** (*dirty checking*) y **escritura diferida** (*write-behind*).
  - Implementa una **unidad de trabajo (UoW)**: registra las modificaciones sobre entidades `Persistent` y organiza las actualizaciones hacia la BD al ejecutar `COMMIT` o `FLUSH`.
- **Qué distinguir:**
  - **Un único contexto vs múltiples contextos simultáneos:** cada fila de la BD se carga como un solo objeto Java *dentro de un mismo contexto*, pero la aplicación puede mantener **varios contextos de persistencia simultáneos** (p. 7).
  - **Detección de cambios (*dirty checking*) vs escritura diferida (*write-behind*):** la primera detecta qué atributos de las entidades `Persistent` han cambiado; la segunda retrasa el envío de las sentencias SQL hasta el momento de sincronización (`FLUSH` o `COMMIT`).

## 3. Transiciones en código e identidad garantizada

Apuntes: [3. Transiciones en código y ámbito de identidad garantizada](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#transiciones-identidad) · [PDF p. 8–10](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=8).

- **Cómo seguir la traza de `Category` (p. 8–9):**
  1. `Category c = new Category(); c.setName("Gold");` → `c` está **`Transient`**.
  2. `em.persist(c); c.setName("Golden"); tx.commit(); em.close();` → pasa a `Persistent`, se persiste `"Golden"` al confirmar y al cerrar `em` pasa a **`Detached`**.
  3. `c.setName("Golden Class");` → modificación en estado **`Detached`** (sin sincronizar todavía).
  4. **Trampa de p. 8:** en el segundo `EntityManager`, `em.merge(c);` copia `"Golden Class"` al objeto gestionado (por eso la BD acabará con `"Golden Class"` al confirmar), pero **descarta el retorno**. La referencia `c` **sigue `Detached`**, de modo que `c.setName("Golden");` **no se sincroniza**.
  5. **Forma correcta de p. 9:** `c = em.merge(c); c.setName("First class");` → ahora `c` apunta a la instancia **`Persistent`** devuelta, así que `"First class"` sí se sincroniza al confirmar.
  6. **Borrado en p. 9:** `c = em.merge(c); em.remove(c); tx.commit(); em.close();` → `c` pasa a `Persistent`, luego a **`Removed`** y tras confirmar y cerrar queda en **`Transient`** (`c.setName("Good class");`).
- **Qué regla aplicar en identidad garantizada (p. 10):**
  - `Item a = em.find(Item.class, 1234);` y `Item b = em.find(Item.class, 1234);` en el **mismo `EntityManager`** cumplen **`a == b`**.
  - Tras `trx.commit(); em.close();`, tanto `a` como `b` quedan en **`Detached`**.
  - `Item c = em2.find(Item.class, 1234);` en un **`EntityManager` distinto (`em2`)** devuelve otra instancia Java: **`a != c`**.

::: aviso Error clásico en la traza de `merge()` (p. 8)
No confundas «se ignora el cambio posterior» con «se pierde toda la llamada a `merge()`»: en p. 8 el estado que `c` **ya tenía** (`"Golden Class"`) sí se copia al objeto gestionado interno y se actualiza en BD al hacer `commit()`. Lo que se pierde es únicamente la modificación ejecutada **después** sobre la variable `c` sin reasignar (`c.setName("Golden");`).
:::

## 4. Navegación por el grafo, `flush()` y transacciones sucesivas

Apuntes: [4. Navegación por el grafo, `flush()` y transacciones sucesivas](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#navegacion-flush-transacciones) · [Navegación por el grafo (p. 11)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#navegacion-por-el-grafo-p-11) · [Sincronización con `flush()` (p. 12)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#sincronizacion-de-la-sesion-con-la-bd-flush-p-12) · [Transacciones sucesivas (p. 13)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#un-contexto-de-persistencia-y-transacciones-sucesivas-p-13) · [PDF p. 11–13](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=11).

- **Navegación por el grafo (p. 11):**
  - **Regla:** las partes del grafo **aún no cargadas** solo pueden recorrerse mientras el **`EntityManager` está abierto**.
  - Una vez cerrado (`em.close()`), únicamente puede navegarse por los datos **ya cargados en memoria** (estado desvinculado / *detached*).
- **Sincronización con `flush()` (p. 12):**
  - **Regla crítica:** `flush()` sincroniza los cambios pendientes con la BD **dentro de la transacción actual**, por lo que esos cambios **todavía son reversibles mediante `rollback()`**.
  - Se retrasa todo lo posible y ocurre en tres supuestos:
    1. Al confirmar una transacción (`commit()`).
    2. Antes de una consulta, si es necesario (en modo `FlushModeType.AUTO`).
    3. Al invocar explícitamente `entityManager.flush()`.
  - Modos configurables mediante `entityManager.setFlushMode(...)`: **`FlushModeType.AUTO`** y **`FlushModeType.COMMIT`**.
- **Un contexto y transacciones sucesivas (p. 13):**
  - **`tx.commit()` no cierra el `EntityManager` ni desvincula las entidades:** en p. 13, `item` (cargado en la primera transacción) sigue **`Persistent`** después del primer `tx.commit()` porque `em.close()` aún no se ha ejecutado.
  - Por ello, `item.setDescription(...)` ejecutado entre el primer `tx.commit()` y el segundo `tx.begin()` queda registrado, y en el **segundo `tx.commit()`** se guardan **tanto `item` como `user`**.

::: examen `flush()` frente a `commit()` y `commit()` frente a `close()`
- `flush()` **sincroniza** SQL dentro de la transacción (reversible con `rollback()`); `commit()` **confirma** definitivamente la transacción (ejecutando el `flush()` necesario).
- `commit()` **finaliza la transacción**; `close()` **cierra el `EntityManager`** y pasa las entidades `Persistent` a `Detached`.
:::

## 5. API JPA, arquitectura y plantilla de excepciones

Apuntes: [5. API JPA, unidad de trabajo y gestión de excepciones](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#api-jpa-excepciones) · [Inicio y fin de una UoW (p. 16)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#inicio-y-fin-de-una-unidad-de-trabajo-p-16) · [Plantilla de excepciones (p. 17)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#plantilla-de-gestion-de-excepciones-p-17) · [PDF p. 14–17](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=14).

- **Cómo interpretar la arquitectura de `jakarta.persistence` (Figura 3, p. 14):**
  - `Persistence` arranca (`startsup`) → **`EntityManagerFactory`**.
  - `EntityManagerFactory` crea (`creates`, **`*`**) → **`EntityManager`**.
  - `EntityManager` crea (`creates`, **`*`**) → **`Query`**.
  - `EntityManager` proporciona (`provides`, **`1`**) → **`EntityTransaction`**.
  - `EntityManager` gestiona (`manages`, **`*`**) → **`Entity`** (*Managed Entities*, situado fuera del recuadro del paquete `jakarta.persistence`).
- **Qué localizar en el catálogo de métodos (Figura 4, p. 15):**
  - **`EntityManager`:** `clear()`, `close()`, `contains(Object)`, `createNamedQuery(String)`, tres sobrecargas de `createNativeQuery` (`(String)`, `(String, Class)`, `(String, String)`), `createQuery(String)`, `find(Class<T>, Object) <T>`, `flush()`, `getDelegate()`, `getFlushMode()`, `getReference(Class<T>, Object) <T>`, `getTransaction()`, `isOpen()`, `joinTransaction()`, `lock(Object, LockModeType)`, `merge(T) <T>`, `persist(Object)`, `refresh(Object)` y `remove(Object)`.
  - **`EntityTransaction`:** `begin()`, `commit()`, `getRollbackOnly()`, `isActive()`, `rollback()` y `setRollbackOnly()`.
  - **`Query`:** `executeUpdate()`, `getResultList()`, `getSingleResult()`, `setFirstResult(int)`, `setFlushMode(FlushModeType)`, `setHint(String, Object)`, `setMaxResults(int)` y seis sobrecargas de `setParameter` (por posición `int` o nombre `String`, con `Object`, `Calendar` + `TemporalType` o `Date` + `TemporalType`).
  - **`EntityManagerFactory`:** `close()`, `createEntityManager()`, `createEntityManager(Map)` e `isOpen()`.
- **Esquema de unidad de trabajo (p. 16):**
  - Creación con `Persistence.createEntityManagerFactory("caveatemptorDatabase")` → `emf.createEntityManager()` → `em.getTransaction()` → `tx.begin()`.
  - Fin en éxito: `tx.commit(); em.close();`. Fin en fallo: `tx.rollback(); em.close();`.
- **Cómo aplicar la plantilla de excepciones (p. 17):**
  - **`try` externo + `finally { em.close(); }`**: asegura el cierre de la sesión aunque falle la transacción o se relance la excepción.
  - **`try` interno + `catch (Exception ex)`**: protege `trx.begin()`, la lógica de negocio y `trx.commit()`.
  - **`if (trx.isActive()) { trx.rollback(); }`**: evita intentar revertir una transacción que ya no está activa.
  - **`throw ex;`**: relanza el error para no silenciar fallos en la capa superior.

::: examen Tres requisitos obligatorios de la plantilla de p. 17
1. Verificar **`if (trx.isActive())`** antes de invocar `trx.rollback()`.
2. **Relanzar** la excepción con **`throw ex;`** tras el `rollback()`.
3. Ejecutar **`em.close()`** dentro del bloque **`finally`** externo (no solo tras `trx.commit()`).
:::

## 6. Funcionamiento interno de `merge()`

Apuntes: [6. Funcionamiento interno de `merge()`](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#funcionamiento-merge) · [PDF p. 18](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=18).

- **Cómo interpretar las 3 ramas exactas del pseudocódigo (`T merge(T obj)`):**
  1. **`if (context.contains(obj))`** *(ya es `Persistent`)*: asigna `persistent = obj;` (sin cargar de BD ni copiar). Es el **único caso** en que la referencia devuelta coincide con `obj`.
  2. **`else if (bdd.contains(obj.id))`** *(es `Detached`)*: ejecuta `persistent = context.load(obj.id);` y después `copyFromTo(obj, persistent);`.
  3. **`else`** *(es `Transient`)*: ejecuta `persistent = context.newOfType(obj.class);` y después `copyFromTo(obj, persistent);`.
  - En las tres ramas se ejecuta **`return persistent;`**.
- **Regla de uso derivada:** siempre que el objeto entre en las ramas 2 o 3, **`obj` nunca queda gestionado**; solo la instancia devuelta lo está. Por eso hay que escribir `c = em.merge(c);`.
- **Interacción con la identidad garantizada (p. 10 + p. 18):** si en el contexto ya existe otra instancia gestionada `p` con el mismo `obj.id` que un objeto `Detached` `d`, `context.contains(d)` es falso (es otra referencia Java), entra en la rama 2 y `context.load(d.id)` recupera la instancia gestionada `p`, copia el estado de `d` sobre ella y la devuelve (`r == p`, `r != d`).

## 7. Errores frecuentes y distinciones críticas

| Confusión habitual | Regla correcta según la unidad | Referencia |
| --- | --- | --- |
| Pensar que `em.merge(c)` convierte `c` en `Persistent` sin reasignar | `merge(c)` devuelve la instancia gestionada; si `c` era `Detached` o `Transient`, `c` sigue sin gestionarse. | [Funcionamiento de `merge()`](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#funcionamiento-merge) |
| Creer que `flush()` confirma definitivamente y no admite `rollback()` | `flush()` sincroniza **dentro de la transacción actual**; los cambios siguen pudiendo revertirse con `rollback()`. | [`flush()` (p. 12)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#sincronizacion-de-la-sesion-con-la-bd-flush-p-12) |
| Suponer que `a == b` se cumple siempre que dos entidades tengan el mismo `id` | Solo se garantiza **`a == b` dentro del mismo `EntityManager`**; en dos contextos distintos se cumple `a != c`. | [Identidad (p. 10)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#transiciones-identidad) |
| Pensar que `tx.commit()` pasa automáticamente las entidades a `Detached` | Lo que pasa las entidades a `Detached` es cerrar/vaciar el contexto (`close()` o `clear()`), no `tx.commit()`. | [Transacciones sucesivas (p. 13)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#un-contexto-de-persistencia-y-transacciones-sucesivas-p-13) |
| Intentar navegar relaciones aún no cargadas tras `em.close()` | Tras cerrar el `EntityManager`, solo es accesible lo que **ya está cargado en memoria**. | [Navegación (p. 11)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#navegacion-por-el-grafo-p-11) |
| Llamar a `trx.rollback()` sin comprobar el estado o silenciar la excepción | La plantilla exige `if (trx.isActive()) trx.rollback();`, **`throw ex;`** y **`em.close()`** en `finally`. | [Excepciones (p. 17)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#plantilla-de-gestion-de-excepciones-p-17) |
| Atribuir cardinalidad `*` a `EntityManager -> EntityTransaction` o `1` a `EMF -> EM` | En la Figura 3: `EMF -> EM` es `creates (*)`, `EM -> Query` es `creates (*)`, `EM -> EntityTransaction` es `provides (1)` y `EM -> Entity` es `manages (*)`. | [API JPA (p. 14)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#api-jpa-excepciones) |
| Confundir métodos de `Query` con métodos de `EntityManager` | `setFirstResult`, `setMaxResults`, `setHint`, `setParameter` y `executeUpdate` pertenecen a `Query`; `persist`, `remove`, `refresh`, `contains`, `clear` y `lock` pertenecen a `EntityManager`. | [API JPA (p. 15)](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#api-jpa-excepciones) |

## 8. Límites, matices y erratas del material

Estas precisiones evitan tomar como reglas universales de Java o JPA las simplificaciones didácticas e históricas de las diapositivas:

- **Redeclaraciones en p. 8–9:** las diapositivas 8 y 9 redeclaran las variables locales `EntityManager em` y `EntityTransaction tx` en cada bloque para mostrarlos por separado. En un único método Java eso no compila; habría que reutilizarlas o renombrarlas. ([Transiciones `Category`](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#transiciones-identidad))
- **Constructor `new Long(1234)` en p. 13:** está deprecado desde Java 9; en código moderno se utiliza `1234L` o `Long.valueOf(1234)`. ([Transacciones sucesivas](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#un-contexto-de-persistencia-y-transacciones-sucesivas-p-13))
- **Captura histórica de la API en p. 15:** muestra firmas clásicas con `TemporalType` para `Date`/`Calendar`, presentes por compatibilidad. Además, `EntityManager` aparece recortado al final alfabético tras `remove(Object)` (por eso `setFlushMode(...)` se cita en p. 12 y se ve en `Query` en p. 15, pero no alcanza a salir en la captura de `EntityManager`). Tampoco muestra los tipos de retorno de la mayoría de métodos (solo `<T>` en `find`, `getReference` y `merge`). ([API JPA](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#api-jpa-excepciones))
- **Estado `Removed` en diagrama vs código:** la Figura 2 (p. 3) dibuja 3 estados (`Transient`, `Persistent`, `Detached`) y muestra `remove()` como flecha directa de `Persistent` a `Transient`, mientras que el código y la tabla de p. 4 y p. 9 distinguen explícitamente el estado intermedio `Removed` antes de confirmar y cerrar. ([Estados](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#ciclo-vida-estados))
- **Detalle de `em.createEntityManager()` en p. 17:** el ejemplo asume que `emf.createEntityManager()` ya devuelve un `EntityManager` válido antes del `try` externo; las diapositivas no entran en comprobaciones adicionales de nulidad ni en gestión de contenedores JTA. ([Excepciones](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#plantilla-de-gestion-de-excepciones-p-17))

::: aviso Alcance estricto del material
Cualquier comportamiento de JPA no descrito en `unidad.md` o en las 18 diapositivas del PDF (como nombres de excepciones concretas al navegar fuera de sesión o métodos ausentes de la captura y el texto) no forma parte de las reglas exigibles en esta unidad.
:::

## 9. Cómo abordar preguntas con afirmaciones combinadas (I, II, III, IV)

En el cuestionario difícil aparecen preguntas con afirmaciones numeradas (`I.`, `II.`, `III.` y, en su caso, `IV.`) que suelen mezclar **distintos apartados** (por ejemplo, combinar `merge()`, `flush()`, identidad y la plantilla de excepciones).

1. **Evalúa cada afirmación de forma independiente** y márcala como verdadera o falsa justificando el motivo concreto con la unidad (por ejemplo, si dice «`flush()` impide el `rollback()`», es falsa por p. 12).
2. **Vigila los cuantificadores exactos** antes de elegir opción:
   - **«Todas son correctas»** exige que todas sean verdaderas.
   - **«Todas son falsas»** exige que ninguna sea verdadera.
   - **«Alguna es incorrecta»** significa *una o más* (1, 2, 3 o todas), no necesariamente una sola.
   - **«Exactamente una es incorrecta»** exige que todas las demás sean verdaderas.
3. **Desconfía de absolutos sutiles:** palabras como *siempre*, *nunca*, *únicamente* o *automáticamente* suelen ocultar condiciones omitidas (por ejemplo, «`a == b` siempre para el mismo `id`» falla porque falta «dentro del mismo `EntityManager`»; «`merge(c)` siempre devuelve una nueva instancia» falla porque en la rama `context.contains(obj)` devuelve `obj`).
4. **Revisa las opciones mutuamente excluyentes:** cuando se pregunta por el conjunto exacto (`Solo I y III`, etc.), comprueba que todas y solo las que marcaste como verdaderas figuran en la opción elegida.

## Enlaces de estudio y práctica

- **Apuntes completos:** [Gestión de objetos persistentes](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes)
- **Resumen:** [Gestión de objetos persistentes — resumen](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes&vista=resumen)
- **Cuestionarios de práctica:** [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-gestion-de-objetos-persistentes--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-gestion-de-objetos-persistentes--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-gestion-de-objetos-persistentes--dificil)
- **PDF original:** [ES. Gestion de objetos persistentes en JPA.pdf](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf) ([p. 3](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=3) · [p. 8](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=8) · [p. 10](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=10) · [p. 12](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=12) · [p. 14](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=14) · [p. 17](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=17) · [p. 18](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=18))
