---
bloque: 02-jpa
unidad: 01-introduccion
id_unidad: jpa-introduccion
fuente_pdf: ES. Introducción.pdf
paginas_revisadas: 1-18
estado: Activa
cargar_cuando: iniciar o revisar la arquitectura global de cws_services_jpa, elegir entre Domain Model y Transaction Script, definir puertos/adaptadores, factorías abstractas, Registry de EntityManager, repositorios o externalización XML de mapeos
---

# Reglas de código — Introducción a JPA

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Fijar las decisiones arquitectónicas de alto nivel de la variante **CWS / JPA** (`cws_services_jpa`) frente a **CWS / JDBC**, y el principio de separación entre el modelo de dominio orientado a objetos y la persistencia ORM.
- **Reglas críticas (máxima prioridad):**
  - `JPA-U01-MUST-01`: Estructurar CWS/JPA con **Hexagonal / Ports & Adapters**, `Service Layer` y **Domain Model**.
  - `JPA-U01-MUST-02`: Modelar el negocio con **DDD táctico** (entidades con `BaseEntity`, tipos valor, agregados) en lugar de lógica procedimental.
  - `JPA-U01-MUST-03` y `JPA-U01-MUST-04`: Acceder a entidades mediante `Repository` sobre ORM/`EntityManager`, creando familias con `Abstract Factory` y registrando el `EntityManager` actual por hilo en `Registry`.
  - `JPA-U01-NO-01` y `JPA-U01-NO-02`: Prohibido usar `Transaction Script` + `Table Data Gateway` + JDBC directo como organización de CWS/JPA, y prohibido contaminar las clases de dominio con código intrusivo de persistencia.
- **Dependencias con otras fichas:** Unidad panorámica del Bloque 02; sus reglas se concretan en [02-desadaptacion-objeto-relacional.md](02-desadaptacion-objeto-relacional.md) y [03-modelo-de-dominio-a-java.md](03-modelo-de-dominio-a-java.md) (y futuras fichas `04`–`07`).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JPA-U01-MUST-01` | Organizar la variante `cws_services_jpa` bajo **Hexagonal / Ports & Adapters**: los servicios actúan como puertos de entrada; los repositorios, consultas y el ejecutor de comandos actúan como puertos de salida con adaptadores JPA tras contratos. | Arquitectura global | Comprobar que las interfaces de servicio, repositorio y consulta desacoplan al núcleo de la tecnología JPA. | `PDF p. 2-3, 5`, `unidad.md#evolucion-arquitectonica` |
| `JPA-U01-MUST-02` | Implementar la lógica de negocio con el patrón **Domain Model** y **DDD táctico**: datos, comportamiento e invariantes en entidades (`BaseEntity`), tipos valor (microtipos con validación e igualdad por valor) y agregados cuya raíz controla cambios y ciclo de vida. | Modelo de dominio | Verificar que reglas de negocio e invariantes residen en entidades/políticas y agregados, no en scripts procedimentales. | `PDF p. 2-3, 13-14`, `unidad.md#oo-persistencia-ddd` |
| `JPA-U01-MUST-03` | Acceder a las entidades persistentes a través de puertos **`Repository`** (estilo colección) respaldados por adaptadores JPA sobre el **Data Mapper / ORM** (`EntityManager`, `EclipseLink`, …). | Capa de persistencia | Comprobar que los comandos invocan `*Repository` y no manipulan JDBC ni SQL directo. | `PDF p. 2-3, 5, 17`, `unidad.md#modelo-dominio-y-relaciones` |
| `JPA-U01-MUST-04` | Centralizar la creación de familias de implementaciones con **`Abstract Factory`** (`ServiceFactory`, `PersistenceFactory`, `QueryFactory`) y almacenar factorías configuradas y el **`EntityManager` actual por hilo** en un **`Registry`** (`Factories`, `Jpa`). | Factorías y contexto | Verificar que el comando obtiene dependencias y el `EntityManager` desde `Registry`/`Abstract Factory`. | `PDF p. 2-3, 5`, `unidad.md#evolucion-arquitectonica` |
| `JPA-U01-MUST-05` | Separar la persistencia de las clases de dominio minimizando la intrusión, preservando la identidad ante referencias compartidas y ciclos y coordinando altas, cambios y bajas mediante una **Unit of Work** / transacción ejecutada por `CommandExecutor` (`JpaCommandExecutor`). | Dominio y transacciones | Revisar que las entidades no contienen lógica CRUD/SQL ni gestión manual de claves ajenas o transacciones. | `PDF p. 2-3, 12, 16`, `unidad.md#requisitos-persistencia-orm` |
| `JPA-U01-MUST-06` | Externalizar los mapeos ORM y el registro de *listeners* a **XML**, según el supuesto acordado explícito del mapa `cws_services_jpa`. | Configuración ORM | Comprobar que mapeos y registro de *listeners* siguen la externalización a XML acordada. | `PDF p. 2-3`, `unidad.md#evolucion-arquitectonica` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JPA-U01-CONV-01` | Mantener la nomenclatura de roles y componentes mostrada en el mapa CWS/JPA. | `MechanicCrudService`, `MechanicCrudServiceImpl`, `AddMechanic`, `JpaCommandExecutor`, `MechanicDto`, `DtoAssembler`, `ServiceFactory`, `PersistenceFactory`, `QueryFactory`, `Factories`, `Jpa`, `BaseEntity`, `MechanicRepository`, `MechanicJpaRepository` | Todo el proyecto | `PDF p. 2-3`, `unidad.md#evolucion-arquitectonica` |
| `JPA-U01-CONV-02` | Nombrar constructores de prueba del modelo de dominio como `*Builder` y ubicarlos como soporte de test en `test_extended`. | `InvoiceBuilder`, `ClientBuilder`, `WorkOrderBuilder` | Tests (`test_extended`) | `PDF p. 2-3, 5`, `unidad.md#evolucion-arquitectonica` |
| `JPA-U01-CONV-03` | Exponer y devolver **`DTO`** en la frontera de la `Service Layer`, convirtiendo desde entidades de dominio con un rol `Assembler` (`DtoAssembler`). | `DtoAssembler` convierte entidades `->` `MechanicDto` / `InvoiceDto` | Frontera `service` | `PDF p. 2-3, 5`, `unidad.md#modelo-dominio-y-relaciones` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JPA-U01-NO-01` | Usar `Transaction Script`, `Table Data Gateway`, `Persistent Record` o acceso `JDBC` directo (`Connection`, `PreparedStatement`, `ResultSet`) como arquitectura de `cws_services_jpa`. | El mapa p. 1 tacha `Layers` y `Transaction Script` y p. 2–3, 17 sustituyen el acceso JDBC directo por `Domain Model`, `Repository` y `Data Mapper / ORM`. | Aplicar `Domain Model` (DDD táctico), `Repository` y `EntityManager` (ORM). | `PDF p. 1-3, 17`, `unidad.md#evolucion-arquitectonica` |
| `JPA-U01-NO-02` | Incrustar código intrusivo de persistencia (gestión manual de IDs persistentes, SQL, guardado de tablas o transacciones) dentro de las clases de dominio. | La persistencia intrusiva va en contra de un diseño OO limpio y rompe la separación dominio/persistencia. | Mantener las clases de dominio centradas en negocio e invariantes y delegar persistencia en `Repository` + ORM. | `PDF p. 12, 16`, `unidad.md#oo-persistencia-ddd` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### `JPA-U01-NO-01` y `JPA-U01-NO-02` — Persistencia intrusiva / procedimental frente a Dominio + Repository

