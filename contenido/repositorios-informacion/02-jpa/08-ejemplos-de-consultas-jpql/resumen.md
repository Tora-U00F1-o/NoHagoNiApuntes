---
asignatura: Repositorios de Información
titulo: Ejemplos de consultas JPQL — resumen
resumen: Síntesis de los patrones clave extraídos de las 30 consultas JPQL de CarWorkshop: enums cualificados, fechas semiabiertas, concat, treat, left join con count(distinct) y + 0.0, GROUP BY/type() y subconsultas IN / >= ALL.
fuente: ES. JPQL. Ejemplos de consultas.pdf
---

# Ejemplos de consultas JPQL: resumen

Este documento resume los **10 patrones prácticos** presentes en las **30 consultas JPQL** de *CarWorkshop*, complementando la teoría de [Consultas con JPQL](?u=repositorios-informacion%2Fjpa-consultas-con-jpql).

## Patrones esenciales del repertorio

| Patrón | Sintaxis representativa | Ejemplos |
| --- | --- | --- |
| **Navegación por *Value Object*** | `c.address.city = 'Oviedo'`, `mp.accumulated.amount` | 2, 20, 23, 29 |
| **Enumerado cualificado** | `uo.ri.cws.domain.WorkOrder.WorkOrderState.FINISHED` | 4 |
| **Intervalo de fechas semiabierto** | `a.date >= '2012-11-01' and a.date < '2012-12-01'` | 5, 19, 27 |
| **Búsqueda insensible con parámetro** | `lower(s.sparePart.description) like concat('%', concat(?1, '%'))` | 3, 10 |
| **Join implícito vs explícito** | Punto (`.`) solo en `N:1`/`1:1`; `join f.workOrders a` en colecciones | 6–10 vs 11–14 |
| ***Downcast* polimórfico** | `treat(mp as CreditCard).number = ?1` | 13 |
| **Comparación de entidades** | `a.vehicle.client <> mp.client` | 14 |
| **Medias exactas sin truncado** | `(count(s) + 0.0) / count(distinct a)` con `left join` | 20–22 |
| **Agrupación polimórfica y filtro nulo** | `group by type(mp)` y `having a.mechanic.id is not null` | 24–25 |
| **Máximo sobre agregados** | `select distinct ...` + subconsulta correlada `>= ALL (...)` | 29–30 |

## Tres reglas que evitan la mayoría de errores

1. **En medias por entidad raíz (ej. 20–22):** combina **`left join`** (incluye entidades con 0 hijos), **`count(distinct raíz)`** (evita multiplicar el denominador por los joins) y **`+ 0.0`** (evita división entera truncada).
2. **En conteos y proyecciones tras joins (ej. 19, 29–30):** usa `count(distinct i.workOrder)` cuando un registro padre puede tener varios hijos, y `select distinct` cuando la consulta externa recorre el lado `N` (`PaymentMean`, `Substitution`).
3. **En subconsultas agregadas (ej. 17, 28–30):** usa `=` para un único escalar (`max`), `in` para conjuntos de IDs (`group by ... having sum(...) > 240`), y `>= ALL` con subconsulta correlada para hallar el máximo de una suma por grupo.

## Enlaces de estudio

- Apuntes completos: [Ejemplos de consultas JPQL](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql)
- Claves de examen: [Ejemplos de consultas JPQL — claves de examen](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql&vista=examen)
- Cuestionarios de práctica: [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-ejemplos-de-consultas-jpql--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-ejemplos-de-consultas-jpql--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-ejemplos-de-consultas-jpql--dificil)
- Apartados clave: [Sencillas (1–5)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#consultas-sencillas) · [Join implícito (6–10)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#navegacion-join-implicito) · [Join explícito (11–14)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#navegacion-join-explicito) · [Agregados (15–22)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#funciones-agregacion) · [`GROUP BY` (23–27)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#consultas-group-by) · [Subconsultas (28–30)](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql#consultas-subconsultas)
- PDF original: [ES. JPQL. Ejemplos de consultas.pdf](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf) ([p. 1](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=1) · [p. 2](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=2) · [p. 3](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=3) · [p. 4](ES.%20JPQL.%20Ejemplos%20de%20consultas.pdf#page=4))
