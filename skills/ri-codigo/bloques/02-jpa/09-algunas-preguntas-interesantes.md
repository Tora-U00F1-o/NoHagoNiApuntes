---
bloque: 02-jpa
unidad: 09-algunas-preguntas-interesantes
id_unidad: jpa-algunas-preguntas-interesantes
fuente_pdf: ES. preguntas interesantes.pdf
paginas_revisadas: 1-4
estado: Activa
cargar_cuando: revisar decisiones límite y antipatrones de JPA (pureza del dominio, LazyInitializationException al salir del servicio, colaboración entre comandos y servicios, auditoría transversal en CommandExecutor, cambio de SGBD y diagnóstico de consultas JPQL)
---

# Reglas de código — Algunas preguntas interesantes

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Consolidar las reglas de decisión, casos límite y antipatrones evaluados en el cuestionario oficial de repaso *Algunas preguntas interesantes*, complementando las fichas [01](01-introduccion.md)–[07](07-arquitectura.md).
- **Reglas críticas (máxima prioridad):**
  - `JPA-U09-MUST-01` y `JPA-U09-NO-01`: Prohibido cualquier `import` de `application`/`infrastructure` dentro de `uo.ri.cws.domain`.
  - `JPA-U09-MUST-02` y `JPA-U09-NO-02`: Prohibido devolver entidades del dominio desde servicios e iterar colecciones `LAZY` en presentación (`LazyInitializationException`); devolver siempre DTOs.
  - `JPA-U09-MUST-03` y `JPA-U09-NO-03`: Un comando **no** debe invocar la capa de servicio ni reentrar por `CommandExecutor`; extraer lógica común al dominio.
  - `JPA-U09-MUST-04`: Centralizar aspectos transversales (como auditoría con `ThreadLocal`) en `CommandExecutor`.
  - `JPA-U09-MUST-05`: Garantizar la portabilidad de SGBD (p. ej. MySQL → Oracle) tocando solo `persistence.xml` y driver JDBC.
