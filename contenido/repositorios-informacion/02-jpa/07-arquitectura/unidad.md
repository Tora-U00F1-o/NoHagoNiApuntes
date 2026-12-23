---
asignatura: Repositorios de Información
titulo: Arquitectura
resumen: Evolución de la arquitectura JDBC en 3 capas a la arquitectura hexagonal con JPA: inversión de dependencias, paquetes dominio/aplicación/infraestructura, servicios y DTO/records, repositorios, centralización de transacciones con Command/CommandExecutor y registro Jpa, factorías Abstract Factory y gestión/propagación de errores.
fuente: ES. Desarrollo de aplicaciones.pdf
---

# Arquitectura

Esta unidad desarrolla cómo adaptar el diseño de la versión **JDBC** de *CarWorkshop* a una **arquitectura hexagonal** (*Ports & Adapters*) con **JPA**. Parte del problema de estabilidad de las dependencias en la solución de 3 capas, introduce el **cono de dependencias** y la organización en paquetes (`domain`, `application`, `infrastructure.persistence.jpa`), detalla **servicios/DTO**, **repositorios** sin `update()`, la **centralización de transacciones** con `Command`, `CommandExecutor` y el registro `Jpa`, las **factorías** (*Abstract Factory*) y la **gestión y propagación de errores**.

[Abrir el documento original](ES.%20Desarrollo%20de%20aplicaciones.pdf).

::: cifras
36 | diapositivas originales
3 | paquetes principales en `uo.ri.cws` (`domain`, `application`, `infrastructure.persistence.jpa`)
4 | pasos para centralizar transacciones (`Command`, `CommandExecutor`, fachadas, registro `Jpa`)
3 | categorías de errores (`Logic`, `System`, `Programming`)
:::

## Contenido {#contenido}

