---
asignatura: Repositorios de Información
titulo: Algunas preguntas interesantes — resumen
resumen: Síntesis transversal de los cinco bloques de preguntas clave de JPA: modelo de dominio Java, ciclo de vida/caché, mapeo y cambio de SGBD, diagnóstico JPQL y arquitectura hexagonal.
fuente: ES. preguntas interesantes.pdf
---

# Algunas preguntas interesantes: resumen

Esta unidad condensa las respuestas a las preguntas de repaso oficial de JPA (`ES. preguntas interesantes.pdf`), conectando todos los bloques de la asignatura en una vista rápida de consulta.

## Tabla de decisiones críticas

| Bloque | Pregunta clave | Respuesta corta |
| --- | --- | --- |
| **Modelo Java** | ¿`equals`/`hashCode` en Entidad vs `ValueType`? | Entidad: **solo identidad**. `ValueType`: **todos** los atributos (inmutable, sin *setters*). |
| **Modelo Java** | ¿Por qué `Associations.X.link/unlink`? | Mantiene coherentes ambos extremos de asociaciones bidireccionales sin romper la encapsulación (`_set`→`add`; `remove`→`_set(null)`). |
| **Mapeador** | Tras `find()` y modificar el objeto, ¿qué falta? | **Solo `commit()`**: está `Persistent` y JPA sincroniza los cambios (*dirty checking*). |
| **Mapeador** | ¿Qué provoca `LazyInitializationException`? | Acceder a una colección/asociación `LAZY` cuando el `EntityManager` ya está cerrado (`Detached`). |
| **Mapeo** | ¿Carga por defecto y cambio de MySQL a Oracle? | `MANY = LAZY`, `ONE = EAGER`. Cambiar SGBD solo requiere `persistence.xml` + driver JDBC. |
| **Mapeo** | ¿Qué pasa si falta `mappedBy` en bidireccional? | JPA crea **dos asociaciones independientes** (duplicando FK/tabla intermedia). |
| **JPQL** | ¿Qué falla en `select i.workOrders.vehicle.client`? | Atraviesa una **colección** (`workOrders`) con join implícito `.` (usar `join i.workOrders w`). |
| **Arquitectura** | ¿Puertos de entrada vs de salida? | Entrada: `*Service` (`MechanicCrudService`, `InvoicingService`). Salida: `*Repository`, `*Queries`, `EmailSender`, `ReportGenerator`. |
| **Arquitectura** | ¿`Vehicle` en Command vs `VehicleDto` en Action? | `Vehicle` (`Persistent`): navegar `v.getWorkOrders()`. `VehicleDto` (sin grafo): llamar a un **servicio**. |
| **Arquitectura** | ¿Dónde añadir auditoría con `ThreadLocal` una vez? | En **`CommandExecutor` / `JpaCommandExecutor`**. |

## Reglas transversales de oro

- **Dominio puro:** un `import uo.ri.cws.application.repository.*` en una entidad del dominio viola la regla de dependencia hexagonal.
- **No devolver entidades desde servicios:** presentar entidades con colecciones perezosas provoca `LazyInitializationException` en la UI.
- **No llamar a servicios desde comandos:** reentra por `CommandExecutor` rompiendo el límite transaccional único; extrae la lógica común al dominio.
- **Comandos cortos:** un comando demasiado largo suele indicar lógica de negocio fugada del modelo de dominio.

## Enlaces de estudio

- Apuntes completos: [Algunas preguntas interesantes](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes)
- Claves de examen: [Algunas preguntas interesantes — claves de examen](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes&vista=examen)
- Cuestionarios de práctica: [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-algunas-preguntas-interesantes--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-algunas-preguntas-interesantes--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-algunas-preguntas-interesantes--dificil)
- Apartados clave: [Modelo Java](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes#implementar-modelo-java) · [Mapeador](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes#funcionamiento-mapeador) · [Mapeo](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes#mapeo) · [JPQL](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes#consultas-jpql) · [Arquitectura](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes#arquitectura)
- PDF original: [ES. preguntas interesantes.pdf](ES.%20preguntas%20interesantes.pdf) ([p. 1](ES.%20preguntas%20interesantes.pdf#page=1) · [p. 2](ES.%20preguntas%20interesantes.pdf#page=2) · [p. 3](ES.%20preguntas%20interesantes.pdf#page=3) · [p. 4](ES.%20preguntas%20interesantes.pdf#page=4))
