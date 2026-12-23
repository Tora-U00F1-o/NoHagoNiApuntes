---
asignatura: Repositorios de Información
titulo: Gestión de objetos persistentes
resumen: Ciclo de vida de entidades en JPA (Transient, Persistent, Detached y Removed), contexto de persistencia (EntityManager), ámbito de identidad garantizada, sincronización con flush(), transacciones, API JPA y funcionamiento interno de merge().
fuente: ES. Gestion de objetos persistentes en JPA.pdf
---

# Gestión de objetos persistentes

Esta unidad explica cómo **JPA** gestiona el **ciclo de vida** de las entidades en memoria mediante el **`EntityManager`** (sesión o contexto de persistencia). Frente al ciclo de vida simple de un objeto Java, JPA añade estados ligados a la base de datos (*Transient*, *Persistent*, *Detached* y *Removed*), actúa como **caché de primer nivel** con **identidad garantizada** dentro de una misma sesión, sincroniza cambios mediante **`flush()`** y define el comportamiento interno de **`merge()`** y el manejo seguro de transacciones y excepciones.

[Abrir el documento original](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf).

::: cifras
18 | diapositivas originales
3 | estados principales en el diagrama (`Transient`, `Persistent`, `Detached`)
2 | modos de sincronización (`FlushModeType.AUTO` y `COMMIT`)
3 | ramas internas en el pseudocódigo de `merge()`
:::

## Contenido {#contenido}

