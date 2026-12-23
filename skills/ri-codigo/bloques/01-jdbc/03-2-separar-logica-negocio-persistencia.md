---
bloque: 01-jdbc
unidad: 03-2-DesignPrinciples2
id_unidad: separar-logica-negocio-persistencia
fuente_pdf: 32.DesignPrinciplesES.pdf
paginas_revisadas: 1-46
estado: Activa
cargar_cuando: separar capas service y persistence, implementar DAO/Table Data Gateway/Row Data Gateway, Gateway<T>, DTOs *Record, PersistenceFactory, Abstract Factory, Transaction Scripts, Command o CommandExecutor
---

# Reglas de código — Separar la Lógica de Negocio de la Persistencia

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Separar de forma estricta la capa `service` (negocio) de la capa `persistence` (acceso a datos) mediante **DAO / Table Data Gateway**, **Simple Factory (`PersistenceFactory`)**, **Transaction Script** y **Command + `CommandExecutor`**.
- **Reglas críticas (máxima prioridad):**
  - `JDBC-U03_2-MUST-01` y `JDBC-U03_2-NO-01`: Cero SQL, `Connection`, `PreparedStatement`, `ResultSet`, `SQLException`, tablas ni columnas dentro de `service`.
  - `JDBC-U03_2-MUST-02` y `JDBC-U03_2-MUST-03`: Gateways heredando de `Gateway<T>` (`throws PersistenceException`), uno por tabla/vista, **sin lógica de negocio**.
  - `JDBC-U03_2-MUST-05` y `JDBC-U03_2-NO-03`: Instanciar gateways exclusivamente mediante `PersistenceFactory`, nunca con `new *GatewayImpl()`.
  - `JDBC-U03_2-MUST-06`, `JDBC-U03_2-MUST-07`, `JDBC-U03_2-MUST-08`: Cada operación de negocio es un `Command<T>` ejecutado a través de `CommandExecutor` desde la fachada `*CrudServiceImpl`.
  - `JDBC-U03_2-NO-04`: Prohibido duplicar `setAutoCommit(false)` / `commit()` / `rollback()` dentro de cada comando.