- **Dependencias con otras fichas:** Síntesis transversal de [02-desadaptacion-objeto-relacional.md](02-desadaptacion-objeto-relacional.md), [03-modelo-de-dominio-a-java.md](03-modelo-de-dominio-a-java.md), [04-gestion-de-objetos-persistentes.md](04-gestion-de-objetos-persistentes.md), [05-mapeo-de-clases.md](05-mapeo-de-clases.md), [06-consultas-con-jpql.md](06-consultas-con-jpql.md) y [07-arquitectura.md](07-arquitectura.md).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JPA-U09-MUST-01` | Mantener el paquete `domain` libre de imports de `application` (p. ej. `uo.ri.cws.application.repository.*`) e `infrastructure`. | `uo.ri.cws.domain` | Buscar `import uo.ri.cws.application` / `infrastructure` en `domain` (0 resultados). | `PDF p. 3`, `unidad.md#arquitectura` |
| `JPA-U09-MUST-02` | Devolver **DTOs** (nunca entidades con colecciones perezosas) desde la capa de servicio hacia presentación para evitar `LazyInitializationException` y acoplamiento. | `*Service`, `*ServiceImpl`, `*Command` | Verificar firmas públicas de servicios y ausencia de acceso a colecciones de entidad en presentación. | `PDF p. 2, 4`, `unidad.md#arquitectura` |
| `JPA-U09-MUST-03` | Mantener los comandos breves delegando la lógica de negocio en las entidades del dominio, sin invocar fachadas de servicio ni reentrar en `CommandExecutor`. | `*Command` | Comprobar que ningún comando importa `*Service` ni llama a `Factories.executor`. | `PDF p. 3-4`, `unidad.md#arquitectura` |
| `JPA-U09-MUST-04` | Implementar aspectos transversales (p. ej. auditoría `<usuario, fecha, hora, método>` con `ThreadLocal`) una sola vez en **`CommandExecutor` / `JpaCommandExecutor`**. | `executor` | Verificar que la auditoría no esté duplicada en cada comando. | `PDF p. 3-4`, `unidad.md#arquitectura` |
| `JPA-U09-MUST-05` | Permitir el cambio de SGBD (p. ej. MySQL → Oracle) modificando únicamente `persistence.xml` (URL, driver, dialecto) y la dependencia JDBC. | Configuración y consultas | Confirmar ausencia de SQL específico del SGBD en repositorios salvo necesidad explícita. | `PDF p. 2`, `unidad.md#mapeo` |
| `JPA-U09-MUST-06` | Distinguir errores de precondición/programación (**`IllegalArgumentException`**) de violaciones de reglas de negocio (**`BusinessException`**). | Dominio y comandos | Revisar `ArgumentChecks` vs `BusinessChecks`. | `PDF p. 3`, `unidad.md#arquitectura` |
| `JPA-U09-MUST-07` | Incluir solo `equals`/`hashCode` por identidad en entidades (todos los atributos en `ValueType`), `mappedBy` en bidireccionales y `toString()` sin referencias/colecciones de otras entidades. | Dominio y mapeo | Revisar métodos `equals`, `hashCode`, `toString` y mapeos bidireccionales. | `PDF p. 1-2`, `unidad.md#implementar-modelo-java` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JPA-U09-CONV-01` | Clasificar correctamente puertos de entrada (`*Service`) frente a puertos de salida (`*Repository`, `*Queries`, `EmailSender`, `ReportGenerator`). | `MechanicCrudService` (entrada) vs `InvoiceRepository` (salida) | Arquitectura hexagonal | `PDF p. 3`, `unidad.md#arquitectura` |
| `JPA-U09-CONV-02` | Para actualizar una entidad `Persistent` recuperada con `find(...)`, modificar sus atributos y simplemente hacer `commit()` (sin llamadas redundantes a `merge()`/`update()`). | `v.markAsFinished(); /* commit al salir del executor */` | Comandos | `PDF p. 2`, `unidad.md#funcionamiento-mapeador` |
| `JPA-U09-CONV-03` | Preferir externalizar el mapeo en `META-INF/orm.xml` cuando se priorice la pureza hexagonal del dominio sin anotaciones JPA. | `<entity class="...Alumno">` en `orm.xml` | Dominio / mapeo | `PDF p. 2-3`, `unidad.md#arquitectura` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JPA-U09-NO-01` | `import uo.ri.cws.application.repository.*;` dentro de una entidad del dominio. | Viola la regla de dependencia de la arquitectura hexagonal. | Mantener `domain` sin dependencias externas; consultar repositorios desde los comandos. | `PDF p. 3`, `unidad.md#arquitectura` |
| `JPA-U09-NO-02` | Devolver una entidad `Client` desde el servicio (tras cerrar el EM en `finally`) e iterar `c.getVehicles()` en presentación. | Provoca `LazyInitializationException` y rompe el aislamiento de capas. | Devolver un DTO (`ClientDto`) y pedir las órdenes/vehículos mediante un método de servicio específico. | `PDF p. 4`, `unidad.md#arquitectura` |
| `JPA-U09-NO-03` | Invocar la capa de servicio o `CommandExecutor` desde dentro de un `Command`. | Reentra en la transacción rompiendo la atomicidad y mezcla capas. | Extraer la lógica compartida al dominio o usar repositorios directamente dentro del mismo comando. | `PDF p. 4`, `unidad.md#arquitectura` |
| `JPA-U09-NO-04` | Escribir `select * from TMechanics`, usar nombres de entidad en minúsculas (`mechanics`), omitir alias o atravesar colecciones con `.` (`i.workOrders.vehicle.client`) en JPQL. | Sintaxis JPQL inválida (SQL mezclado o navegación ilegal por colección). | Usar `select m from Mechanic m` y `join i.workOrders w`. | `PDF p. 2-3`, `unidad.md#consultas-jpql` |
| `JPA-U09-NO-05` | Omitir `mappedBy` en asociaciones bidireccionales o incluir colecciones/entidades en `toString()`. | Crea asociaciones duplicadas en BD y bucles infinitos o cargas perezosas accidentales en `toString()`. | Añadir `mappedBy` en el lado inverso y excluir referencias/colecciones de `toString()`. | `PDF p. 1-2`, `unidad.md#mapeo` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### 1. `JPA-U09-NO-02` — Devolver entidad y navegar `LAZY` en presentación vs devolver DTO y servicio