- [1. De la arquitectura JDBC en 3 capas a la inversión de dependencias](#de-jdbc-a-hexagonal)
- [2. Arquitectura hexagonal, patrones CWS/JPA y el cono de dependencias](#arquitectura-hexagonal)
- [3. Organización en paquetes: dominio, aplicación e infraestructura](#organizacion-paquetes)
- [4. Interfaces de servicio, patrón DTO y refactorización con modelo de dominio](#servicios-y-dtos)
- [5. Patrón Repository e implementaciones JPA](#repositorios)
- [6. Centralización de transacciones: `Command`, `CommandExecutor`, fachadas y registro `Jpa`](#centralizacion-transacciones)
- [7. Factorías (*Abstract Factory*) e interfaces de factoría](#factorias)
- [8. Gestión y propagación de errores](#gestion-errores)
- [Síntesis y referencias](#sintesis)

## 1. De la arquitectura JDBC en 3 capas a la inversión de dependencias {#de-jdbc-a-hexagonal}

[Ver diapositivas 2–6](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=2).

El punto de partida es adaptar el diseño de la versión **JDBC** de *CarWorkshop* (`CarWorkshop_SL.TS.TDG_0`), caracterizada por cinco decisiones arquitectónicas (p. 2, p. 4):

- **3 capas:** presentación (`ui`), lógica (`business`) y persistencia (`persistence`), acompañadas del paquete `conf` con `Factories.java`.
- **Factorías entre capas:** `Factories` expone `persistence` y `service` para desacoplar las implementaciones concretas.
- **SQL externalizado:** fichero `configuration.properties` en la raíz de `src`.
- **Lógica con *Transaction Script*:** operaciones organizadas en comandos por caso de uso (por ejemplo `service.invoice.create`, `service.mechanic.crud.commands` con `AddMechanicCommand`, `DeleteMechanicCommand`, `FindAllMechanicsCommand`, `FindMechanicByIdCommand`, `FindMechanicByNifCommand`, `UpdateMechanicCommand`).
- **Persistencia con TDG (*Table Data Gateway*):** acceso SQL agrupado por tabla.

![Patrones por responsabilidad en la arquitectura CWS/JDBC](figuras/pagina-003-patrones-cws-jdbc.png)

*Figura 1. Mapa completo de patrones por responsabilidad en la variante `cws_services_jdbc` (página real 3). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=3).*

El mapa de la Figura 1 clasifica los roles de la versión JDBC en cinco bloques:

| Bloque | Patrones / roles en CWS/JDBC |
| --- | --- |
| **Application organization** | **Layers** (`MechanicCrudServiceImpl`, `MechanicGatewayImpl`), **Service Layer** (`MechanicCrudService`, `InvoicingService`), **Transaction Script** (`InvoiceWorkorder`, `AddMechanic`) |
| **Service operation implementation and coordination** | **Facade**, **Command**, **CommandExecutor** (*commit/rollback* sobre conexión compartida), **DTO** (`MechanicDto`, `InvoiceDto`, `InvoicingWorkOrderDto`), **Assembler** (`MechanicDtoAssembler`, `MechanicRecordAssembler`) |
| **Dependency creation and lookup** | **Simple Factory** (`ServiceFactoryImpl`, `PersistenceFactoryImpl`), **Registry** (`Factories`, `Jdbc` con conexión por hilo) |
| **Persistence access and data** | **Table Data Gateway** (`MechanicGateway`, `WorkOrderGateway`, `MechanicGatewayImpl`), **Persistent Record** (`MechanicRecord`, `InvoiceRecord`, `WorkOrderRecord`) |
| **Infrastructure** | **JDBC** (`Connection`, `PreparedStatement`, `ResultSet`) |

![Solución en 3 capas en la versión JDBC](figuras/pagina-005-solucion-capas-jdbc.png)

*Figura 2. Flujo de la solución en 3 capas JDBC: Presentación → Lógica → Persistencia (página real 5). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=5).*

En la versión JDBC (Figura 2), el `Control` de **Presentación** invoca acciones que consumen la **interfaz de servicio** implementada por una **Fachada** en **Lógica**. La fachada ejecuta cada `TrxScript`, que obtiene implementaciones de **TDG** a través de la **Factoría TDG** y la **interfaz de persistencia** para hablar con **JDBC**.

![Dependencias en la arquitectura JDBC](figuras/pagina-006-dependencias-jdbc.png)

*Figura 3. Cadena de dependencias `presentation -> business -> persistence` en JDBC (página real 6). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=6).*

El problema de diseño aparece al observar la dirección de las flechas (p. 6): las dependencias deben apuntar hacia los **paquetes o componentes más estables**. Sin embargo, en JDBC, `business` depende directamente de `persistence`. Como la persistencia puede cambiar tanto por razones de negocio como por razones **técnicas**, unas interfaces basadas en el modelo de persistencia pueden propagar cambios técnicos a la lógica de negocio (referencia citada en la diapositiva: *The Clean Architecture*, Robert C. Martin).

## 2. Arquitectura hexagonal, patrones CWS/JPA y el cono de dependencias {#arquitectura-hexagonal}

[Ver diapositivas 7–15](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=7).

Al pasar a **JPA** con un modelo de dominio rico, el reparto de responsabilidades cambia de forma sustancial (p. 7 y p. 10):

- La **mayor parte de la lógica y la más importante** se traslada a las **clases del dominio** (*Domain Model*).
- La **lógica de aplicación** conserva el resto de la lógica del dominio en forma de ***Transaction Scripts* reducidos**, implementados con el patrón **Command**.
- El **mapeador ORM resuelve toda la persistencia**, de modo que la **capa de persistencia queda muy delgada**, reducida principalmente a métodos de consulta con las **consultas externalizadas al archivo `orm.xml`**.

![Patrones por responsabilidad en la arquitectura CWS/JPA](figuras/pagina-008-patrones-cws-jpa.png)

*Figura 4. Mapa de patrones por responsabilidad en la variante `cws_services_jpa` (página real 8). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=8).*

El mapa de la Figura 4 sustituye `Layers` + `Transaction Script` + `TDG` por **Hexagonal / Ports & Adapters**, **Domain Model**, **Entity** (`BaseEntity`), **Value Object** (`Money`, `Nif`, `FullName`, `Percentage`), **Aggregate** (`WorkOrder`, `Invoice`), **Repository** (`MechanicRepository`, `MechanicJpaRepository`), **Abstract Factory** (`ServiceFactory`, `PersistenceFactory`, `QueryFactory`), **Data Mapper / ORM** (`EntityManager`, EclipseLink) y **Builder** (soporte de pruebas en `test_extended`). También documenta la hipótesis de diseño acordada: *mappings* y registro de *listeners* externalizados en XML.

![Relaciones entre patrones en CWS/JPA](figuras/pagina-009-relaciones-patrones-jpa.png)

*Figura 5. Colaboración entre los patrones de CWS/JPA en cuatro vistas: operaciones de aplicación, persistencia, factorías/registro y modelo de dominio/pruebas (página real 9). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=9).*

::: proceso
Service Layer → Facade → CommandExecutor → Command → Domain Model → Assembler → DTO
:::

La Figura 5 destaca cuatro colaboraciones esenciales (las flechas expresan responsabilidades y colaboración, no necesariamente dependencias Java):

1. **Application operations:** la *Service Layer* (implementada como *Facade*) envía comandos al `CommandExecutor`, que ejecuta cada `Command`. El comando invoca comportamiento en el *Domain Model* y obtiene DTOs de salida mediante el `Assembler`.
2. **Persistence:** el `Command` accede a los objetos persistentes a través de un `Repository` (interfaz tipo colección), que obtiene el contexto de persistencia desde el `Registry` (`Factories`, `Jpa`) y se apoya en el *Data Mapper / ORM* (`EntityManager`, EclipseLink), el cual rastrea los cambios de cada `Entity`.
3. **Factories and registry:** el `Command` obtiene sus dependencias del `Registry` y el `CommandExecutor` registra allí el contexto de persistencia. El `Registry` da acceso a las *Abstract Factory*, que crean implementaciones de *Facade* y adaptadores de persistencia para *Repository*.
4. **Domain model and test support:** el modelo de dominio se expresa con `Entity`, `Aggregate` (que incluye su raíz y contiene entidades y objetos de valor) y `Value Object`; en pruebas, los *Builders* crean instancias del dominio.

### Inversión de dependencias y arquitectura hexagonal (p. 11–13)

![Inversión de dependencias en la versión JPA](figuras/pagina-011-dependencias-jpa.png)

*Figura 6. Todas las capas convergen hacia `model` (la parte más estable), y `persistence` invierte la flecha para depender de `business` y `model` (página real 11). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=11).*

En la Figura 6 se produce una **inversión de dependencias** respecto a JDBC: **`presentation` → `business` → `model`** y **`persistence` → `business`**, además de **`persistence` → `model`**. Así, la aplicación define los contratos de persistencia en términos del negocio, reduciendo la tentación de diseñarlos según los detalles del almacenamiento. El **modelo de dominio** es la parte más estable.

![Arquitectura hexagonal o Ports and Adapters](figuras/pagina-012-arquitectura-hexagonal.png)

*Figura 7. Arquitectura hexagonal documentada por Alistair Cockburn en 2005 (página real 12). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=12).*

La **arquitectura hexagonal** (Figura 7, Alistair Cockburn, 2005; renovado interés desde 2015) encierra `DOMAIN` en el núcleo, rodeado por `APPLICATION` y, en el exterior, `INFRASTRUCTURE`, donde residen los adaptadores (`UI`, adaptador de `WEB SERVICE`, adaptador de `DATABASE`). Según la diapositiva 13, produce sistemas que son:

- **Independientes de *frameworks*.**
- **Comprobables** (fácilmente testeables).
- **Independientes de la interfaz de usuario.**
- **Independientes de la base de datos.**
- **Independientes de cualquier elemento externo.**

### El cono de dependencias y su correspondencia en paquetes (p. 14–15)

![El cono de dependencias](figuras/pagina-014-cono-dependencias.png)

*Figura 8. El cono de dependencias adaptado de Clean Architecture: de lo concreto y técnico (base) a lo abstracto y de negocio (vértice) (página real 14). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=14).*

En la Figura 8, las flechas de dependencia apuntan **siempre hacia arriba** (de lo concreto/específico, que cambia por razones de negocio y técnicas, hacia lo abstracto/general, que cambia solo por razones de negocio):

- **Domain** (`Entities`) en la cúspide: no depende de nadie.
- **Application** (`Services`): depende de `Domain`.
- **Infrastructure** (`Controllers`, `Presenters`, `Gateways`, `Repository implementations`): depende de `Application` y `Domain`, y usa APIs de frameworks hacia abajo (*Uses framework APIs*).
- **Frameworks** (`Devices`, `DB`, `External interfaces`, `Web`, `UI`): capa más concreta y cambiante.

![Correspondencia entre paquetes Java y la arquitectura hexagonal](figuras/pagina-015-paquetes-hexagonal.png)

*Figura 9. Correspondencia de los paquetes `uo.ri.cws.*` y `META-INF` con el hexágono (página real 15). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=15).*