- **Dependencias con otras fichas:** Refina [03-patrones-estandares-acceso-datos.md](03-patrones-estandares-acceso-datos.md) y centraliza las reglas transaccionales de [02-transacciones.md](02-transacciones.md) y la conexión JDBC de [01-jdbc.md](01-jdbc.md).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JDBC-U03_2-MUST-01` | Separar estrictamente `service` (lógica de negocio) y `persistence` (acceso a datos): `service` no puede contener sentencias SQL, nombres de tablas/columnas ni clases JDBC (`Connection`, `PreparedStatement`, `ResultSet`, `DriverManager`, `SQLException`). | Capa `service` | Revisar `imports` y literales de texto en `service.*` (salvo `CommandExecutor`, que gestiona la conexión de hilo). | `PDF p. 2-3, 6-7, 20-23`, `unidad.md#problema-service`, `unidad.md#dao` |
| `JDBC-U03_2-MUST-02` | Definir interfaces de acceso a datos independientes de la tecnología extendiendo `Gateway<T>` (`add(T)`, `remove(String)`, `update(T)`, `findById(String): Optional<T>`, `findAll(): List<T>`, todas `throws PersistenceException`) y especializar por entidad/tabla (`MechanicGateway extends Gateway<MechanicRecord>`). | Interfaces en `persistence` | Comprobar que cada gateway hereda de `Gateway<T>` y declara `throws PersistenceException` sin exponer `SQLException`. | `PDF p. 7, 15, 24`, `unidad.md#dao`, `unidad.md#interfaces-gateway` |
| `JDBC-U03_2-MUST-03` | Implementar la persistencia siguiendo **Table Data Gateway (TDG)**: una clase por tabla o vista, con un único método para insertar, actualizar y eliminar y los métodos de consulta necesarios, **sin lógica de negocio**. | Implementaciones `*GatewayImpl` en `persistence` | Confirmar correspondencia con la tabla y ausencia de validaciones de negocio o `BusinessException`. | `PDF p. 3, 15, 20, 22`, `unidad.md#table-data-gateway`, `unidad.md#advertencias` |
| `JDBC-U03_2-MUST-04` | Representar los registros recuperados/enviados en persistencia mediante DTOs de persistencia (`*Record`, p. ej. `MechanicGateway.MechanicRecord`) como copia fiel de las columnas de la tabla, diferenciados de los DTOs de negocio (`*Dto` / `*BLDto`). | Capa `persistence` y frontera con `service` | Verificar que los gateways trabajan con `*Record` y que `service` transforma entre `*Record` y `*Dto`/`*BLDto`. | `PDF p. 20, 22, 24`, `unidad.md#interfaces-gateway`, `unidad.md#advertencias` |
| `JDBC-U03_2-MUST-05` | Crear los gateways mediante una **Simple Factory** de persistencia (`PersistenceFactory`, señalada como **opción preferida** en el PDF) que devuelva las **interfaces** (`MechanicGateway`, etc.), nunca clases concretas `*GatewayImpl`. | Creación de gateways | Comprobar que los comandos llaman a `PersistenceFactory.for...()` / `get...Gateway()` y solo conocen la interfaz. | `PDF p. 25, 30`, `unidad.md#factorias-gateway`, `unidad.md#tdg-simple-factory` |
| `JDBC-U03_2-MUST-06` | Encapsular cada operación de negocio (Transaction Script) en su propia clase implementando la interfaz común `Command<T>` con método `T execute() throws BusinessException`. | Comandos en `service` | Comprobar que cada caso de uso de negocio implementa `Command<T>`. | `PDF p. 33, 36, 38-41`, `unidad.md#transaction-script`, `unidad.md#command` |
| `JDBC-U03_2-MUST-07` | Centralizar la apertura de conexión de hilo y demarcación transaccional en `CommandExecutor.execute(Command<T> cmd) throws BusinessException`: obtener `Jdbc.createThreadConnection()`, `setAutoCommit(false)`, ejecutar `cmd.execute()`, hacer `commit()`, y `rollback()` en el `catch (BusinessException e)`. | `CommandExecutor` | Comprobar que la secuencia transaccional reside únicamente en `CommandExecutor`. | `PDF p. 37-41`, `unidad.md#gestion-transacciones`, `unidad.md#command` |
| `JDBC-U03_2-MUST-08` | Desde la fachada de servicio (`<Entidad>CrudServiceImpl`), delegar cada operación al `CommandExecutor` pasándole una instancia del `Command` concreto. | Fachadas `*CrudServiceImpl` | Confirmar que la fachada mantiene un campo `CommandExecutor executor` y ejecuta `executor.execute(new ...Command(...))`. | `PDF p. 40, 43`, `unidad.md#command` |
| `JDBC-U03_2-MUST-09` | Mantener todas las reglas y validaciones de negocio (existencia previa, restricciones antes de eliminar, comprobación de contratos/intervenciones, etc.) exclusivamente en los `Command` de `service`. | Comandos en `service` | Verificar que el gateway solo consulta/persiste y es el comando quien evalúa reglas y lanza `BusinessException`. | `PDF p. 15, 20, 36`, `unidad.md#table-data-gateway`, `unidad.md#transaction-script` |
| `JDBC-U03_2-MUST-10` | Externalizar los parámetros de conexión y configuración de persistencia mediante utilidad de configuración (`ConnectionProperties` / `Conf`), evitando credenciales en clases de negocio o gateways. | Capa `persistence` / configuración | Confirmar lectura de propiedades desde `Conf`/`ConnectionProperties`. | `PDF p. 2, 30`, `unidad.md#problema-service`, `unidad.md#tdg-simple-factory` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JDBC-U03_2-CONV-01` | Nombres estándar de la arquitectura: interfaz genérica `Gateway<T>`, interfaz de tabla `<Entidad>Gateway`, implementación `<Entidad>GatewayImpl`, DTO de persistencia `<Entidad>Record` (clase estática anidada), factoría `PersistenceFactory`, interfaz `Command<T>`, ejecutor `CommandExecutor`, fachada `<Entidad>CrudServiceImpl`. | `MechanicGateway`, `MechanicGatewayImpl`, `MechanicGateway.MechanicRecord`, `PersistenceFactory` | Nombres de tipos | `PDF p. 24, 30, 38-41` |
| `JDBC-U03_2-CONV-02` | Estructura de `*Record` de persistencia con los campos de control y negocio de la tabla (`id: String`, `version: Long`, `createdAt: LocalDateTime`, `updatedAt: LocalDateTime`, `entityState: String` + columnas propias). | `public static class MechanicRecord { public String id; public Long version; public LocalDateTime createdAt; public LocalDateTime updatedAt; public String entityState; public String nif; public String name; public String surname; }` | Clases `*Record` | `PDF p. 24`, `unidad.md#interfaces-gateway` |
| `JDBC-U03_2-CONV-03` | Tipos de retorno estándar: `Optional<T>` para búsquedas por clave primaria o clave única; `List<T>` para consultas múltiples; `Command<Void>` devolviendo `null` para comandos sin valor de retorno. | `Optional<MechanicRecord> findByNif(String nif) throws PersistenceException;` / `public class DeleteMechanic implements Command<Void>` | Firmas de gateways y comandos | `PDF p. 24, 38, 40` |
| `JDBC-U03_2-CONV-04` | Contrato de excepciones por capa: `PersistenceException` en `Gateway`, `BusinessException` (comprobada) en `Command` y fachadas, y conversión de `SQLException | PersistenceException` a `RuntimeException` en `CommandExecutor`. | `catch (SQLException | PersistenceException e) { throw new RuntimeException(e); }` | Manejo de excepciones | `PDF p. 24, 41` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JDBC-U03_2-NO-01` | Escribir SQL, nombres de tablas/columnas o usar `Connection`, `PreparedStatement`, `ResultSet`, `SQLException` o `DriverManager` en comandos o fachadas de `service`. | Acopla la lógica de negocio a la tecnología y al esquema físico de BD. | Mover todo el acceso a datos a `*GatewayImpl` en `persistence`. | `PDF p. 2-3, 6-7, 20-23`, `unidad.md#problema-service`, `unidad.md#dao` |
| `JDBC-U03_2-NO-02` | Incluir reglas de negocio o lanzar `BusinessException` dentro de un `Gateway` (TDG o RDG). | Los gateways solo tienen responsabilidad de acceso a datos. | Evaluar las reglas en el `Command` correspondiente y lanzar allí `BusinessException`. | `PDF p. 11, 15, 20`, `unidad.md#row-data-gateway`, `unidad.md#table-data-gateway`, `unidad.md#advertencias` |
| `JDBC-U03_2-NO-03` | Instanciar directamente `*GatewayImpl` (p. ej. `new OracleMechanicGatewayImpl()` o `new HsqlMechanicGatewayImpl()`) desde `service`. | Acopla la capa de negocio a una implementación concreta de SGBD/persistencia. | Solicitar la interfaz a `PersistenceFactory` (o a `GatewayFactory` si se usa Abstract Factory). | `PDF p. 25, 27, 30`, `unidad.md#abstract-factory`, `unidad.md#tdg-simple-factory` |
| `JDBC-U03_2-NO-04` | Repetir `setAutoCommit(false)`, `commit()` y `rollback()` dentro de cada `Command` / Transaction Script. | Duplica código transversal y dificulta garantizar que toda invocación sea transaccional. | Ejecutar todos los comandos a través de `CommandExecutor.execute(...)`. | `PDF p. 34, 37-41`, `unidad.md#transaction-script`, `unidad.md#gestion-transacciones`, `unidad.md#command` |
| `JDBC-U03_2-NO-05` | Abrir y cerrar conexiones independientes dentro de cada método de un `*GatewayImpl` rompiendo la transacción activa. | Si cada gateway abre su propia `Connection`, las operaciones de un mismo `Command` dejan de ejecutarse dentro de la misma transacción. | Reutilizar la conexión de hilo creada por `CommandExecutor` (`Jdbc.getCurrentConnection()` / conexión inyectada en el flujo). | `PDF p. 2, 37, 41`, `unidad.md#gestion-transacciones`, `unidad.md#command` |
| `JDBC-U03_2-NO-06` | Exponer o reutilizar automáticamente `*Record` de persistencia como DTO de servicio/UI sin justificación ni separación de capas. | El `*Record` es una copia de la tabla de BD y puede filtrar estructura física hacia capas superiores. | Mantener `*Record` en `persistence` y mapear a `*Dto`/`*BLDto` en `service`. | `PDF p. 20, 22, 24`, `unidad.md#interfaces-gateway`, `unidad.md#advertencias` |
| `JDBC-U03_2-NO-07` | Devolver `null` en métodos `findById` / `findByNif` que declaran `Optional<T>`. | Rompe el contrato de `Optional<T>` del interfaz `Gateway<T>`. | Devolver `Optional.empty()` cuando no haya fila y `Optional.of(record)` cuando exista. | `PDF p. 24`, `unidad.md#interfaces-gateway` |
| `JDBC-U03_2-NO-08` | Invocar `findAll()` para comprobar existencia o filtrar en memoria cuando basta una consulta puntual. | Desperdicia transferencia/memoria y degrada el rendimiento al crecer la tabla. | Añadir un método de consulta específico en el gateway (p. ej. `findByNif` o consulta de existencia). | `PDF p. 20`, `unidad.md#ejercicio-dao-tdg` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### `JDBC-U03_2-NO-01` y `JDBC-U03_2-NO-04` — Negocio acoplado a SQL y transacción duplicada frente a `Command` + `CommandExecutor` + `Gateway`

