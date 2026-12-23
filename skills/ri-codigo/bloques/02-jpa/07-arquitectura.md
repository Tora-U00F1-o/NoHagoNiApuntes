---
bloque: 02-jpa
unidad: 07-arquitectura
id_unidad: jpa-arquitectura
fuente_pdf: ES. Desarrollo de aplicaciones.pdf
paginas_revisadas: 1-36
estado: Activa
cargar_cuando: diseñar o revisar arquitectura hexagonal JPA, estructura de paquetes uo.ri.cws.*, interfaces de servicio, DTOs/records, repositorios, Command/CommandExecutor, registro Jpa, factorías Abstract Factory o gestión y propagación de errores
---

# Reglas de código — Arquitectura

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Garantizar que la aplicación CWS/JPA siga la **arquitectura hexagonal** (*Ports & Adapters*), con inversión de dependencias hacia el dominio, transacciones centralizadas en `CommandExecutor`, acceso al `EntityManager` mediante el registro `Jpa` y tratamiento estricto de las tres categorías de errores.
- **Reglas críticas (máxima prioridad):**
  - `JPA-U07-MUST-01` y `JPA-U07-NO-01`: `uo.ri.cws.domain` no debe tener dependencias hacia `application`, `infrastructure` ni frameworks; todas las dependencias apuntan hacia el dominio.
  - `JPA-U07-MUST-04` y `JPA-U07-NO-02`: los repositorios ofrecen interfaz de colección (`add`, `remove`, `findById` + consultas); **prohibido definir `update()`**.
  - `JPA-U07-MUST-05`, `JPA-U07-MUST-06` y `JPA-U07-NO-03`: centralizar transacciones en **`JpaCommandExecutor`** usando `Jpa.createEntityManager()`; los repositorios solo usan **`Jpa.getManager()`**.
  - `JPA-U07-MUST-03` y `JPA-U07-NO-04`: las interfaces de servicio intercambian **DTOs** (o `record` desde Java 16) sin lógica, nunca entidades del dominio.
  - `JPA-U07-MUST-08` y `JPA-U07-NO-05`: diferenciar `Logic errors` (`BusinessException`, continúa), `System errors` (`PersistenceException`, detiene) y `Programming errors` (`RuntimeException`, no recuperar y propagar).