## 3. Organización en paquetes: dominio, aplicación e infraestructura {#organizacion-paquetes}

[Ver diapositivas 16–19](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=16).

La estructura bajo `src/uo/ri/cws` se divide en tres grandes paquetes más `META-INF` (p. 16–19):

| Paquete | Responsabilidad | Contenido visible en las diapositivas |
| --- | --- | --- |
| **`uo.ri.cws.domain`** | Paquete principal. **Sin dependencias** hacia otras capas (p. 16–17). | Subpaquetes `base` y `types`; `Associations.java`; entidades `Cash`, `Charge`, `Client`, `CreditCard`, `Intervention`, `Invoice`, `Mechanic`, `PaymentMean` (abstracta), `SparePart`, `Substitution`, `Vehicle`, `VehicleType`, `Voucher`, `WorkOrder`. Configuración del mapeador externalizada en **`META-INF`**. |
| **`uo.ri.cws.application`** | Capa de servicios: **solo depende del dominio**. Una interfaz de servicio por caso de uso; un comando por método de la interfaz; contiene las interfaces de repositorios y consultas; lanza `BusinessException` (p. 16, 18). | Subpaquetes `query`, `repository` y `service` (`client`, `invoice`, `mechanic`, `spare`, `vehicle`, `vehicletype`, `workorder`, `ServiceFactory.java`). En `service.invoice.create`: `commands` (`CreateInvoiceCommand`, `FindNotInvoicedWorkOrdersByClientNifCommand`), `DtoAssembler.java`, fachada `InvoicingServiceImpl.java`; además `JpaServicesFactoryImpl.java`. |
| **`uo.ri.cws.infrastructure.persistence.jpa`** | Implementaciones de repositorios JPA y consultas (p. 16, 19). | Subpaquetes `executor`, `query` y `repository` (`ClientJpaRepository`, `InvoiceJpaRepository`, `JpaRepositoryFactory`, `MechanicJpaRepository`, `PaymentMeanJpaRepository`, `SparePartJpaRepository`, `VehicleJpaRepository`, `VehicleTypeJpaRepository`, `WorkOrderJpaRepository`). |