**PROHIBIDO (MAL):**

```java
public class AddMechanic {
    public MechanicDto execute(MechanicDto dto) throws BusinessException {
        try (Connection c = DriverManager.getConnection(URL, USER, PASS)) {
            c.setAutoCommit(false);
            try (PreparedStatement pst = c.prepareStatement(
                    "INSERT INTO TMechanics (id, nif, name, surname) VALUES (?, ?, ?, ?)")) {
                pst.setString(1, dto.id);
                pst.setString(2, dto.nif);
                pst.executeUpdate();
                c.commit();
            } catch (SQLException e) {
                c.rollback();
                throw new RuntimeException(e);
            }
        } catch (SQLException e) {
            throw new RuntimeException(e);
        }
        return dto;
    }
}
```

**OBLIGATORIO (BIEN):**

```java
// En la fachada (service.<entidad>.crud)
public class MechanicCrudServiceImpl implements MechanicCrudService {
    private CommandExecutor executor = new CommandExecutor();

    @Override
    public MechanicDto addMechanic(MechanicDto dto) throws BusinessException {
        return executor.execute(new AddMechanic(dto));
    }
}

// En el comando (service.<entidad>.crud.commands)
public class AddMechanic implements Command<MechanicDto> {
    private final MechanicGateway mg = PersistenceFactory.getMechanicGateway();
    private final MechanicDto dto;

    public AddMechanic(MechanicDto dto) {
        this.dto = dto;
    }

    @Override
    public MechanicDto execute() throws BusinessException {
        if (mg.findByNif(dto.nif).isPresent()) {
            throw new BusinessException("Mechanic already exists");
        }
        MechanicRecord record = toRecord(dto);
        mg.add(record);
        return dto;
    }
}
```