- **Dependencias con otras fichas:** Refina la visión general introducida en [01-introduccion.md](01-introduccion.md) y concreta el ciclo de vida del `EntityManager` de [04-gestion-de-objetos-persistentes.md](04-gestion-de-objetos-persistentes.md).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JPA-U07-MUST-01` | Mantener `uo.ri.cws.domain` **sin dependencias** hacia `application`, `infrastructure` ni APIs externas; `application` solo depende de `domain`, e `infrastructure` depende de `application` y `domain`. | Paquetes `uo.ri.cws.*` | Revisar `import` en `domain` y `application`. | `PDF p. 11, 14, 16-19`, `unidad.md#organizacion-paquetes` |
| `JPA-U07-MUST-02` | Ubicar la mayor parte de la lógica de negocio en el **modelo de dominio** y la coordinación restante en clases **`Command<T>`** breves (una por operación de servicio). | Dominio y `service.*.commands` | Confirmar que las clases `*Command` delegan reglas e invariantes en entidades del dominio. | `PDF p. 7, 16, 18, 22, 32`, `unidad.md#arquitectura-hexagonal` |
| `JPA-U07-MUST-03` | Definir **una interfaz de servicio por caso de uso** que intercambie datos con **DTOs**, use **`Optional<>`** para búsquedas de 0..1 resultados y declare **`throws BusinessException`**. | `uo.ri.cws.application.service.*` | Comprobar firmas de `*Service` y ausencia de entidades del dominio en parámetros/retornos. | `PDF p. 16, 18, 20`, `unidad.md#servicios-y-dtos` |
| `JPA-U07-MUST-04` | Definir cada repositorio como extensión de `Repository<T>` con interfaz de colección (`add`, `remove`, `findById` + consultas específicas), implementando las operaciones JPA en `infrastructure.persistence.jpa.repository`. | `application.repository` y `infrastructure.persistence.jpa.repository` | Comprobar firmas de `Repository<T>` y clases `*JpaRepository extends BaseJpaRepository<T>`. | `PDF p. 23-24`, `unidad.md#repositorios` |
| `JPA-U07-MUST-05` | Centralizar apertura, `begin()`, `commit()`, `rollback()` y `close()` del `EntityManager` en **`JpaCommandExecutor`** (implementando `CommandExecutor`), invocando allí **`Jpa.createEntityManager()`**. | `executor` y fachadas `*ServiceImpl` | Confirmar que las fachadas solo delegan en `executor.execute(new ...Command(...))`. | `PDF p. 25-31`, `unidad.md#centralizacion-transacciones` |
| `JPA-U07-MUST-06` | Obtener el contexto de persistencia dentro de los repositorios exclusivamente mediante **`Jpa.getManager()`**. | `*JpaRepository`, `BaseJpaRepository` | Buscar llamadas a `Jpa.createEntityManager()` fuera de `JpaCommandExecutor` (deben ser 0). | `PDF p. 30-31`, `unidad.md#centralizacion-transacciones` |
| `JPA-U07-MUST-07` | Obtener dependencias (fachadas, repositorios, consultas, ejecutor) a través de las factorías **Abstract Factory** accesibles desde el registro **`Factories`** (`ServiceFactory`, `RepositoryFactory`, `CommandExecutorFactory`). | Comandos, fachadas, presentación | Verificar ausencia de `new *JpaRepository()` o `new JpaCommandExecutor()` en comandos/fachadas. | `PDF p. 8-9, 22, 29, 32-34`, `unidad.md#factorias` |
| `JPA-U07-MUST-08` | Separar el tratamiento de errores en las tres categorías: **Logic** (`BusinessException`: rollback, log, aviso y continuar), **System** (`PersistenceException`: rollback, log, aviso y detener) y **Programming** (`IllegalArgumentException`/`IllegalStateException`/`NullPointerException`: limpiar recursos y propagar). | `JpaCommandExecutor` y presentación | Revisar `catch` en `JpaCommandExecutor` y en el bucle principal de presentación. | `PDF p. 28, 35-36`, `unidad.md#gestion-errores` |
| `JPA-U07-MUST-09` | Validar argumentos de entrada en el constructor de cada comando con **`ArgumentChecks`** y reglas de negocio en `execute()` con **`BusinessChecks`**, convirtiendo la salida con **`DtoAssembler`**. | `*Command` | Inspeccionar constructor y método `execute()` de cada comando. | `PDF p. 22, 32`, `unidad.md#centralizacion-transacciones` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JPA-U07-CONV-01` | Organizar el código en `uo.ri.cws.domain` (`base`, `types`, `Associations`, entidades), `uo.ri.cws.application` (`query`, `repository`, `service`, `util`) y `uo.ri.cws.infrastructure.persistence.jpa` (`executor`, `query`, `repository`), más `META-INF` para mapeos y `orm.xml`. | `uo.ri.cws.infrastructure.persistence.jpa.repository.WorkOrderJpaRepository` | Estructura de proyecto | `PDF p. 10, 15-19`, `unidad.md#organizacion-paquetes` |
| `JPA-U07-CONV-02` | Nombrar un repositorio por entidad/agregado en `RepositoryFactory` (`for<Entidad>()`) y una interfaz de servicio por caso de uso en `ServiceFactory` (`for<CasoDeUso>Service()`). | `forWorkOrder()`, `forMechanicCrudService()` | Factorías | `PDF p. 34`, `unidad.md#factorias` |
| `JPA-U07-CONV-03` | Externalizar las consultas JPQL en `META-INF/orm.xml` e invocarlas desde `*JpaRepository` con `Jpa.getManager().createNamedQuery(...)`. | `createNamedQuery("WorkOrder.findByIds", WorkOrder.class)` | Repositorios JPA | `PDF p. 10, 17, 24`, `unidad.md#repositorios` |
| `JPA-U07-CONV-04` | Implementar las fachadas `*ServiceImpl` delegando cada método en una única llamada `executor.execute(new <Operacion>Command(...))`. | `return executor.execute(new AddMechanicCommand(mecanico));` | Fachadas de servicio | `PDF p. 29`, `unidad.md#centralizacion-transacciones` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JPA-U07-NO-01` | Importar paquetes de `application`, `infrastructure` o JPA en `uo.ri.cws.domain`. | El dominio debe ser el núcleo sin dependencias externas y el componente más estable. | Invertir dependencias: declarar interfaces en `application` e implementarlas en `infrastructure`. | `PDF p. 11, 14, 16-17`, `unidad.md#organizacion-paquetes` |
| `JPA-U07-NO-02` | Añadir un método `update(T)` a `Repository<T>` o a un `*Repository`. | En JPA el mapeador rastrea automáticamente las modificaciones sobre entidades gestionadas. | Omitir `update()`; modificar la entidad persistente dentro de la transacción. | `PDF p. 23`, `unidad.md#repositorios` |
| `JPA-U07-NO-03` | Llamar a `Jpa.createEntityManager()` o gestionar `EntityTransaction` desde comandos o repositorios. | Rompe la centralización transaccional y duplica código en los *Transaction Scripts*. | Usar `JpaCommandExecutor` para crear/cerrar el `EntityManager` y `Jpa.getManager()` en repositorios. | `PDF p. 25-31`, `unidad.md#centralizacion-transacciones` |
| `JPA-U07-NO-04` | Poner lógica de negocio en un DTO o devolver entidades del dominio desde una interfaz de servicio. | Un DTO es un mero contenedor de datos; las entidades no deben cruzar la frontera de servicio. | Usar clases DTO simples o `record` (Java 16+) convertidos mediante `DtoAssembler`. | `PDF p. 20-21`, `unidad.md#servicios-y-dtos` |
| `JPA-U07-NO-05` | Capturar y silenciar una `RuntimeException` en presentación o intentar recuperarse de errores de programación/sistema. | Los errores de programación requieren corregir código y los de sistema detienen la ejecución. | Imprimir detalles y relanzar `RuntimeException` para detener la aplicación tras limpiar recursos. | `PDF p. 35-36`, `unidad.md#gestion-errores` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### 1. `JPA-U07-NO-02` — Repositorio con `update()` vs interfaz de colección