**PROHIBIDO (MAL):**

```java
// Presentación (EM ya cerrado -> LazyInitializationException)
Client c = as.findClientById(123L);
for (Vehicle v : c.getVehicles()) {
    Printer.print(v);
}
```

**OBLIGATORIO (BIEN):**

```java
// Presentación: trabaja exclusivamente con DTOs y servicios
List<VehicleDto> vehicles = vehicleService.findByClientId(clientDto.id);
for (VehicleDto v : vehicles) {
    Printer.print(v);
}
```

#### 2. `JPA-U09-NO-04` — Navegar colección con punto vs `join` explícito

**PROHIBIDO (MAL):**

```sql
select i.workOrders.vehicle.client
from Invoice i
where i.date = '12/12/2014'
```

**OBLIGATORIO (BIEN):**

```sql
select w.vehicle.client
from Invoice i join i.workOrders w
where i.date = ?1
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JPA-U09-IF-01` | Se dispone de una entidad **`Vehicle`** dentro de un **`Command`** (EM abierto) y se necesitan sus `WorkOrders` | Preferir la navegación directa **`vehicle.getWorkOrders()`** (salvo que se requiera filtrado/ordenación vía repositorio). | `PDF p. 4`, `unidad.md#arquitectura` |
| `JPA-U09-IF-02` | Se dispone de un **`VehicleDto`** dentro de una **`Action`** de presentación y se necesitan sus `WorkOrders` | Invocar una **operación de servicio** (p. ej. `findWorkOrdersByVehicleId`/`PlateNumber`) mediante `Factories.service`. | `PDF p. 4`, `unidad.md#arquitectura` |
| `JPA-U09-IF-03` | Se necesita cargar agresivamente una colección `MANY` solo en una consulta concreta | Usar **`JOIN FETCH`** en JPQL (sin alias, con `DISTINCT` y sin varias colecciones en paralelo) en vez de cambiar el mapeo global a `EAGER`. | `PDF p. 2`, `unidad.md#mapeo` |
| `JPA-U09-IF-04` | Se modela una relación `N:M` con atributos propios (p. ej. `Alumno–Asignatura–notaFinal`) | Reificarla en una **clase asociativa** (`Matricula`) con dos `@ManyToOne`, `@OneToMany(mappedBy=...)` y restricción única compuesta (o `@IdClass`). | `PDF p. 2`, `unidad.md#mapeo` |

## 6. Contratos técnicos exactos

No define nuevos contratos distintos a los ya establecidos en [03-modelo-de-dominio-a-java.md](03-modelo-de-dominio-a-java.md), [05-mapeo-de-clases.md](05-mapeo-de-clases.md), [06-consultas-con-jpql.md](06-consultas-con-jpql.md) y [07-arquitectura.md](07-arquitectura.md).

## 7. Excepciones, transacciones y ciclo de vida

- **Delimitación:** solo `JpaCommandExecutor` abre, confirma, revierte y cierra transacción/`EntityManager`.
- **Errores:** `IllegalArgumentException` (programación/precondición) frente a `BusinessException` (negocio); `LazyInitializationException` al acceder a asociaciones `LAZY` fuera del contexto de persistencia.
- **Dirty checking:** tras `find(...)` y modificar la entidad en estado `Persistent`, basta confirmar la transacción (`commit()`).