#### `JDBC-U03_2-NO-03` — Instanciación directa de implementación de gateway

**PROHIBIDO (MAL):**

```java
OracleMechanicGateway m = new OracleMechanicGatewayImpl();
OracleInterventionGateway i = new OracleInterventionGatewayImpl();
```

**OBLIGATORIO (BIEN — Simple Factory, opción preferida):**

```java
MechanicGateway m = PersistenceFactory.getMechanicGateway();
InterventionGateway i = PersistenceFactory.getInterventionGateway();
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JDBC-U03_2-IF-01` | El sistema necesita intercambiar **familias completas** de gateways según SGBD/proveedor (p. ej. Oracle frente a HSQLDB) en tiempo de ejecución. | Emplear **Abstract Factory** (`GatewayFactory` con `OracleFactory` / `HsqlFactory` devolviendo interfaces `Gateway`). En caso estándar, mantener **Simple Factory** (`PersistenceFactory`). | `PDF p. 25-28`, `unidad.md#factorias-gateway`, `unidad.md#abstract-factory` |
| `JDBC-U03_2-IF-02` | Se elige **Row Data Gateway** para un dominio muy sencillo en vez de TDG. | Representar **una fila = un objeto** (cada atributo es una columna), sin lógica de negocio, separando las consultas y construcción de instancias en una clase **Finder** dedicada. | `PDF p. 11-14`, `unidad.md#row-data-gateway` |