**PROHIBIDO (MAL):**

```java
public interface Repository<T> {
    void add(T t);
    void update(T t); // Prohibido en arquitectura JPA del temario
    void remove(T t);
    Optional<T> findById(String id);
}
```

**OBLIGATORIO (BIEN):**

```java
public interface Repository<T> {
    void add(T t);
    void remove(T t);
    Optional<T> findById(String id);
}
```

#### 2. `JPA-U07-NO-03` — `createEntityManager()` en repositorio vs `getManager()`

**PROHIBIDO (MAL):**

```java
public class WorkOrderJpaRepository implements WorkOrderRepository {
    @Override
    public List<WorkOrder> findByIds(List<String> ids) {
        EntityManager em = Jpa.createEntityManager(); // Solo debe llamarlo el ejecutor
        return em.createNamedQuery("WorkOrder.findByIds", WorkOrder.class)
                 .setParameter(1, ids).getResultList();
    }
}
```

**OBLIGATORIO (BIEN):**

```java
public class WorkOrderJpaRepository
        extends BaseJpaRepository<WorkOrder>
        implements WorkOrderRepository {
    @Override
    public List<WorkOrder> findByIds(List<String> workOrderIds) {
        return Jpa.getManager()
            .createNamedQuery("WorkOrder.findByIds", WorkOrder.class)
            .setParameter(1, workOrderIds)
            .getResultList();
    }
}
```

#### 3. `JPA-U07-NO-05` — Silenciar `RuntimeException` vs propagarla en presentación

**PROHIBIDO (MAL):**

```java
try {
    processOption(opt);
} catch (RuntimeException rte) {
    Printer.printRuntimeException(rte);
    // Error: continúa ejecutando tras un fallo de sistema/programación
}
```

**OBLIGATORIO (BIEN):**

