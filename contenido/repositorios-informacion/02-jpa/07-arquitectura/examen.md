---
asignatura: Repositorios de Información
titulo: Arquitectura — claves de examen
resumen: Qué dominar, distinguir, aplicar y depurar en Arquitectura JPA: inversión de dependencias, hexágono y cono, paquetes, DTO/records, repositorios sin update(), CommandExecutor, registro Jpa, factorías y errores.
fuente: ES. Desarrollo de aplicaciones.pdf
---

# Arquitectura — claves de examen

Esta guía complementa al [resumen](?u=repositorios-informacion%2Fjpa-arquitectura&vista=resumen) y a los [apuntes completos](?u=repositorios-informacion%2Fjpa-arquitectura) de **Arquitectura**. Organiza qué **saber**, **distinguir**, **depurar en código** y **evitar** en ejercicios de diseño y cuestionarios.

## 1. JDBC frente a JPA e inversión de dependencias {#claves-jdbc-a-hexagonal}

Ampliación: [1. De la arquitectura JDBC a la inversión de dependencias](?u=repositorios-informacion%2Fjpa-arquitectura#de-jdbc-a-hexagonal) · [2. Arquitectura hexagonal y cono](?u=repositorios-informacion%2Fjpa-arquitectura#arquitectura-hexagonal).

- **Qué saber:**
  - En JDBC, las dependencias forman la cadena `presentation -> business -> persistence` (p. 6). Eso vulnera el principio de que las dependencias deben apuntar hacia los componentes **más estables**: un cambio técnico en persistencia puede propagarse a la lógica de negocio.
  - En JPA, el **modelo de dominio (`model`)** es la parte más estable. Se invierte la dependencia entre `business` y `persistence`: `presentation -> business -> model`, `persistence -> business` y `persistence -> model` (p. 11).
  - La **arquitectura hexagonal** (*Ports & Adapters*) fue documentada por **Alistair Cockburn en 2005** (p. 12) y produce sistemas independientes de *frameworks*, comprobables e independientes de UI, BD y cualquier elemento externo (p. 13).
- **Qué distinguir en el cono de dependencias (Figura 8, p. 14):**
  - Arriba (abstracto, general, cambia por razones de negocio): **Domain (`Entities`)** ← **Application (`Services`)** ← **Infrastructure (`Controllers`, `Presenters`, `Gateways`, `Repository implementations`)** → hacia abajo **Frameworks (`Devices`, `DB`, `External interfaces`, `Web`, `UI`)** (concreto, específico, cambia por razones de negocio y técnicas).
- **Qué cambia entre `CWS/JDBC` (p. 3) y `CWS/JPA` (p. 8):**
  - *Transaction Script* extenso → *Domain Model* + `Command` reducidos.
  - *Table Data Gateway* + *Persistent Record* + SQL en `configuration.properties` → *Repository* + *Data Mapper / ORM* + consultas en `orm.xml`.
  - *Simple Factory* + `Jdbc` (`Connection` por hilo) → *Abstract Factory* + `Jpa` (`EntityManager` por hilo).

## 2. Paquetes, servicios, DTO y repositorios {#claves-paquetes-y-contratos}

Ampliación: [3. Organización en paquetes](?u=repositorios-informacion%2Fjpa-arquitectura#organizacion-paquetes) · [4. Servicios y DTO](?u=repositorios-informacion%2Fjpa-arquitectura#servicios-y-dtos) · [5. Patrón Repository](?u=repositorios-informacion%2Fjpa-arquitectura#repositorios).

- **Qué saber:**
  - `uo.ri.cws.domain`: **cero dependencias** hacia aplicación o infraestructura. Incluye `base`, `types`, `Associations` y entidades; la configuración del mapeador va en `META-INF` (p. 16–17).
  - `uo.ri.cws.application`: **solo depende del dominio**. Alberga interfaces de repositorio y consulta, interfaces de servicio (**una por caso de uso**), DTO, `DtoAssembler`, fachadas `*Impl` y comandos (**uno por método de servicio**).
  - `uo.ri.cws.infrastructure.persistence.jpa`: contiene `executor`, `query` y `repository` (`*JpaRepository`, `JpaRepositoryFactory`).
- **Qué distinguir:**
  - **DTO:** contenedor de datos **sin lógica**. Desde **Java 16** puede sustituirse por un **`record`** (p. 21).
  - **Caso de uso frente a operación frente a comando (p. 18):** un caso de uso puede requerir varias operaciones de servicio; las relacionadas se agrupan en una interfaz de servicio; cada operación se ejecuta mediante un comando.
  - **Por qué `Repository<T>` no tiene `update()` (p. 23):** ofrece `add(T)`, `remove(T)` y `Optional<T> findById(String)` más consultas específicas. Al ser el mapeador ORM quien rastrea cambios en entidades gestionadas, no hace falta método `update()`.

::: aviso Error clásico en interfaces de servicio y repositorio
Añadir `update(Entity e)` a un repositorio JPA o devolver entidades del dominio desde una interfaz de servicio (`MechanicCrudService`) rompe las convenciones de las diapositivas 20 y 23.
:::

## 3. Transacciones, `CommandExecutor`, registro `Jpa` y factorías {#claves-transacciones-factorias}

Ampliación: [6. Centralización de transacciones](?u=repositorios-informacion%2Fjpa-arquitectura#centralizacion-transacciones) · [7. Factorías](?u=repositorios-informacion%2Fjpa-arquitectura#factorias).

- **Los 4 pasos para centralizar transacciones (p. 26):**
  1. Estandarizar el *Transaction Script* con `Command<T>` (`T execute() throws BusinessException`).
  2. Extraer el control de transacciones a **`CommandExecutor` / `JpaCommandExecutor`**.
  3. Adaptar las fachadas (`MechanicCrudServiceImpl`) para llamar a `executor.execute(new ...Command(...))`.
  4. Crear el registro **`Jpa`** para gestionar el `EntityManager` actual.
- **Aspectos transversales adicionales (p. 25):** centralizar en el ejecutor facilita incorporar **control de acceso, auditoría y registro (*logging*)** en un único lugar.
- **Cómo depurar `JpaCommandExecutor` (p. 28):**
  - Debe llamar a **`Jpa.createEntityManager()`**, nunca a `getManager()`.
  - Captura **`BusinessException | RuntimeException`**, comprueba **`if (trx.isActive())`** antes de `trx.rollback()` y **relanza `ex`**.
  - En el bloque **`finally`**, comprueba **`if (mapper.isOpen())`** antes de `mapper.close()`.
- **Cómo depurar un `Command` (p. 22, 32):**
  - **`ArgumentChecks`** en el **constructor** (valida precondiciones/nulos/blancos → errores de programación).
  - **`BusinessChecks`** en **`execute()`** (valida reglas de negocio → lanza `BusinessException`).
  - Dependencias obtenidas con `Factories.repository.forXxx()` / `Factories.query.forXxx()`.
  - Transformación de salida con `DtoAssembler.toDto(...)`.
- **Factorías (p. 34):**
  - `RepositoryFactory`: **un repositorio por entidad (o agregado)**.
  - `ServiceFactory`: **una interfaz de servicio por caso de uso** (Manager, Cash, Foreman, Mechanic).

::: examen Regla de uso del registro `Jpa` (p. 30–31)
- `Jpa.createEntityManager()` → **solo desde `JpaCommandExecutor`**.
- `Jpa.getManager()` → **solo desde los repositorios** (`BaseJpaRepository`, `*JpaRepository`).
:::

## 4. Gestión y propagación de errores {#claves-errores}

Ampliación: [8. Gestión y propagación de errores](?u=repositorios-informacion%2Fjpa-arquitectura#gestion-errores).

| Categoría | Qué capa la origina / lanza | Comportamiento exigido | ¿Continúa la app? |
| --- | --- | --- | --- |
| **Logic errors** | Negocio (`BusinessException`) | *Rollback*, *log*, mensaje claro al usuario | **Sí** (el usuario corrige) |
| **System errors** | Persistencia (`PersistenceException`), red, BD, disco | *Rollback*, *log*, mensaje claro al usuario | **No** (personal técnico) |
| **Programming errors** | Cualquier capa (`NullPointerException`, `IllegalArgumentException`, `IllegalStateException`) | Sin recuperación: limpiar recursos y propagar | **No** (se relanza en `catch (RuntimeException)` y el programador corrige el código) |

- **En presentación (p. 36):** el bloque `catch (RuntimeException rte)` imprime y **relanza** (`throw rte; // Quits the app`); el bloque `catch (Exception be)` solo imprime la `BusinessException` y permite continuar.

## 5. Errores frecuentes y distinciones críticas {#errores-frecuentes}

| Error frecuente | Corrección según la unidad | Apartado |
| --- | --- | --- |
| Hacer que `domain` importe `application` o `infrastructure` | `domain` no tiene dependencias hacia otras capas | [p. 14, 16](?u=repositorios-informacion%2Fjpa-arquitectura#organizacion-paquetes) |
| Declarar `update()` en `Repository<T>` | Solo `add`, `remove`, `findById` y consultas | [p. 23](?u=repositorios-informacion%2Fjpa-arquitectura#repositorios) |
| Invocar `Jpa.createEntityManager()` desde un repositorio | Los repositorios usan `Jpa.getManager()` | [p. 30–31](?u=repositorios-informacion%2Fjpa-arquitectura#centralizacion-transacciones) |
| Hacer `trx.rollback()` sin comprobar `trx.isActive()` | Proteger con `if (trx.isActive())` y cerrar con `if (mapper.isOpen())` | [p. 28](?u=repositorios-informacion%2Fjpa-arquitectura#centralizacion-transacciones) |
| Tragar una `RuntimeException` en presentación | Imprimir y relanzar `rte` para detener la aplicación | [p. 36](?u=repositorios-informacion%2Fjpa-arquitectura#gestion-errores) |
| Poner lógica de negocio en un DTO | Los DTO (o `record`) son solo contenedores de datos | [p. 21](?u=repositorios-informacion%2Fjpa-arquitectura#servicios-y-dtos) |
| Validar reglas de negocio con `ArgumentChecks` o nulos con `BusinessChecks` | `ArgumentChecks` en constructor; `BusinessChecks` en `execute()` | [p. 32](?u=repositorios-informacion%2Fjpa-arquitectura#centralizacion-transacciones) |

## 6. Límites y erratas detectadas en el PDF {#limites-y-erratas}

- **`nif` frente a `dni`:** p. 20 y 32 usan `nif`, mientras que p. 21 y 23 (`findByDni`) usan `dni`.
- **`AddMechanic` frente a `AddMechanicCommand`:** el snippet de p. 27 escribe `AddMechanic`, pero el UML de p. 27 y el código de p. 29 y 32 usan `AddMechanicCommand`.
- **Literal en p. 22 y 32:** `"Not all orders does exist"`.
- **Factorías en p. 18, 33 y 34:** `ServiceFactory.java` aparece en dos paquetes distintos entre capturas; en p. 33 figura `ComandExecutorFactory` y `BusinessCheck.java` (singular); en p. 34 aparecen `forClienteCrudService()`, `forClosingBreakdown()` y `forVehicleTypeCrudService()` parcialmente recortado.
- **Ortografía en p. 35 y 36:** `"ths errors"`, `"Technical staf"` y `"NullPointException"`.

## 7. Cómo abordar preguntas con afirmaciones combinadas (I, II, III, IV) {#afirmaciones-combinadas}

Evalúa cada afirmación (`V`/`F`) por separado usando las reglas de `unidad.md`, presta atención a los cuantificadores («todas correctas», «todas falsas», «exactamente una incorrecta», conjuntos exactos como «Solo I y III») y desconfía de inversiones sutiles (p. ej. intercambiar `getManager()` con `createEntityManager()`, `BusinessException` con `RuntimeException` o `Simple Factory` con `Abstract Factory`).

## Enlaces de estudio y práctica {#enlaces-estudio}

- **Apuntes completos:** [Arquitectura](?u=repositorios-informacion%2Fjpa-arquitectura)
- **Resumen:** [Arquitectura — resumen](?u=repositorios-informacion%2Fjpa-arquitectura&vista=resumen)
- **Cuestionarios de práctica:** [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-arquitectura--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-arquitectura--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-arquitectura--dificil)
- **PDF original:** [ES. Desarrollo de aplicaciones.pdf](ES.%20Desarrollo%20de%20aplicaciones.pdf)