## 6. Contratos técnicos exactos

- **Interfaz genérica `Gateway<T>` (`PDF p. 24`):**
  ```java
  public interface Gateway<T> {
      void add(T t) throws PersistenceException;
      void remove(String id) throws PersistenceException;
      void update(T t) throws PersistenceException;
      Optional<T> findById(String id) throws PersistenceException;
      List<T> findAll() throws PersistenceException;
  }
  ```
- **Especialización de referencia (`PDF p. 24`):**
  - `public interface MechanicGateway extends Gateway<MechanicRecord>` con `Optional<MechanicRecord> findByNif(String nif) throws PersistenceException;` y clase interna `public static class MechanicRecord`.
- **Interfaz `Command<T>` (`PDF p. 38-41`):**
  - `T execute() throws BusinessException;`
- **Ejecutor `CommandExecutor` (`PDF p. 41`):**
  ```java
  public class CommandExecutor {
      public <T> T execute(Command<T> cmd) throws BusinessException {
          try (Connection c = Jdbc.createThreadConnection()) {
              try {
                  c.setAutoCommit(false);
                  T res = cmd.execute();
                  c.commit();
                  return res;
              } catch (BusinessException e) {
                  c.rollback();
                  throw e;
              }
          } catch (SQLException | PersistenceException e) {
              throw new RuntimeException(e);
          }
      }
  }
  ```
- **Dependencias permitidas entre capas/paquetes:**
  - `ui.*` → `service.ServiceFactory`, `service.<entidad>.*Service`, DTOs de servicio, `BusinessException`.
  - `service.<entidad>.crud.*ServiceImpl` → `CommandExecutor`, `service.<entidad>.crud.commands.*`.
  - `service.<entidad>.crud.commands.*` → `PersistenceFactory`, interfaces `*Gateway`, `*Record` (para mapeo), DTOs de servicio, `BusinessException`.
  - `persistence.PersistenceFactory` → interfaces `*Gateway` e implementaciones `*GatewayImpl`.
  - `persistence.*GatewayImpl` → `java.sql.*`, `Conf` / `ConnectionProperties`, conexión de hilo JDBC.
- **Dependencias prohibidas:**
  - `service.<entidad>.crud.commands.*` ─X→ `persistence.*GatewayImpl`, `java.sql.*`, `ui.*`.
  - `persistence.*` ─X→ `service.*`, `ui.*`, `BusinessException`.

## 7. Excepciones, transacciones y ciclo de vida

- **Transacciones:** delimitadas exclusivamente por `CommandExecutor` sobre la conexión de hilo (`Jdbc.createThreadConnection()`).
- **Excepciones:**
  - `persistence` convierte/lanza `PersistenceException` (no propaga `SQLException` en las firmas de `Gateway<T>`).
  - `service` (comandos/fachadas) lanza `BusinessException` para errores de negocio (provocando `rollback()`).
  - `CommandExecutor` envuelve `SQLException | PersistenceException` en `RuntimeException`.

## 8. Límites, erratas y ambigüedades de la fuente