**PROHIBIDO (MAL):**

```java
// Enfoque JDBC / Transaction Script dentro de cws_services_jpa
public void addClientAndVehicle(String dni, String plate) {
    // Manipula Connection, PreparedStatement y Persistent Records manualmente
    // o mete sentencias SQL / guardado de filas dentro de Client o Vehicle
}
```

**OBLIGATORIO (BIEN):**

```java
// Enfoque Domain Model + Repository (adaptado de PDF p. 7-8)
Client client = new Client("1234567", "Manuel", ...);
Vehicle vehicle = new Vehicle("1241-CKJ", "seat", "almera");
Owns.link(client, vehicle);
Repo.add(client);
Repo.add(vehicle);
// La transacción / Unit of Work se coordina desde JpaCommandExecutor + ORM
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JPA-U01-IF-01` | La lógica de dominio de una aplicación es compleja (como CWS con reglas, invariantes y entidades interrelacionadas). | Usar **Domain Model** en lugar de *Transaction Script* o *Table Module*, dado que su esfuerzo de evolución escala mejor según la curva de Fowler. | `PDF p. 4`, `unidad.md#modelo-dominio-y-relaciones` |

## 6. Contratos técnicos exactos

- **Arquitectura y capas (mapa p. 2–3 y 5):**
  - **Hexagonal / Ports & Adapters:** servicios = puertos de entrada; repositorios, consultas y ejecutor = puertos de salida; adaptadores JPA tras contratos.
  - **Service Layer:** implementada como `Facade` que envía `Command` al `CommandExecutor` (`JpaCommandExecutor`).
  - **Domain Model / Tactical DDD:** `Entity` (`BaseEntity`), `Value Object` (`Money`, `Nif`, `FullName`, `Percentage`), `Aggregate` (`WorkOrder` con `Intervention`/`Substitution`; `Invoice` con `Charge`) y `Repository` (`MechanicRepository`, `MechanicJpaRepository`).
  - **Dependencias:** `Abstract Factory` (`ServiceFactory`, `PersistenceFactory`, `QueryFactory`) + `Registry` (`Factories`, `Jpa` con `EntityManager` actual por hilo).
  - **Proveedor ORM:** `Data Mapper / ORM` (`EntityManager`, `EclipseLink`, …).
  - **Pruebas:** `Builder` en `test_extended`.