## 8. Límites, erratas y ambigüedades de la fuente

- El PDF original solo contiene preguntas (sin solucionario); las respuestas y el código de `Alumno–Asignatura–Matricula` son síntesis fiel apoyada en las unidades `01`–`07`.
- Erratas del PDF: `"se debe deben"` (p. 1), `"se matrícula"` (p. 2), `"¿A que puede ser debido"` (p. 2), mezcla `Cliente`/`Client` en el snippet de p. 4 y comillas tipográficas `‘12/12/2014’` en p. 3.
- El PDF deja como matiz la colaboración entre comandos (si se llama directamente a `execute()` comparte EM/trx pero acopla casos de uso; si se llama vía `CommandExecutor` rompe la unidad transaccional).

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JPA-U09-MUST-01`: Ausencia total de imports de `application`/`infrastructure` en `domain`.
- [ ] `PASS / FAIL` — `JPA-U09-MUST-02`: Servicios devuelven DTOs y presentación nunca navega colecciones de entidades.
- [ ] `PASS / FAIL` — `JPA-U09-MUST-03`: Comandos breves sin llamadas a servicios ni a `CommandExecutor`.
- [ ] `PASS / FAIL` — `JPA-U09-MUST-04`: Auditoría/aspectos transversales centralizados en `CommandExecutor`.
- [ ] `PASS / FAIL` — `JPA-U09-MUST-05`: Cambio de SGBD posible solo desde `persistence.xml` y driver JDBC.
- [ ] `PASS / FAIL` — `JPA-U09-MUST-06`: Separación correcta entre `IllegalArgumentException` y `BusinessException`.
- [ ] `PASS / FAIL` — `JPA-U09-MUST-07`: `equals`/`hashCode`, `mappedBy` y `toString()` cumplen las reglas de entidad vs `ValueType`.
- [ ] `PASS / FAIL` — `JPA-U09-CONV-01`: Puertos clasificados correctamente (entrada vs salida).
- [ ] `PASS / FAIL` — `JPA-U09-CONV-02`: Sin llamadas redundantes a `merge()`/`update()` tras `find()` y modificación en estado `Persistent`.
- [ ] `PASS / FAIL` — `JPA-U09-CONV-03`: Mapeo externalizado en `orm.xml` cuando se exige pureza hexagonal.
- [ ] `PASS / FAIL` — `JPA-U09-NO-01`: Sin `import uo.ri.cws.application.repository.*` en el dominio.
- [ ] `PASS / FAIL` — `JPA-U09-NO-02`: Sin `LazyInitializationException` por devolver entidades con colecciones `LAZY` a presentación.
- [ ] `PASS / FAIL` — `JPA-U09-NO-03`: Sin llamadas de un `Command` a `*Service` o `CommandExecutor`.
- [ ] `PASS / FAIL` — `JPA-U09-NO-04`: Sin `select *`, nombres de tabla, falta de alias ni navegación `.` por colecciones en JPQL.
- [ ] `PASS / FAIL` — `JPA-U09-NO-05`: Sin omisión de `mappedBy` ni colecciones/entidades en `toString()`.
- [ ] `PASS / FAIL` — `JPA-U09-IF-01`: Dentro de un comando con `Vehicle` gestionado, navega `vehicle.getWorkOrders()` (o `N/A`).
- [ ] `PASS / FAIL` — `JPA-U09-IF-02`: Desde presentación con `VehicleDto`, llama a un servicio (o `N/A`).
- [ ] `PASS / FAIL` — `JPA-U09-IF-03`: Usa `JOIN FETCH` selectivo en lugar de `EAGER` global cuando solo se requiere en una consulta (o `N/A`).
- [ ] `PASS / FAIL` — `JPA-U09-IF-04`: Relaciones `N:M` con atributos reificadas en clase asociativa (o `N/A`).