::: aviso Caso de uso frente a interfaz de servicio y comando (p. 18)
Un **caso de uso** describe un objetivo del usuario y sus flujos de interacción, y puede requerir varias **operaciones de servicio**. Las operaciones relacionadas se agrupan en **interfaces de servicio** (por ejemplo `InvoicingService`); **cada operación** se implementa mediante un **comando** (por ejemplo `CreateInvoiceCommand`).
:::

En el ejemplo de `uo.ri.cws.application.service.invoice.InvoicingService` (p. 18) se observan sus DTO internos (`CardDto`, `CashDto`, `InvoiceDto`, `InvoicingWorkOrderDto`, `PaymentMeanDto` abstracto, `VoucherDto`) y sus operaciones: `create(List<String>): InvoiceDto`, `findInvoiceByNumber(Long): Optional<InvoiceDto>`, `findNotInvoicedWorkOrdersByClientNif(String): List<...>`, `findPayMeansByClientNif(String): List<PaymentMeanDto>`, `findWorkOrdersByClientNif(String): List<...>`, `findWorkOrdersByPlateNumber(String): List<...>` y `settleInvoice(String, Map<String, BigDecimal>): void`.

## 4. Interfaces de servicio, patrón DTO y refactorización con modelo de dominio {#servicios-y-dtos}

[Ver diapositivas 20–22](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=20).

### Interfaces de servicio (p. 20)

Las interfaces de servicio siguen cuatro directrices: **una por caso de uso**, **intercambio de datos con DTO**, **lanzamiento de `BusinessException`** y **uso de `Optional<>`** en búsquedas que pueden no encontrar resultado:

```java title="MechanicCrudService.java (interfaz de servicio)" origen="diapositiva 20"
public interface MechanicCrudService {

    /** Add a new mechanic to the system with the data specified in the dto. */
    MechanicDto create(MechanicDto dto) throws BusinessException;

    /** Removes the mechanic from the system if the mechanic exists and has no... */
    void delete(String mechanicId) throws BusinessException;

    /** Updates values for the mechanic specified by the id field, nif, name and surname will be updated */
    void update(MechanicDto dto) throws BusinessException;

    /** @param id of the mechanic */
    Optional<MechanicDto> findById(String id) throws BusinessException;

    /** @param nif of the mechanic */
    Optional<MechanicDto> findByNif(String nif) throws BusinessException;

    /** @return the list of all mechanics without regarding their contract */
    List<MechanicDto> findAll() throws BusinessException;

    public static class MechanicDto {
        public String id;
        public long version;

        public String nif;
        public String name;
        public String surname;
    }
}
```

### Patrón DTO y Java `record` (p. 21)

Un **DTO** (*Objeto de Transferencia de Datos*) es un objeto sencillo que actúa **solo como contenedor de datos, sin lógica**. Desde **Java 16** es posible sustituir las clases DTO tradicionales por **`record`**:

```java title="DTO clásico y record (Java 16+)" origen="diapositiva 21"
public class ClientDto {
    public String id;
    public Long version;

    public String dni;
    public String name;
    public String surname;
    public String addressStreet;
    public String addressCity;
    public String addressZipcode;
    public String phone;
    public String email;
}

public class MechanicDto {
    public String id;
    public Long version;

    public String dni;
    public String name;
    public String surname;
}

// Desde Java 16 podemos sustituir las clases DTO por records
public record ClientDto(
    String id,
    long version,
    String dni,
    String name,
    String surname,
    String phone,
    String email
) {}
```

### Ejemplo: crear una factura — JDBC frente a modelo de dominio (p. 22)

En la diapositiva 22 se contrasta visualmente el extenso *Transaction Script* JDBC (`CreateInvoiceFor`) frente a la versión compacta y clara basada en el **modelo de dominio** (`CreateInvoiceCommand`), donde las validaciones de estado y cálculo de importes recaen en la entidad `Invoice`:

