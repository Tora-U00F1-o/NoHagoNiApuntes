---
asignatura: Repositorios de Información
titulo: Gestión de objetos persistentes — resumen
resumen: Síntesis del ciclo de vida de entidades en JPA, contexto de persistencia, flush(), gestión segura de transacciones/excepciones y funcionamiento de merge().
fuente: ES. Gestion de objetos persistentes en JPA.pdf
---

# Gestión de objetos persistentes: resumen

En JPA, el **`EntityManager`** (sesión o contexto de persistencia) actúa como **caché de primer nivel** y **unidad de trabajo (UoW)**: controla los estados de las entidades, detecta cambios, difiere escrituras y garantiza que cada fila cargada tenga una única instancia Java dentro de la misma sesión.

## Estados de persistencia

| Estado | Sinónimo | Características |
| --- | --- | --- |
| **`Transient`** | `New` | Solo existe en memoria JVM; no vinculado a ningún `EntityManager`. |
| **`Persistent`** | `Managed` | Vinculado a la sesión; cambios persistidos automáticamente y navegación activa. |
| **`Detached`** | Desvinculado | Persistido previamente, pero fuera del `EntityManager` (`close()`/`clear()`); sin sincronización. |
| **`Removed`** | — | Marcado para borrado con `remove()`; tras `commit()` y `close()`, la referencia queda *Transient*. |

## Identidad garantizada y navegación

- **Dentro del mismo `EntityManager`:** dos `find(Item.class, 1234)` devuelven el **mismo objeto** (`a == b`).
- **Entre dos `EntityManager` distintos:** devuelven objetos **diferentes** (`a != c`).
- **Navegación por el grafo:** las partes aún no cargadas solo se pueden navegar **con el contexto de persistencia abierto**; una vez cerrado, solo se accede a lo ya cargado en memoria.

## `flush()` y transacciones

- **`flush()`** sincroniza los cambios pendientes con la BD **dentro de la transacción actual** (todavía reversible con `rollback()`).
- Se ejecuta al confirmar (`commit()`), antes de una consulta si hace falta (en modo `AUTO`), o llamando a `entityManager.flush()`. Configurable con `FlushModeType.AUTO` o `FlushModeType.COMMIT`.
- Un mismo `EntityManager` puede abarcar **transacciones sucesivas**.
- **Patrón seguro de excepciones:** dentro de `try { trx.begin(); ... trx.commit(); }`, en el `catch` comprobar **`if (trx.isActive()) trx.rollback();`** y relanzar (`throw ex;`); cerrar siempre **`em.close()`** en `finally`.

## La trampa de `merge()`

`merge(obj)` **no** convierte en `Persistent` la referencia `obj` si estaba `Detached` o `Transient`:

1. Si ya está en el contexto (`Persistent`), devuelve `obj`.
2. Si existe en BD (`Detached`), lo carga, copia el estado desde `obj` y devuelve la copia gestionada.
3. Si es `Transient`, crea una nueva instancia gestionada, copia el estado y la devuelve.

Por eso debe **reasignarse siempre el retorno**: `c = em.merge(c);`.

## Enlaces de estudio

- Apuntes completos: [Gestión de objetos persistentes](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes)
- Claves de examen: [Gestión de objetos persistentes — claves de examen](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes&vista=examen)
- Cuestionarios de práctica: [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-gestion-de-objetos-persistentes--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-gestion-de-objetos-persistentes--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-gestion-de-objetos-persistentes--dificil)
- Apartados clave: [Estados](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#ciclo-vida-estados) · [Contexto y caché](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#contexto-persistencia) · [Transiciones e identidad](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#transiciones-identidad) · [`flush()`](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#navegacion-flush-transacciones) · [API y excepciones](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#api-jpa-excepciones) · [`merge()`](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#funcionamiento-merge)
- PDF original: [ES. Gestion de objetos persistentes en JPA.pdf](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf) ([p. 3](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=3) · [p. 10](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=10) · [p. 12](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=12) · [p. 17](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=17) · [p. 18](ES.%20Gestion%20de%20objetos%20persistentes%20en%20JPA.pdf#page=18))