- [1. Ciclo de vida y estados de persistencia](#ciclo-vida-estados)
- [2. Contexto de persistencia y caché de primer nivel](#contexto-persistencia)
- [3. Transiciones en código y ámbito de identidad garantizada](#transiciones-identidad)
- [4. Navegación por el grafo, `flush()` y transacciones sucesivas](#navegacion-flush-transacciones)
- [5. API JPA, unidad de trabajo y gestión de excepciones](#api-jpa-excepciones)
- [6. Funcionamiento interno de `merge()`](#funcionamiento-merge)
- [Síntesis y referencias](#sintesis)

## 1. Ciclo de vida y estados de persistencia {#ciclo-vida-estados}

En Java puro (p. 2), un objeto se crea con `new`, vive **en memoria** y al perder todas sus referencias pasa a ser recolectado por el *garbage collector*.

[Ver diapositivas 2–4](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=2).

![Ciclo de vida simple de un objeto en Java](figuras/pagina-002-ciclo-vida-java.png)

*Figura 1. Ciclo de vida de un objeto Java ordinario (página real 2). [Ver figura en el PDF](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=2).*

Con persistencia JPA (p. 3–4), el objeto transita por **estados de persistencia** gestionados alrededor del estado **`Persistent`** (*«donde ocurre la magia»*):

![Diagrama de estados y transiciones de un objeto persistente en JPA](figuras/pagina-003-ciclo-vida-jpa.png)

*Figura 2. Ciclo de vida de una entidad en JPA: transiciones entre `Transient`, `Persistent` y `Detached` (página real 3). [Ver figura en el PDF](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=3).*

| Estado (p. 4 y p. 9) | Sinónimo en el PDF | Qué significa |
| --- | --- | --- |
| **`Transient`** | `New` | Objeto recién creado, **aún no vinculado** al gestor de persistencia (solo existe en la memoria de la JVM). |
| **`Persistent`** | `Managed` | Objeto **vinculado** al gestor de persistencia («está en sesión»): los cambios en sus campos se **persisten automáticamente** y la navegación **carga el grafo**. |
| **`Detached`** | Desvinculado | Objeto persistido que sigue en memoria tras desvincularse del gestor (p. ej. tras `close()` o `clear()`); existe en Java y en la BD, **pero sin sincronización**. |
| **`Removed`** *(mostrado en código, p. 9)* | — | Entidad marcada para borrado mediante `em.remove(c)`; tras confirmar y cerrar deja de existir en la BD y la referencia en Java queda como *Transient*. |

Las operaciones que entran al estado `Persistent` en la figura 2 son: `persist()`, `merge()`, `find()`, `getReference()`, `Query.getResultList()` y `Query.getSingleResult()`. Las que sacan a `Detached` son `close()` y `clear()`. La operación `remove()` saca de `Persistent` hacia `Transient` (tras eliminar en BD).

::: proceso
new → Transient → persist() / merge() → Persistent → close() / clear() → Detached → merge() → Persistent
:::

## 2. Contexto de persistencia y caché de primer nivel {#contexto-persistencia}

Las páginas 5–7 precisan el papel del **`EntityManager`** (también llamado **sesión** o **sesión de persistencia**):

[Ver diapositivas 5–7](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=5).

- El `EntityManager` determina el **ámbito de persistencia**: el ciclo de vida transcurre en la memoria de la JVM y un objeto «está en sesión» cuando está en estado **`Persistent`** (p. 5).
- Es una **caché de primer nivel** (p. 6) que:
  1. **Garantiza la identidad** en Java y en la BD: nunca habrá dos objetos con la misma identidad en una misma sesión.
  2. **Optimiza las consultas SQL** para minimizar el flujo de datos hacia y desde la BD mediante **detección de cambios** (*dirty checking*) y **escritura diferida** (*write-behind*).
- En un contexto de persistencia (`EntityManager`, p. 7):
  - Se ejecuta una **unidad de trabajo (UoW)** que al finalizar se sincroniza con la BD.
  - La sesión (EM) registra todos los cambios realizados durante la UoW en los objetos `Persistent`.
  - Al hacer **`COMMIT`** o **`FLUSH`**, se organizan todas las actualizaciones de la BD para mejorar el rendimiento.
  - **Se garantiza la identidad** porque cada fila de la BD se carga una sola vez (como objeto Java) en el contexto de persistencia *(aunque puede haber muchos contextos de persistencia simultáneos)*.

## 3. Transiciones en código y ámbito de identidad garantizada {#transiciones-identidad}

Las páginas 8–9 recorren todas las transiciones sobre un objeto `Category`, incluyendo una trampa clásica con **`merge()`**:

[Ver diapositivas 8–10](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=8).

```java title="Recorrido completo de estados con Category (parte 1)" origen="diapositiva 8"
Category c = new Category();
c.setName("Gold"); // <-- Transient

EntityManager em = emf.createEntityManager();
EntityTransaction tx = em.getTransaction();
tx.begin();
    em.persist(c); // <-- Persistent
    c.setName("Golden");
tx.commit();
em.close();

c.setName("Golden Class"); // <-- Detached

EntityManager em = emf.createEntityManager();
EntityTransaction tx = em.getTransaction();
tx.begin();
    em.merge(c); // <-- Detached & DB updated later
    c.setName("Golden"); // Detached
tx.commit();
em.close();
```

```java title="Recorrido completo de estados con Category (parte 2)" origen="diapositiva 9"
EntityManager em = emf.createEntityManager();
EntityTransaction tx = em.getTransaction();
tx.begin();
    c = em.merge(c); // <-- Persistent
    c.setName("First class");
tx.commit();
em.close();

EntityManager em = emf.createEntityManager();
EntityTransaction tx = em.getTransaction();
tx.begin();
    c = em.merge(c); // <-- Persistent
    em.remove(c); // <-- Removed
tx.commit();
em.close();

c.setName("Good class"); // <-- Transient
```

::: aviso Trampa crítica de `merge()` y nota de compilación (p. 8–9)
- Observa la diferencia entre `em.merge(c);` en p. 8 y `c = em.merge(c);` en p. 9: **`merge(c)` NO convierte en `Persistent` la referencia original `c`**, sino que devuelve la instancia gestionada (`Persistent`). Por eso, en p. 8, `c.setName("Golden");` se ejecuta sobre el objeto `Detached` y **no** se sincroniza.
- *(Nota didáctica: en el PDF las diapositivas 8–9 redeclaran las variables locales `em` y `tx` varias veces en secuencia para mostrar cada bloque de forma independiente; en un mismo método Java habría que reutilizarlas o usar nombres distintos.)*
:::

La página 10 demuestra el **ámbito de identidad garantizada**: `==` solo coincide **dentro del mismo contexto de persistencia**:

```java title="Identidad garantizada dentro del mismo EntityManager, pero no entre dos distintos" origen="diapositiva 10"
EntityManager em = emf.createEntityManager();
EntityTransaction trx = em.getTransaction();
trx.begin();

// Load Item with identifier value "1234"
Item a = em.find(Item.class, 1234);
Item b = em.find(Item.class, 1234);

assert(a == b); // True, a and b are same object

trx.commit();
em.close();

// References to a and b are now in detached state

EntityManager em2 = emf.createEntityManager();
EntityTransaction trx2 = em2.getTransaction();
trx2.begin();

Item c = em2.find(Item.class, 1234);

assert(a != c); // a and c are different objects

trx2.commit();
em2.close();
```

## 4. Navegación por el grafo, `flush()` y transacciones sucesivas {#navegacion-flush-transacciones}

[Ver diapositivas 11–13](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=11).

### Navegación por el grafo (p. 11)

- Navegar por las partes del grafo **aún no cargadas** solo es posible **con el contexto de persistencia abierto**.
- Una vez cerrado el `EntityManager`, **solo se puede navegar por lo que ya está en memoria** (estado desvinculado / *detached*).

### Sincronización de la sesión con la BD: `flush()` (p. 12)

- `flush()` **sincroniza los cambios pendientes** con la BD **dentro de la transacción actual**. **Estos cambios aún pueden deshacerse** (mediante `rollback`).
- Se retrasa todo lo posible y ocurre cuando:
  1. Se **confirma una transacción** (`commit()`), o
  2. **Antes de una consulta**, si es necesario (en modo `AUTO`), o
  3. Se llama explícitamente a **`entityManager.flush()`**.
- Se puede configurar con `entityManager.setFlushMode(...)`:
  - **`FlushModeType.AUTO`**
  - **`FlushModeType.COMMIT`**

### Un contexto de persistencia y transacciones sucesivas (p. 13)

Un mismo `EntityManager` puede permanecer abierto a lo largo de **varias transacciones sucesivas** sin que las entidades cargadas pasen a `Detached`:

```java title="Un contexto de persistencia abarcando transacciones sucesivas" origen="diapositiva 13"
EntityManager em = emf.createEntityManager();
EntityTransaction tx = em.getTransaction();

tx.begin();
Item item = em.find(Item.class, new Long(1234));
tx.commit();

item.setDescription(...); // item sigue persistent

tx.begin();
User user = em.find(User.class, new Long(3456));
user.setPassword("secret");
tx.commit();              // item y user se guardan aquí

em.close();
```

*(Nota: el PDF utiliza `new Long(1234)`, constructor deprecado desde Java 9; en código moderno se usa `1234L` o `Long.valueOf(1234)`.)*

## 5. API JPA, unidad de trabajo y gestión de excepciones {#api-jpa-excepciones}

Las páginas 14–15 resumen la estructura y operaciones principales del paquete `jakarta.persistence`:

[Ver diapositivas 14–17](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=14).

![Arquitectura de la API jakarta.persistence](figuras/pagina-014-api-jpa-arquitectura.png)

*Figura 3. Relaciones entre `Persistence`, `EntityManagerFactory`, `EntityManager`, `Query`, `EntityTransaction` y entidades gestionadas (página real 14). [Ver figura en el PDF](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=14).*

![Métodos principales de EntityManager, EntityTransaction, Query y EntityManagerFactory](figuras/pagina-015-api-jpa-metodos.png)

*Figura 4. Catálogo de métodos de las interfaces principales de la API JPA (página real 15). [Ver figura en el PDF](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=15).*

*(Nota sobre p. 15: la captura del IDE muestra firmas clásicas con `TemporalType` para `Date`/`Calendar`, aún presentes por compatibilidad en la API.)*

### Inicio y fin de una unidad de trabajo (p. 16)

```java title="Esquema básico de unidad de trabajo JPA" origen="diapositiva 16"
EntityManagerFactory emf =
    Persistence.createEntityManagerFactory("caveatemptorDatabase");

// Inicio de una unidad de trabajo
EntityManager em = emf.createEntityManager();
EntityTransaction tx = em.getTransaction();
tx.begin();

// Fin de una unidad de trabajo (éxito)
tx.commit();
em.close();

// Fin de una unidad de trabajo (fallo)
tx.rollback();
em.close();
```

### Plantilla de gestión de excepciones (p. 17)

```java title="Gestión segura de transacciones y excepciones con EntityManager" origen="diapositiva 17"
EntityManager em = emf.createEntityManager();
try {
    EntityTransaction trx = em.getTransaction();
    trx.begin();

    try {
        // do business logic here
        ...
        trx.commit();
    } catch (Exception ex) {
        if ( trx.isActive() ) {
            trx.rollback();
        }
        throw ex;
    }
} finally {
    em.close();
}
```

::: examen Puntos clave del patrón de la página 17
- Comprobar siempre **`if (trx.isActive())`** antes de invocar `trx.rollback()`.
- **Relanzar la excepción (`throw ex;`)** tras revertir la transacción (no silenciarla).
- Cerrar siempre el `EntityManager` en el bloque **`finally { em.close(); }`** para liberar la sesión.
:::

## 6. Funcionamiento interno de `merge()` {#funcionamiento-merge}

La última diapositiva (p. 18) explica con pseudocódigo por qué `merge()` exige reasignar su valor de retorno:

[Ver diapositiva 18](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=18).

```java title="Pseudocódigo del comportamiento interno de merge()" origen="diapositiva 18"
T merge(T obj) {
    T persistent;
    if ( context.contains( obj ) ) {             // Ya está en el contexto (Persistent)
        persistent = obj;
    }
    else if ( bdd.contains( obj.id ) ) {         // No es Persistent, pero existe en BD (Detached)
        persistent = context.load( obj.id );     // Lo carga de la BD
        copyFromTo(obj, persistent);             // Copia su estado al nuevo objeto persistent
    }
    else {                                       // Es Transient
        persistent = context.newOfType( obj.class ); // Crea un nuevo objeto persistent
        copyFromTo(obj, persistent);             // Copia su estado
    }
    return persistent;                           // Devuelve la versión persistent
}
```

**Ejemplo didáctico:** contraste directo al actualizar una entidad `Detached`:

```java title="Uso incorrecto frente a uso correcto de merge()" origen="ejemplo didáctico"
// INCORRECTO: se descarta el retorno; c sigue Detached
em.merge(c);
c.setName("Golden"); // este cambio NO queda bajo seguimiento

// CORRECTO: se trabaja con la instancia gestionada devuelta
c = em.merge(c);
c.setName("First class"); // este cambio SÍ se sincroniza al commit/flush
```

## Síntesis y referencias {#sintesis}

- Una entidad JPA pasa por **`Transient`**, **`Persistent`** (gestionada en sesión), **`Detached`** (desvinculada) y **`Removed`** (marcada para borrado).
- El **`EntityManager`** es una **caché de primer nivel** que implementa una **unidad de trabajo (UoW)**: detecta cambios automáticamente, difiere escrituras y garantiza **identidad única (`a == b`) dentro de un mismo contexto**, pero no entre dos contextos distintos.
- **`flush()`** sincroniza dentro de la transacción actual (aún reversible con `rollback`). Por defecto (`FlushModeType.AUTO`) ocurre en `commit`, antes de consultas necesarias o al llamarlo explícitamente.
- **`merge(obj)`** no gestiona `obj` si estaba `Detached` o `Transient`: carga/crea una instancia `Persistent`, copia el estado y **devuelve esa instancia**; siempre debe reasignarse (`obj = em.merge(obj)`).
- La navegación a asociaciones no cargadas solo funciona **con el `EntityManager` abierto**.

::: pregunta ¿Qué diferencia hay entre `flush()` y `commit()`?
`flush()` envía los cambios SQL pendientes a la BD **dentro de la transacción actual**, por lo que todavía pueden deshacerse con `rollback()`. `commit()` confirma definitivamente la transacción (invocando previamente el `flush()` necesario).
:::

::: pregunta ¿Cuándo se cumple `a == b` para dos llamadas `find(Item.class, 1234)`?
Siempre que ambas se ejecuten **dentro del mismo `EntityManager` (contexto de persistencia)**. Si se ejecutan en dos `EntityManager` distintos (`em` y `em2`), devuelven objetos Java diferentes (`a != c`).
:::

::: examen Claves rápidas de esta unidad
1. Estados `Transient`, `Persistent`, `Detached` y `Removed`, y qué métodos provocan cada transición (p. 3–4, 8–9).
2. Diferencia entre `em.merge(c);` y `c = em.merge(c);` explicada con el pseudocódigo de p. 18.
3. Identidad garantizada solo dentro del mismo `EntityManager` (`assert(a == b)` vs `assert(a != c)`, p. 10).
4. Plantilla `try / catch / finally` con `if (trx.isActive()) trx.rollback(); throw ex;` y `em.close()` en `finally` (p. 17).
:::

**Enlaces al PDF original:**

- [Ciclo de vida y estados](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=3) · [Contexto y UoW](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=5) · [Transiciones `Category`](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=8) · [Identidad garantizada](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=10) · [`flush()`](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=12) · [API JPA](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=14) · [Excepciones](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=17) · [`merge()`](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=18).

### Cobertura y notas de revisión

- **Páginas analizadas:** 1–18 (100 % del PDF `ES. Gestion de objetos persistentes en JPA.pdf`).
- **Figuras extraídas en `figuras/`:** 4 (`pagina-002-ciclo-vida-java.png`, `pagina-003-ciclo-vida-jpa.png`, `pagina-014-api-jpa-arquitectura.png`, `pagina-015-api-jpa-metodos.png`).
- **Ejemplos originales conservados:** `Category` (p. 8–9), identidad con `Item` (p. 10), transacciones sucesivas (p. 13), UoW (p. 16), excepciones (p. 17) y pseudocódigo `merge()` (p. 18).
- **Ejemplos didácticos añadidos:** 1 comparación breve de `em.merge(c)` frente a `c = em.merge(c)` (sección 6).
- **Erratas y límites detectados:** redeclaraciones didácticas de `em`/`tx` en p. 8–9 y uso de `new Long(...)` deprecado en p. 13.
