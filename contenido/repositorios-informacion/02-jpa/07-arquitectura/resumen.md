---
asignatura: Repositorios de Información
titulo: Arquitectura — resumen
resumen: Síntesis de la arquitectura hexagonal en JPA frente a JDBC: inversión de dependencias, paquetes, servicios y DTO/records, repositorios sin update(), CommandExecutor, registro Jpa, Abstract Factory y gestión de errores.
fuente: ES. Desarrollo de aplicaciones.pdf
---

# Arquitectura: resumen

Al pasar de **JDBC** a **JPA**, *CarWorkshop* abandona la dependencia `business -> persistence` de la arquitectura clásica de 3 capas para adoptar una **arquitectura hexagonal** (*Ports & Adapters*, Alistair Cockburn, 2005), donde todas las dependencias convergen hacia el **modelo de dominio** (la parte más estable).

## Comparativa JDBC frente a JPA Hexagonal

| Aspecto | Versión JDBC | Versión JPA (Hexagonal) |
| --- | --- | --- |
| **Lógica de negocio** | *Transaction Scripts* extensos | Mayor parte en el **Domain Model**; resto en **Command** reducidos |
| **Persistencia** | TDG con SQL externalizado (`configuration.properties`) | Mapeador ORM + **Repository** delgado (`orm.xml` en `META-INF`) |
| **Dependencias** | `presentation -> business -> persistence` | `presentation -> business -> model` y `persistence -> business / model` |
| **Factorías** | *Simple Factory* (`ServiceFactoryImpl`, `PersistenceFactoryImpl`) | *Abstract Factory* (`ServiceFactory`, `RepositoryFactory`, `CommandExecutorFactory`) |
| **Registro por hilo** | `Factories`, `Jdbc` (`Connection`) | `Factories`, `Jpa` (`EntityManager`) |

## Paquetes, servicios, DTO y repositorios

- **`uo.ri.cws.domain`:** núcleo **sin dependencias externas** (entidades, `base`, `types`, `Associations`). Mapeo externalizado en **`META-INF`**.
- **`uo.ri.cws.application`:** solo depende del dominio. Contiene las interfaces de **repositorio**, consultas, **servicios** (una interfaz por caso de uso, intercambio mediante **DTO** o **`record`** desde Java 16, `Optional<>` y `throws BusinessException`), fachadas `*Impl` y **comandos** (uno por operación de servicio).
- **`uo.ri.cws.infrastructure.persistence.jpa`:** implementaciones `*JpaRepository`, `executor` y `query`.
- **Patrón Repository:** interfaz de colección (`add`, `remove`, `findById` + consultas). **No existe `update()`** porque el mapeador detecta los cambios en las entidades gestionadas.

## Centralización de transacciones y registro `Jpa`

1. Todos los comandos implementan **`Command<T>`** (`T execute() throws BusinessException`).
2. **`JpaCommandExecutor`** centraliza el ciclo transaccional (`begin`, `commit`, `rollback` si `trx.isActive()`, `close` si `mapper.isOpen()`) y permite añadir aspectos transversales (control de acceso, auditoría, registro) en un único punto.
3. Las **fachadas** (`MechanicCrudServiceImpl`) solo delegan en `executor.execute(new ...Command(...))`.
4. **`Jpa.createEntityManager()`** solo se invoca desde `JpaCommandExecutor`; **`Jpa.getManager()`** solo desde los repositorios.

## Gestión y propagación de errores

| Categoría | Ejemplos | Acción |
| --- | --- | --- |
| **Logic errors** | `BusinessException` (regla de negocio incumplida) | *Rollback*, *log*, avisar al usuario y **continuar** |
| **System errors** | `PersistenceException`, red/BD caída, disco lleno | *Rollback*, *log*, avisar al usuario y **detener** |
| **Programming errors** | `NullPointerException`, `IllegalArgumentException`, `IllegalStateException` | Sin recuperación: limpiar recursos y **propagar** |

## Enlaces de estudio

- Apuntes completos: [Arquitectura](?u=repositorios-informacion%2Fjpa-arquitectura)
- Claves de examen: [Arquitectura — claves de examen](?u=repositorios-informacion%2Fjpa-arquitectura&vista=examen)
- Cuestionarios de práctica: [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-arquitectura--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-arquitectura--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-arquitectura--dificil)
- Apartados clave: [JDBC a hexagonal](?u=repositorios-informacion%2Fjpa-arquitectura#de-jdbc-a-hexagonal) · [Arquitectura hexagonal](?u=repositorios-informacion%2Fjpa-arquitectura#arquitectura-hexagonal) · [Paquetes](?u=repositorios-informacion%2Fjpa-arquitectura#organizacion-paquetes) · [Servicios y DTO](?u=repositorios-informacion%2Fjpa-arquitectura#servicios-y-dtos) · [Repositorios](?u=repositorios-informacion%2Fjpa-arquitectura#repositorios) · [Centralización de transacciones](?u=repositorios-informacion%2Fjpa-arquitectura#centralizacion-transacciones) · [Factorías](?u=repositorios-informacion%2Fjpa-arquitectura#factorias) · [Errores](?u=repositorios-informacion%2Fjpa-arquitectura#gestion-errores)
- PDF original: [ES. Desarrollo de aplicaciones.pdf](ES.%20Desarrollo%20de%20aplicaciones.pdf) ([p. 3](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=3) · [p. 8](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=8) · [p. 11](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=11) · [p. 14](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=14) · [p. 20](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=20) · [p. 23](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=23) · [p. 28](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=28) · [p. 34](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=34) · [p. 35](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=35) · [p. 36](ES.%20Desarrollo%20de%20aplicaciones.pdf#page=36))