- **Javadoc contradictorio en `PDF p. 24`:** el comentario Javadoc de `findById` dice `@return dto from that record, probably null`, mientras que la firma Java real devuelve `Optional<T>` (y `findByNif` documenta correctamente `empty if none`). Prevalece el contrato `Optional<T>` / `Optional.empty()`.
- **`rollback()` en `CommandExecutor` (`PDF p. 41`):** el fragmento literal del PDF solo llama explícitamente a `c.rollback()` en `catch (BusinessException e)`, pero no en el `catch` externo de `SQLException | PersistenceException` (ni en un `catch (RuntimeException)`). Al implementar en el proyecto paralelo, conviene garantizar también `rollback()` ante cualquier excepción no de negocio en línea con `JDBC-U02-MUST-03`.
- **Erratas en el snippet de Row Data Gateway (`PDF p. 13`):** contiene typos docentes (`UUID.randomUUId()`, `ex.Message`, variable `result` sin declarar, `findById(int id)` frente a `private final String id`, `rs.getString()` sin argumento). No copiar literalmente.
- **Nombres mezclados en el diagrama `PDF p. 30`:** el diagrama de `PersistenceFactory` usa nombres de ejemplo en español (`MecanicosGateway`, `MecanicosGatewayImpl`, `AveriasGateway`) y `Map<String, Object>`, mientras que la interfaz canónica de `PDF p. 24` usa inglés (`MechanicGateway`, `MechanicRecord`, `Optional<T>`, `List<T>`).
- **Patrones no desarrollados:** `Domain Model` y `Table Module` se enumeran en `PDF p. 32` pero no se desarrollan en esta unidad; no se fijan reglas de código para ellos aquí.

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JDBC-U03_2-MUST-01`: ¿Ausencia de SQL, tablas/columnas y clases JDBC en comandos y fachadas de `service`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-MUST-02`: ¿Las interfaces de persistencia extienden `Gateway<T>` y declaran `throws PersistenceException`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-MUST-03`: ¿Cada `*GatewayImpl` sigue TDG (una tabla/vista, CRUD único + consultas, sin lógica de negocio)?
- [ ] `PASS / FAIL` — `JDBC-U03_2-MUST-04`: ¿Se usan DTOs `*Record` para persistencia diferenciados de `*Dto`/`*BLDto`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-MUST-05`: ¿Se crean los gateways mediante `PersistenceFactory` devolviendo interfaces?
- [ ] `PASS / FAIL` — `JDBC-U03_2-MUST-06`: ¿Cada operación de negocio es una clase propia que implementa `Command<T>`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-MUST-07`: ¿La demarcación transaccional y la conexión de hilo están centralizadas en `CommandExecutor`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-MUST-08`: ¿Las fachadas `*CrudServiceImpl` delegan todas sus operaciones en `CommandExecutor`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-MUST-09`: ¿Todas las reglas/validaciones de negocio residen únicamente en los comandos de `service`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-MUST-10`: ¿La configuración de conexión está externalizada mediante `Conf`/`ConnectionProperties`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-CONV-01`: ¿Se respetan los nombres `Gateway<T>`, `*Gateway`, `*GatewayImpl`, `*Record`, `PersistenceFactory`, `Command<T>`, `CommandExecutor`, `*CrudServiceImpl`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-CONV-02`: ¿Los `*Record` incluyen los campos de control y negocio acordes a la tabla?
- [ ] `PASS / FAIL` — `JDBC-U03_2-CONV-03`: ¿Los retornos usan `Optional<T>`, `List<T>` y `Command<Void>` según corresponda?
- [ ] `PASS / FAIL` — `JDBC-U03_2-CONV-04`: ¿Se respeta el contrato de excepciones (`PersistenceException` / `BusinessException` / `RuntimeException`)?
- [ ] `PASS / FAIL` — `JDBC-U03_2-NO-01`: ¿Ausencia total de SQL/JDBC en `service` (salvo conexión de hilo en `CommandExecutor`)?
- [ ] `PASS / FAIL` — `JDBC-U03_2-NO-02`: ¿Ausencia total de reglas de negocio o `BusinessException` en `persistence`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-NO-03`: ¿Ausencia de `new *GatewayImpl()` fuera de la factoría?
- [ ] `PASS / FAIL` — `JDBC-U03_2-NO-04`: ¿Ausencia de `setAutoCommit`/`commit`/`rollback` duplicados dentro de los comandos?
- [ ] `PASS / FAIL` — `JDBC-U03_2-NO-05`: ¿Ausencia de conexiones independientes abiertas dentro de métodos de gateway que rompan la transacción de hilo?
- [ ] `PASS / FAIL` — `JDBC-U03_2-NO-06`: ¿Ausencia de `*Record` expuestos directamente hacia `ui.*` sin justificación?
- [ ] `PASS / FAIL` — `JDBC-U03_2-NO-07`: ¿Ausencia de `return null` en métodos que retornan `Optional<T>`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-NO-08`: ¿Ausencia de `findAll()` utilizado para filtrar o comprobar existencia en memoria?
- [ ] `PASS / FAIL` — `JDBC-U03_2-IF-01`: (O `N/A`) Si se requieren familias intercambiables de SGBD, ¿se usa `Abstract Factory` devolviendo interfaces `Gateway`?
- [ ] `PASS / FAIL` — `JDBC-U03_2-IF-02`: (O `N/A`) Si se usa `Row Data Gateway`, ¿se separa la consulta en un `Finder` y se mantiene sin lógica de negocio?