```java title="CreateInvoiceCommand.java (con modelo de dominio)" origen="diapositiva 22"
public class CreateInvoiceCommand implements Command<InvoiceDto> {

    private List<String> workOrderIds;
    private WorkOrderRepository wrkrsRepo = Factories.repository.forWorkOrder();
    private InvoiceRepository invsRepo = Factories.repository.forInvoice();
    private InvoiceQueries invoiceQueries = Factories.query.forInvoice();

    public CreateInvoiceCommand(List<String> workOrderIds) {
        ArgumentChecks.isNotNull( workOrderIds );
        ArgumentChecks.isFalse( workOrderIds.isEmpty() );
        ArgumentChecks.isFalse(workOrderIds.stream().anyMatch(i -> i == null));

        this.workOrderIds = workOrderIds;
    }

    @Override
    public InvoiceDto execute() throws BusinessException {
        List<WorkOrder> wkrs = wrkrsRepo.findByIds( workOrderIds );
        BusinessChecks.isTrue( wkrs.size() == workOrderIds.size(), "Not all orders does exist");
        BusinessChecks.isTrue( allApproved(wkrs), "Not all orders are approved");

        Long numero = invoiceQueries.getNextInvoiceNumber();

        Invoice i = new Invoice(numero, wkrs);
        invsRepo.add( i );

        return DtoAssembler.toDto( i );
    }
}
```

## 5. Patrón Repository e implementaciones JPA {#repositorios}

[Ver diapositivas 23–24](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=23).