- **Dependencias permitidas (grafo p. 5):**
  - `Facade` → `CommandExecutor` y `Command`.
  - `CommandExecutor` → `Registry` (registra el contexto de persistencia) y ejecuta `Command`.
  - `Command` → `Registry`, `Domain Model`, `Repository`, `Assembler`.
  - `Repository` → `Registry` (obtiene contexto), `Data Mapper / ORM` y `Entity`.
  - `Assembler` → `Domain Model` → `DTO`.
  - `Abstract Factory` → implementaciones de `Facade` y adaptadores de `Repository`.
- **Dependencias prohibidas:**
  - `Domain Model` ─X→ `Data Mapper / ORM`, `JDBC`, SQL ni infraestructura de persistencia.
  - `cws_services_jpa` ─X→ `Transaction Script`, `Table Data Gateway`, `Persistent Record` (corresponden a `cws_services_jdbc`).
- **Anotaciones / configuración XML / propiedades:** mapeos y registro de *listeners* externalizados a **XML** (supuesto acordado del mapa p. 2–3).

## 7. Excepciones, transacciones y ciclo de vida

- **Delimitación de transacciones:** `JpaCommandExecutor` ejecuta cada `Command` dentro de una transacción y registra el contexto de persistencia (`EntityManager` por hilo) en `Registry`.
- **Ciclo de vida:** el proveedor ORM (`EntityManager`) rastrea los cambios sobre las entidades gestionadas y coordina el guardado como una *Unit of Work*.
- **Excepciones:** esta unidad introductoria no detalla contratos de excepciones; se cubrirán en unidades posteriores del bloque.

## 8. Límites, erratas y ambigüedades de la fuente

- **Unidad panorámica:** esta ficha **no** fija firmas detalladas de `EntityManager`, mapeo XML ni JPQL (pendientes de las unidades `04`–`07`).
- **Erratas en PDF p. 7–10:** `mecanic`, `findmechanic`, `workorder` en minúscula, carácter `V` suelto (p. 8), p. 9 casi en blanco, `acummulated` (p. 10) y divergencia de datos entre el código de p. 7–8 (`30` min, cantidad `1`, solo tarjeta) y el diagrama de p. 10 (`45` min, cantidad `2`, pago dividido `Cash`/`CreditCard`).
- **Supuesto XML:** la nota *«Agreed assumption: mappings and listener registration externalized to XML»* refleja el acuerdo del diagrama de p. 2–3; comprobar en unidades posteriores si alguna práctica o mapeo específico varía.

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JPA-U01-MUST-01`: ¿`cws_services_jpa` está organizado como Hexagonal / Ports & Adapters con servicios como puertos de entrada y repositorios/consultas/ejecutor como puertos de salida?
- [ ] `PASS / FAIL` — `JPA-U01-MUST-02`: ¿La lógica de negocio e invariantes viven en el Domain Model (entidades, tipos valor, agregados)?
- [ ] `PASS / FAIL` — `JPA-U01-MUST-03`: ¿El acceso a entidades persistentes pasa por `Repository` respaldado por adaptadores JPA/`EntityManager`?
- [ ] `PASS / FAIL` — `JPA-U01-MUST-04`: ¿Se usan `Abstract Factory` y `Registry` con el `EntityManager` actual por hilo?
- [ ] `PASS / FAIL` — `JPA-U01-MUST-05`: ¿La persistencia está separada de las clases de dominio y coordinada mediante Unit of Work / `JpaCommandExecutor`?
- [ ] `PASS / FAIL` — `JPA-U01-MUST-06`: ¿Los mapeos ORM y el registro de *listeners* están externalizados a XML?
- [ ] `PASS / FAIL` — `JPA-U01-CONV-01`: ¿Los nombres siguen las convenciones del mapa CWS/JPA (`*Repository`, `*JpaRepository`, `JpaCommandExecutor`, `DtoAssembler`, `BaseEntity`, etc.)?
- [ ] `PASS / FAIL` — `JPA-U01-CONV-02`: ¿Los apoyos de prueba de dominio usan el patrón `Builder` (`*Builder`) en `test_extended`?
- [ ] `PASS / FAIL` — `JPA-U01-CONV-03`: ¿La frontera de `Service Layer` intercambia `DTO` convertidos por `Assembler` (`DtoAssembler`)?
- [ ] `PASS / FAIL` — `JPA-U01-NO-01`: ¿Ausencia de `Transaction Script`, `Table Data Gateway`, `Persistent Record` o JDBC directo en `cws_services_jpa`?
- [ ] `PASS / FAIL` — `JPA-U01-NO-02`: ¿Ausencia de código intrusivo de persistencia dentro de las clases del modelo de dominio?
- [ ] `PASS / FAIL` — `JPA-U01-IF-01`: (O `N/A`) Si la lógica de dominio es compleja, ¿se emplea `Domain Model` en lugar de `Transaction Script` o `Table Module`?