```java
try {
    processOption(opt);
} catch (RuntimeException rte) {
    Printer.printRuntimeException(rte);
    throw rte; // Quits the app
} catch (Exception be) {
    Printer.printBusinessException(be);
}
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JPA-U07-IF-01` | Se captura `BusinessException \| RuntimeException` en `JpaCommandExecutor` | Comprobar **`if (trx.isActive())`** antes de invocar `trx.rollback()`, y **relanzar** la excepción (`throw ex;`). | `PDF p. 28`, `unidad.md#centralizacion-transacciones` |
| `JPA-U07-IF-02` | Se entra en el bloque `finally` de `JpaCommandExecutor` | Comprobar **`if (mapper.isOpen())`** antes de invocar `mapper.close()`. | `PDF p. 28`, `unidad.md#centralizacion-transacciones` |
| `JPA-U07-IF-03` | El proyecto usa **Java 16 o superior** | Se permite sustituir las clases DTO mutables por **`record`** inmutables. | `PDF p. 21`, `unidad.md#servicios-y-dtos` |
| `JPA-U07-IF-04` | Se requieren aspectos transversales (control de acceso, auditoría, *logging*) | Centralizarlos en el **`CommandExecutor`** para evitar duplicación en los comandos. | `PDF p. 25`, `unidad.md#centralizacion-transacciones` |

## 6. Contratos técnicos exactos

- **Arquitectura y capas:**
  - `domain`: entidades, *value objects*, agregados, `Associations`, `base`, `types`.
  - `application`: puertos de entrada (`*Service`), DTOs, fachadas (`*ServiceImpl`), comandos (`*Command`), puertos de salida (`*Repository`, `*Queries`, `CommandExecutor`), factorías (`ServiceFactory`, `RepositoryFactory`, `CommandExecutorFactory`).
  - `infrastructure.persistence.jpa`: adaptadores JPA (`*JpaRepository`, `BaseJpaRepository`, `JpaCommandExecutor`, `JpaRepositoryFactory`).
- **Dependencias permitidas entre paquetes:** `presentation -> application -> domain` e `infrastructure.persistence.jpa -> application, domain`.
- **Dependencias prohibidas entre paquetes:** `domain -X-> application`, `domain -X-> infrastructure`, `application -X-> infrastructure`.
- **Firmas obligatorias clave:**
  - `Command<T>`: `T execute() throws BusinessException;`
  - `CommandExecutor`: `<T> T execute(Command<T> cmd) throws BusinessException;`
  - `Repository<T>`: `void add(T t); void remove(T t); Optional<T> findById(String id);`
  - `Jpa`: `public static EntityManager getManager()` y `public static EntityManager createEntityManager()`
- **Configuración XML:** mapeos y consultas externalizadas en `META-INF` (`orm.xml`).

## 7. Excepciones, transacciones y ciclo de vida

- **Delimitación de transacciones:** exclusivamente en `JpaCommandExecutor.execute(Command<T>)` (`trx.begin()` antes de `cmd.execute()`, `trx.commit()` tras completarse, `trx.rollback()` en el `catch` si `trx.isActive()`).
- **Manejo y propagación de excepciones:** `BusinessException` (error lógico, se avisa y la app continúa); `PersistenceException` (error de sistema, se avisa y detiene); `IllegalArgumentException`, `IllegalStateException`, `NullPointerException` (error de programación, limpiar recursos y propagar sin recuperar).
- **Gestión y cierre de recursos:** el `EntityManager` se crea al iniciar el comando y se cierra siempre en `finally` (si `mapper.isOpen()`).

## 8. Límites, erratas y ambigüedades de la fuente