El patrón **Repository** (referencia en la diapositiva: [Martin Fowler — Repository](https://martinfowler.com/eaaCatalog/repository.html)) presenta la persistencia como **un almacén de objetos con interfaz de colección**: ofrece `add`, `remove` y búsquedas/consultas, y **no tiene `update`**, porque el mapeador ORM detecta automáticamente las modificaciones sobre las entidades persistentes.

```java title="Repository.java y MechanicRepository.java (paquete application.repository)" origen="diapositiva 23"
public interface Repository<T> {
    void add(T t);
    void remove(T t);
    Optional<T> findById(String id);
}

public interface MechanicRepository extends Repository<Mechanic> {
    Optional<Mechanic> findByDni(String dni);
    List<Mechanic> findAll();
}
```

En `uo.ri.cws.application.repository` se definen las interfaces (`ClientRepository`, `InterventionRepository`, `InvoiceRepository`, `MechanicRepository`, `PaymentMeanRepository`, `Repository`, `RepositoryFactory`, `SparePartRepository`, `VehicleRepository`, `VehicleTypeRepository`, `WorkOrderRepository`).

En `uo.ri.cws.infrastructure.persistence.jpa.repository` residen las **implementaciones JPA**, que ejecutan las operaciones de colección y las consultas con nombre mediante el mapeador obtenido del registro `Jpa`:

```java title="WorkOrderJpaRepository.java (paquete infrastructure.persistence.jpa.repository)" origen="diapositiva 24"
public class WorkOrderJpaRepository
        extends BaseJpaRepository<WorkOrder>
        implements WorkOrderRepository {

    @Override
    public List<WorkOrder> findByIds(List<String> workOrderIds) {
        return Jpa.getManager()
            .createNamedQuery("WorkOrder.findByIds", WorkOrder.class)
            .setParameter( 1, workOrderIds )
            .getResultList();
    }
}
```

## 6. Centralización de transacciones: `Command`, `CommandExecutor`, fachadas y registro `Jpa` {#centralizacion-transacciones}

[Ver diapositivas 25–32](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=25).

Para **eliminar código repetido de los *Transaction Scripts***, se centraliza el control de transacciones —y de **otros aspectos transversales** si hiciera falta: **control de acceso, auditoría, registro**, etc.— en cuatro pasos (p. 25–26):

1. **Estandarizar el *Transaction Script*** con la interfaz **`Command`**.
2. **Extraer el control de transacciones a una sola clase:** el **ejecutor de comandos** (`CommandExecutor` / `JpaCommandExecutor`).
3. **Adaptar las fachadas** (`MechanicCrudServiceImpl`, etc.) para delegar en el ejecutor.
4. **Disponer de un registro (`Jpa`)** para acceder al `EntityManager` actual.

### Interfaz `Command<T>` (p. 27)

```java title="Command.java" origen="diapositiva 27"
public interface Command<T> {
    T execute() throws BusinessException;
}

public class AddMechanic implements Command<MechanicDto> {
    // ...
}
```

![Diagrama UML de MechanicCrudService, CommandExecutor y Command](figuras/pagina-027-uml-command-executor.png)

*Figura 10. Colaboración UML entre fachada (`MechanicCrudServiceImpl`), ejecutor (`CommandExecutor`) y comando (`AddMechanicCommand` implementando `Command`) (página real 27). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=27).*

### Ejecutor de comandos: `CommandExecutor` y `JpaCommandExecutor` (p. 28)

```java title="CommandExecutor.java y JpaCommandExecutor.java" origen="diapositiva 28"
public interface CommandExecutor {
    <T> T execute(Command<T> cmd) throws BusinessException;
}

public class JpaCommandExecutor implements CommandExecutor {

    @Override
    public <T> T execute(Command<T> cmd) throws BusinessException {
        EntityManager mapper = Jpa.createEntityManager();
        try {
            EntityTransaction trx = mapper.getTransaction();
            trx.begin();

            try {
                T res = cmd.execute();
                trx.commit();

                return res;

            } catch (BusinessException | RuntimeException ex) {
                if ( trx.isActive() ) {
                    trx.rollback();
                }
                throw ex;
            }
        } finally {
            if ( mapper.isOpen() ) {
                mapper.close();
            }
        }
    }
}
```

### Adaptación de la fachada (p. 29)

La fachada se limita a recibir la petición de presentación, instanciar el comando correspondiente y delegar su ejecución en `executor.execute(...)`:

```java title="MechanicCrudServiceImpl.java" origen="diapositiva 29"
public class MechanicCrudServiceImpl implements MechanicCrudService {

    private CommandExecutor executor = Factories.executor.forExecutor();

    @Override
    public MechanicDto create(MechanicDto mecanico) throws BusinessException {
        return executor.execute( new AddMechanicCommand( mecanico ) );
    }

    @Override
    public void update(MechanicDto mecanico) throws BusinessException {
        executor.execute( new UpdateMechanicCommand( mecanico ) );
    }

    @Override
    public void delete(String idMecanico) throws BusinessException {
        executor.execute( new DeleteMechanicCommand(idMecanico) );
    }
}
```

### Registro para el `EntityManager` (`Jpa`) y `BaseJpaRepository` (p. 30–31)

El registro **`Jpa`** expone dos métodos estáticos con responsabilidades estrictamente separadas (p. 30–31):

```java title="Jpa.java y BaseJpaRepository.java" origen="diapositivas 30–31"
public class Jpa {
    public static EntityManager getManager() { /* ... */ }
    public static EntityManager createEntityManager() { /* ... */ }
}

public class BaseJpaRepository<T> {

    public void add(T t) {
        Jpa.getManager().persist( t );
    }

    public void remove(T t) {
        Jpa.getManager().remove( t );
    }

    public Optional<T> findById(String id) {
        T found = Jpa.getManager().find(type, id);
        return found != null
            ? Optional.of(found)
            : Optional.empty();
    }
}
```

- **`Jpa.createEntityManager()`:** crea un nuevo `EntityManager`. **Solo se llama desde el ejecutor de comandos** (`JpaCommandExecutor`).
- **`Jpa.getManager()`:** **se llama desde los repositorios** y devuelve el contexto de persistencia actual (almacenado por hilo, según indica la Figura 4 en p. 8).

### Comandos sin duplicaciones ni dependencias de infraestructura (p. 32)

Con toda la infraestructura centralizada, cada comando queda limpio, sin código transaccional repetido y sin importar clases de JPA:

```java title="AddMechanicCommand.java (p. 32)" origen="diapositiva 32"
public class AddMechanicCommand implements Command<MechanicDto> {

    private MechanicDto dto;
    private MechanicRepository repository = Factories.repository.forMechanic();

    public AddMechanicCommand(MechanicDto dto) {
        ArgumentChecks.isNotNull( dto );
        ArgumentChecks.isNotBlank( dto.nif, "NIF cannot be blank nor empty" );
        ArgumentChecks.isNotBlank( dto.name, "name cannot be blank nor empty" );
        ArgumentChecks.isNotBlank( dto.surname, "surname cannot be blank nor empty" );

        this.dto = dto;
    }

    @Override
    public MechanicDto execute() throws BusinessException {
        Nif nif = new Nif(dto.nif);
        checkNotRepeatedNif( nif );

        FullName fn = new FullName(dto.name, dto.surname);
        Mechanic m = new Mechanic(nif, fn);

        repository.add( m );

        return DtoAssembler.toDto( m );
    }
}
```

Junto a `AddMechanicCommand`, la diapositiva 32 vuelve a mostrar `CreateInvoiceCommand` (ya recogido en el apartado 4), reforzando el mismo patrón: `ArgumentChecks` en el constructor para validar argumentos, `BusinessChecks` en `execute()` para reglas de negocio, obtención de colaboradores mediante `Factories`, delegación en el dominio y conversión final con `DtoAssembler.toDto(...)`.

## 7. Factorías (*Abstract Factory*) e interfaces de factoría {#factorias}

[Ver diapositivas 33–34](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=33).

Para crear familias de implementaciones detrás de contratos (fachadas, repositorios y ejecutor de comandos), se emplea el patrón ***Abstract Factory***. En la diapositiva 33 se muestra la ubicación de las interfaces y utilidades en `uo.ri.cws.application`:

- `uo.ri.cws.application.ServiceFactory` (también vista bajo `uo.ri.cws.application.service` en p. 18).
- `uo.ri.cws.application.repository.RepositoryFactory` (junto a todas las interfaces `*Repository`).
- `uo.ri.cws.application.util.command` (`ComandExecutorFactory` [sic], `Command`, `CommandExecutor`).
- `uo.ri.cws.application.util` (`BusinessCheck`, `DtoAssembler`).

```java title="RepositoryFactory.java y ServiceFactory.java" origen="diapositiva 34"
// Un repositorio por entidad (o agregado)
public interface RepositoryFactory {
    MechanicRepository forMechanic();
    WorkOrderRepository forWorkOrder();
    PaymentMeanRepository forPaymentMean();
    InvoiceRepository forInvoice();
    ClientRepository forClient();
    SparePartRepository forSparePart();
    InterventionRepository forIntervention();
    VehicleRepository forVehicle();
    VehicleTypeRepository forVehicleType();
}

// Una interfaz de servicio por caso de uso
public interface ServiceFactory {
    // Manager use cases
    MechanicCrudService forMechanicCrudService();
    VehicleTypeCrudService forVehicleTypeCrudService(); // recortado en p. 34
    SparePartCrudService forSparePartCrudService();

    // Cash use cases
    CreateInvoiceService forCreateInvoiceService();
    SettleInvoiceService forSettleInvoiceService();

    // Foreman use cases
    VehicleCrudService forVehicleCrudService();
    ClientCrudService forClienteCrudService();
    ClientHistoryService forClientHistoryService();
    WorkOrderCrudService forWorkOrderCrudService();

    // Mechanic use cases
    CloseWorkOrderService forClosingBreakdown();
    ViewAssignedWorkOrdersService forViewAssignedWorkOrdersService();
}
```

## 8. Gestión y propagación de errores {#gestion-errores}

[Ver diapositivas 35–36](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=35).

![Mapa mental de gestión de errores](figuras/pagina-035-mapa-gestion-errores.png)

*Figura 11. Clasificación de errores: errores de lógica, errores de sistema y errores de programación (página real 35). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=35).*

