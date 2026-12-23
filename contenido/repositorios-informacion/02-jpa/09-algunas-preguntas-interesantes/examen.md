---
asignatura: Repositorios de Información
titulo: Algunas preguntas interesantes — claves de examen
resumen: Guía práctica para responder preguntas abiertas y diagnósticos de código de JPA (modelo Java, mapeador, mapeo, JPQL y arquitectura hexagonal), con tablas de clasificación y errores típicos.
fuente: ES. preguntas interesantes.pdf
---

# Algunas preguntas interesantes — claves de examen

Esta guía complementa al [resumen](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes&vista=resumen) y a los [apuntes completos](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes) de **Algunas preguntas interesantes**. Organiza cómo responder de forma precisa y completa a las preguntas de desarrollo y diagnóstico de código del documento oficial.

## 1. Modelo de dominio en Java {#claves-modelo-java}

Ampliación: [1. Implementar modelo en Java](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes#implementar-modelo-java).

- **Qué distinguir siempre:** Entidad (identidad inmutable, propiedades mutables, `equals`/`hashCode` **solo por identidad**, constructor con identidad natural mínima, `toString` **sin referencias/colecciones**) frente a `ValueType` (sin identidad, **inmutable**, sin *setters*, `equals`/`hashCode` por **todos** los atributos, constructor con todos los atributos).
- **Agregado:** raíz + miembros internos; cambios solo a través de la raíz; referencias salientes permitidas hacia otras raíces cuando el dominio lo exige, pero sin exponer modificaciones directas de los miembros internos desde fuera.
- **Clase asociativa:** dos asociaciones `1`–`0..*`, identidad por ambos extremos (o UUID + `@UniqueConstraint` en mapeo), `Associations.<Clase>.link(...)` como **última línea del constructor**.

## 2. Mapeador, ciclo de vida y `LazyInitializationException` {#claves-mapeador}

Ampliación: [2. Funcionamiento del mapeador](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes#funcionamiento-mapeador).

- **Checklist de las 6 diferencias O/R:** herencia (`SINGLE_TABLE`, `JOINED`, `TABLE_PER_CLASS`), granularidad (`@Embeddable`/`@AttributeOverride`), identidad (clave artificial + única natural + `a == b` en mismo EM), `N:M` (tabla intermedia / clase asociativa), navegación (`EAGER` vs `LAZY`), concurrencia (1 caché por hilo + transacciones en BD + `@Version`).
- **Pregunta trampa (`find()` + modificar):** **no** hay que llamar a `merge()`, `persist()` ni `update()`; solo **`commit()`**.
- **Navegación tras cerrar EM:** **solo** lo ya cargado en memoria; acceder a un proxy/colección `LAZY` no inicializada lanza **`LazyInitializationException`**.

## 3. Mapeo, `mappedBy`, Alumno–Asignatura–Nota y SGBD {#claves-mapeo}

Ampliación: [3. Mapeo](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes#mapeo).

- **Anotaciones vs `orm.xml`:** XML prevalece sobre anotaciones y mantiene limpio el dominio en hexagonal.
- **Bidireccional sin `mappedBy`:** JPA crea dos asociaciones independientes (FK duplicada / tabla intermedia).
- **Carga por defecto:** `MANY` = `LAZY`; `ONE` = `EAGER`. Formas de cargar un `MANY` agresivamente: `JOIN FETCH` (preferida por consulta), `fetch = FetchType.EAGER` (global) o inicializar dentro de la transacción.
- **Ejercicio Alumno–Asignatura–Nota:** reificar en **`Matricula`** con dos `@ManyToOne` (`alumno`, `asignatura`), `Double notaFinal`, `@OneToMany(mappedBy = ...)` en ambos extremos y `@UniqueConstraint` sobre `(ALUMNO_ID, ASIGNATURA_ID)` (o `@IdClass`).
- **JPA vs Hibernate vs EclipseLink:** especificación vs proveedores. Cambiar MySQL → Oracle solo modifica `persistence.xml` (URL, driver, dialecto) y la dependencia JDBC.

## 4. Diagnóstico rápido de las 6 consultas JPQL de p. 2–3 {#claves-jpql}

Ampliación: [4. Consultas JPQL](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes#consultas-jpql).

| Consulta del PDF | Veredicto | Motivo exacto |
| --- | --- | --- |
| `select * from TMechanics m` | **Incorrecta** | Usa `*` y tabla SQL (`TMechanics`) |
| `select m from Mechanic m` | **Correcta** | Entidad + alias obligatorio |
| `select m from mechanics m` | **Incorrecta** | Nombre de entidad incorrecto (`Mechanic`) |
| `select * from TMechanics` | **Incorrecta** | Usa `*`, tabla SQL y falta alias |
| `select w.vehicle.client from WorkOrder w where w.invoice.date = ‘12/12/2014’` | **Navegación OK; literal mal** | Rutas `N:1` válidas; corregir comillas tipográficas y formato ISO `'2014-12-12'` (o parámetro `?1`) |
| `select i.workOrders.vehicle.client from Invoice i where i.date = ‘12/12/2014’` | **Incorrecta** | Atraviesa colección `i.workOrders` con `.` (y comillas/fecha); usar `join i.workOrders w` |

## 5. Arquitectura hexagonal, puertos y diagnóstico de p. 4 {#claves-arquitectura}

Ampliación: [5. Arquitectura](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes#arquitectura).

- **Clasificación de puertos (pregunta literal de p. 3):**

| Puerto | Dirección | Justificación |
| --- | --- | --- |
| `MechanicCrudService` | **Entrada (*inbound*)** | Expone casos de uso hacia presentación |
| `InvoicingService` | **Entrada (*inbound*)** | Expone casos de uso de facturación |
| `InvoiceRepository` | **Salida (*outbound*)** | Contrato de persistencia implementado por JPA |
| `MechanicQueries` | **Salida (*outbound*)** | Contrato de consultas implementado por JPA |
| `EmailSender` | **Salida (*outbound*)** | Servicio externo de correo |
| `ReportGenerator` | **Salida (*outbound*)** | Generación externa de informes |

- **Diagnóstico del código `AdminServicesImpl` (p. 4):**
  1. Falla con **`LazyInitializationException`** al iterar `c.getVehicles()` porque `vehicles` es `LAZY` y el `finally` ya cerró el `EntityManager` y la transacción.
  2. Además viola arquitectura hexagonal devolviendo la entidad `Client` en vez de un DTO.
- **Decisiones rápidas en comandos y UI:**
  - `Vehicle` en un `Command` → `vehicle.getWorkOrders()` (más sencillo al estar `Persistent`) o consulta al repositorio si hace falta filtrar.
  - `VehicleDto` en una `Action` → invocar método del **servicio** (`Factories.service`).
  - Comando → otro comando: evita pasarlo por `CommandExecutor` (rompe la transacción); mejor extraer lógica común al dominio.
  - Comando → capa de servicio: **evitar** (reentra por fachada/`CommandExecutor`, rompe atomicidad y mezcla capas).
  - Auditoría con `ThreadLocal` → **`CommandExecutor` / `JpaCommandExecutor`**.
  - `IllegalArgumentException` (precondición/programación) vs `BusinessException` (regla de negocio).

::: examen Señal de alerta en un examen práctico
Si ves (a) `import uo.ri.cws.application.*` dentro de `domain`, (b) una entidad cruzando hacia presentación, (c) un comando muy largo o (d) un comando llamando a un servicio, identifica inmediatamente la violación arquitectónica.
:::

## 6. Erratas del PDF original {#erratas}

- `"se debe deben"` (p. 1), `"se matrícula"` (p. 2), `"¿A que puede ser debido"` (p. 2).
- `Cliente c` / `Cliente.class` frente a `Client findClientById` (p. 4).
- Comillas tipográficas `‘12/12/2014’` en las consultas de p. 3.

## Enlaces de estudio y práctica {#enlaces-estudio}

- **Apuntes completos:** [Algunas preguntas interesantes](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes)
- **Resumen:** [Algunas preguntas interesantes — resumen](?u=repositorios-informacion%2Fjpa-algunas-preguntas-interesantes&vista=resumen)
- **Cuestionarios de práctica:** [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-algunas-preguntas-interesantes--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-algunas-preguntas-interesantes--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-algunas-preguntas-interesantes--dificil)
- **PDF original:** [ES. preguntas interesantes.pdf](ES.%20preguntas%20interesantes.pdf)