- Las diapositivas mezclan `nif` (p. 20, 32) y `dni` (p. 21, 23 `findByDni`).
- En p. 27 el snippet dice `AddMechanic` mientras que el UML y p. 29/32 usan `AddMechanicCommand`.
- En p. 18 `ServiceFactory.java` aparece en `uo.ri.cws.application.service`, mientras que en p. 33 figura en `uo.ri.cws.application`; en p. 33 aparece `ComandExecutorFactory` (una `m`) y `BusinessCheck.java` (singular frente a `BusinessChecks` en p. 22/32); en p. 34 figura `forClienteCrudService()` y `forClosingBreakdown()`.
- En p. 35 figuran `"ths errors"` y `"Technical staf"`, y en p. 36 `"NullPointException"`.
- El PDF no muestra el cuerpo interno de `Jpa.java` (p. ej. el `ThreadLocal` exacto), aunque sí documenta el contrato de sus dos métodos estáticos y que guarda el `EntityManager` por hilo (p. 8, 30–31).

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JPA-U07-MUST-01`: `uo.ri.cws.domain` no contiene imports de `application`, `infrastructure` ni APIs externas.
- [ ] `PASS / FAIL` — `JPA-U07-MUST-02`: La lógica principal reside en entidades de dominio y cada operación de servicio tiene su `Command<T>` breve.
- [ ] `PASS / FAIL` — `JPA-U07-MUST-03`: Cada servicio corresponde a un caso de uso, usa DTOs y `Optional<>`, y declara `throws BusinessException`.
- [ ] `PASS / FAIL` — `JPA-U07-MUST-04`: Cada repositorio extiende `Repository<T>` (`add`, `remove`, `findById` + consultas) y se implementa en `infrastructure.persistence.jpa.repository`.
- [ ] `PASS / FAIL` — `JPA-U07-MUST-05`: Solo `JpaCommandExecutor` gestiona transacciones y llama a `Jpa.createEntityManager()`.
- [ ] `PASS / FAIL` — `JPA-U07-MUST-06`: Todos los repositorios acceden al `EntityManager` exclusivamente con `Jpa.getManager()`.
- [ ] `PASS / FAIL` — `JPA-U07-MUST-07`: Comandos y fachadas obtienen sus dependencias mediante `Factories` (*Abstract Factory*).
- [ ] `PASS / FAIL` — `JPA-U07-MUST-08`: Los errores `Logic`, `System` y `Programming` se tratan y propagan conforme a sus tres categorías.
- [ ] `PASS / FAIL` — `JPA-U07-MUST-09`: Los comandos usan `ArgumentChecks` en constructor, `BusinessChecks` en `execute()` y `DtoAssembler` al devolver datos.
- [ ] `PASS / FAIL` — `JPA-U07-CONV-01`: Estructura de paquetes `uo.ri.cws.{domain,application,infrastructure.persistence.jpa}` y `META-INF` respetada.
- [ ] `PASS / FAIL` — `JPA-U07-CONV-02`: `RepositoryFactory` define un repositorio por entidad/agregado y `ServiceFactory` un servicio por caso de uso.
- [ ] `PASS / FAIL` — `JPA-U07-CONV-03`: Consultas JPQL externalizadas en `orm.xml` e invocadas con `createNamedQuery(...)`.
- [ ] `PASS / FAIL` — `JPA-U07-CONV-04`: Fachadas `*ServiceImpl` delegan cada operación en `executor.execute(new ...Command(...))`.
- [ ] `PASS / FAIL` — `JPA-U07-NO-01`: Ausencia total de dependencias desde `domain` hacia capas externas.
- [ ] `PASS / FAIL` — `JPA-U07-NO-02`: Ausencia total de método `update()` en interfaces e implementaciones de repositorio.
- [ ] `PASS / FAIL` — `JPA-U07-NO-03`: Ausencia total de `Jpa.createEntityManager()` o `EntityTransaction` en comandos y repositorios.
- [ ] `PASS / FAIL` — `JPA-U07-NO-04`: Ausencia de lógica de negocio en DTOs y de entidades del dominio en firmas de servicio.
- [ ] `PASS / FAIL` — `JPA-U07-NO-05`: Presentación no silencia `RuntimeException` (imprime y relanza para detener).
- [ ] `PASS / FAIL` — `JPA-U07-IF-01`: `rollback()` protegido por `if (trx.isActive())` y excepción relanzada.
- [ ] `PASS / FAIL` — `JPA-U07-IF-02`: `close()` protegido por `if (mapper.isOpen())` en `finally`.
- [ ] `PASS / FAIL` — `JPA-U07-IF-03`: `record` utilizado solo si el proyecto es Java 16+ (o `N/A`).
- [ ] `PASS / FAIL` — `JPA-U07-IF-04`: Aspectos transversales (auditoría, acceso, *logging*) centralizados en `CommandExecutor` (o `N/A`).