La Figura 11 distingue tres categorías de errores con tratamientos claramente diferenciados:

| Categoría | Origen / ejemplos | Qué debe hacer el programa | Quién lo resuelve |
| --- | --- | --- | --- |
| **Logic errors** | Reglas de negocio incumplidas (facturar orden inexistente, borrar vehículo con órdenes, insertar cliente con DNI repetido). Normalmente errores del usuario. | *Rollback* de la operación actual, registrar detalles (*log*), avisar al usuario con mensaje claro **y la ejecución continúa**. | El usuario toma una acción correctiva. |
| **System errors** | Algún componente del sistema falla (mala configuración, red caída, BD caída, disco lleno/averiado). El programa **no puede recuperarse**. | *Rollback* de la operación actual, registrar detalles (*log*), avisar al usuario con mensaje claro **y detener la ejecución**. | Personal técnico. |
| **Programming errors** | Defectos (*bugs*) en el código (`NullPointerException`, `IllegalArgumentException`, `IllegalStateException`...). | **Sin recuperación:** limpiar recursos y propagar la excepción. | El programador corrigiendo el código. |

![Propagación de excepciones entre capas](figuras/pagina-036-propagacion-excepciones.png)

*Figura 12. Propagación de excepciones entre `model`, `persistence`, `business` y `presentation` (página real 36). [Ver figura en el PDF](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=36).*

Como muestra la Figura 12, el **modelo** lanza errores de programación (`IllegalArgumentException`, `IllegalStateException`, `NullPointerException`), la capa de **persistencia** propaga errores de sistema (`PersistenceException`) y errores de programación, y la capa de **negocio** propaga **errores de lógica (`BusinessException`)** y errores de programación hacia **presentación**. En la capa de **presentación**, el tratamiento separa ambos flujos:

```java title="Tratamiento de excepciones en presentación" origen="diapositiva 36"
try {
    processOption(opt);
} catch (RuntimeException rte) {
    Printer.printRuntimeException(rte);
    throw rte; // Quits the app
} catch (Exception be) {
    Printer.printBusinessException(be);
}
```

## Síntesis y referencias {#sintesis}

- La versión **JPA** sustituye la dependencia `business -> persistence` de JDBC por una **inversión de dependencias** donde todo converge hacia **`domain` (`model`)**, la parte más estable.
- **Arquitectura hexagonal** (*Ports & Adapters*, Alistair Cockburn, 2005): tres paquetes principales (`uo.ri.cws.domain`, `uo.ri.cws.application`, `uo.ri.cws.infrastructure.persistence.jpa`) más `META-INF` para externalizar mapeos y consultas (`orm.xml`).
- Los **servicios** (uno por caso de uso) intercambian **DTOs** (clases o `record` desde Java 16), usan `Optional<>` y declaran `throws BusinessException`.
- Los **repositorios** presentan interfaz de colección (`add`, `remove`, `findById` + consultas), **sin método `update()`**.
- **`CommandExecutor` / `JpaCommandExecutor`** centraliza transacciones (`begin`, `commit`, `rollback` si `trx.isActive()`) y cierre del `EntityManager` (`close` si `mapper.isOpen()`), además de facilitar aspectos transversales (auditoría, logging, control de acceso).
- **`Jpa.createEntityManager()`** solo se llama desde el ejecutor de comandos; **`Jpa.getManager()`** solo desde los repositorios.
- Los errores se clasifican en **lógica** (`BusinessException`, continúa), **sistema** (`PersistenceException`, detiene) y **programación** (`RuntimeException`, no recuperar y propagar).

::: pregunta ¿Por qué un repositorio JPA no tiene método `update()`?
Porque el repositorio modela una colección de objetos en memoria respaldada por un mapeador ORM (`EntityManager`). El mapeador rastrea automáticamente los cambios sobre las entidades en estado persistente (*dirty checking*) y los sincroniza al confirmar la transacción (p. 9 y p. 23).
:::

::: pregunta ¿Qué diferencia hay entre `Jpa.createEntityManager()` y `Jpa.getManager()`?
`createEntityManager()` crea un nuevo `EntityManager` y **solo debe invocarse desde el ejecutor de comandos** (`JpaCommandExecutor`). `getManager()` devuelve el contexto de persistencia ya asociado al hilo actual y **se invoca desde los repositorios** (p. 30–31).
:::

::: examen Claves rápidas de esta unidad
1. Inversión de dependencias respecto a JDBC: `domain` sin dependencias, `persistence -> business/model` (p. 6, 11, 14).
2. `Repository<T>` con `add`, `remove`, `findById` (+ consultas), **sin `update()`** (p. 23).
3. `JpaCommandExecutor` abre/confirma/revierte la transacción y cierra el `EntityManager` en `finally` (p. 28).
4. `ServiceFactory` (por caso de uso), `RepositoryFactory` (por entidad/agregado) y DTO/`record` (p. 20–21, 34).
5. Tres categorías de error (`Logic` continúa, `System` detiene, `Programming` no recupera y propaga) (p. 35–36).
:::

**Enlaces al PDF original:**

- [CWS/JDBC y dependencias](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=3) · [Patrones y relaciones CWS/JPA](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=8) · [Arquitectura hexagonal y cono](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=12) · [Paquetes `domain`/`application`/`infrastructure`](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=16) · [Servicios y DTO](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=20) · [Repositorios](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=23) · [`CommandExecutor` y registro `Jpa`](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=27) · [Factorías](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=33) · [Gestión y propagación de errores](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=35).

### Cobertura y notas de revisión

- **Páginas analizadas:** 1–36 (100 % del PDF `ES. Desarrollo de aplicaciones.pdf`).
- **Figuras extraídas en `figuras/`:** 12 (`pagina-003`, `005`, `006`, `008`, `009`, `011`, `012`, `014`, `015`, `027`, `035`, `036`).
- **Erratas y detalles del PDF original detectados (conservados o anotados sin ocultar):**
  1. **Nomenclatura `nif` frente a `dni`:** `MechanicCrudService` (p. 20) y `AddMechanicCommand` (p. 32) usan `nif`, mientras que `ClientDto`/`MechanicDto` (p. 21) y `MechanicRepository.findByDni` (p. 23) usan `dni`.
  2. **Nombre del comando en p. 27:** el fragmento de código muestra `public class AddMechanic implements Command<MechanicDto>`, mientras que el diagrama UML de la misma diapositiva y las p. 29 y 32 usan `AddMechanicCommand`.
  3. **Mensaje en `CreateInvoiceCommand` (p. 22 y 32):** literal `"Not all orders does exist"` (gramática inglesa original de la diapositiva).
  4. **Ubicación/nombres en factorías (p. 18, 33 y 34):** `ServiceFactory.java` aparece en `uo.ri.cws.application.service` (p. 18) y en `uo.ri.cws.application` (p. 33); en p. 33 se lee `ComandExecutorFactory` (con una sola `m`) y `BusinessCheck.java` (en singular, frente a `BusinessChecks` en p. 22 y 32); en p. 34 aparecen `forClienteCrudService()` (mezcla español/inglés), `forClosingBreakdown()` (para `CloseWorkOrderService`) y `forVehicleTypeCrudService()` parcialmente recortado por el borde derecho.
  5. **Erratas ortográficas en el mapa mental de errores (p. 35):** `"ths errors"` (por *these/this errors*) y `"Technical staf"` (por *staff*).
  6. **Errata en el diagrama de propagación (p. 36):** `"NullPointException"` (falta `er`; en p. 35 figura correctamente `NullPointerException`).
