---
asignatura: Repositorios de Información
titulo: Introducción
resumen: Transición de CWS con JDBC a CWS con JPA, patrón Modelo de Dominio (DDD), persistencia de grafos de objetos, ORM y anticipo de la desadaptación objeto-relacional.
fuente: ES. Introducción.pdf
---

# Introducción

Esta primera unidad del bloque **JPA** explica el salto arquitectónico desde la variante **CWS/JDBC** (basada en *Transaction Script*, *Table Data Gateway* y JDBC directo) hacia la variante **CWS/JPA** (basada en arquitectura hexagonal, **Modelo de Dominio**, DDD táctico y mapeo objeto-relacional mediante un ORM). A partir de un escenario completo del taller CWS en memoria, el documento muestra por qué persistir un grafo de objetos en una base de datos relacional resulta intrusivo si se hace a mano y presenta los conceptos de **ORM** y **desadaptación de impedancias**.

[Abrir el documento original](ES.%20Introducci%C3%B3n.pdf).

::: cifras
18 | diapositivas originales
5 | fases en el ejemplo de taller en RAM
4 | bloques de requisitos para persistir un grafo de objetos
5 | ventajas principales de usar un ORM
:::

## Contenido {#contenido}

- [1. De CWS/JDBC a CWS/JPA: evolución arquitectónica](#evolucion-arquitectonica)
- [2. Por qué el patrón Modelo de Dominio y relaciones entre patrones](#modelo-dominio-y-relaciones)
- [3. Volviendo a la orientación a objetos: flujo de trabajo y grafo en RAM](#flujo-oo-grafo-ram)
- [4. Tensión entre OO y persistencia, Modelo de Dominio y DDD](#oo-persistencia-ddd)
- [5. Requisitos para persistir un grafo de objetos y el papel del ORM](#requisitos-persistencia-orm)
- [6. Paradigmas diferentes y desadaptación de impedancias](#paradigmas-desadaptacion)
- [Síntesis y referencias](#sintesis)

## 1. De CWS/JDBC a CWS/JPA: evolución arquitectónica {#evolucion-arquitectonica}

Las tres primeras diapositivas contrastan los patrones y roles de las dos variantes del proyecto **CWS** (`cws_services_jdbc` frente a `cws_services_jpa`). En la primera página, **Layers** y **Transaction Script** aparecen tachados con trazos rojos sobre el mapa de CWS/JDBC, destacando el cambio de paradigma hacia la arquitectura de CWS/JPA.

[Ver diapositivas 1–3](ES.%20Introducci%C3%B3n.pdf#page=1).

![Mapa de patrones por responsabilidad en CWS / JDBC con Layers y Transaction Script tachados](figuras/pagina-001-patrones-cws-jdbc.png)

*Figura 1. Patrones por responsabilidad en CWS / JDBC (página real 1). [Ver figura en el PDF](ES.%20Introducci%C3%B3n.pdf#page=1).*

En las páginas 2 y 3 se presenta el mapa de **CWS / JPA**, y en la página 3 se resaltan en amarillo las novedades principales respecto al enfoque JDBC. El propio diagrama señala dos notas importantes: cada caja representa un patrón o rol (una misma clase puede cumplir varios roles) y se parte del supuesto acordado de que **los mapeos y el registro de listeners están externalizados a XML**.

![Mapa de patrones por responsabilidad en CWS / JPA con las novedades resaltadas en amarillo](figuras/pagina-003-patrones-cws-jpa-novedades.png)

*Figura 2. Patrones por responsabilidad en CWS / JPA con novedades resaltadas (página real 3; vista sin resaltado en página 2). [Ver figura en el PDF](ES.%20Introducci%C3%B3n.pdf#page=3).*

| Dimensión | CWS / JDBC (`cws_services_jdbc`, p. 1) | CWS / JPA (`cws_services_jpa`, p. 2–3) |
| --- | --- | --- |
| **Organización de la aplicación** | `Service Layer` (`Layers` y `Transaction Script` aparecen tachados) | `Hexagonal / Ports & Adapters` (servicios como puertos de entrada; repositorios, consultas y ejecutor como puertos de salida; adaptadores JPA tras contratos), `Service Layer` y `Domain Model` |
| **Lógica de negocio** | Procedimental por operación (`InvoiceWorkorder`, `AddMechanic`, …) | Datos, comportamiento e invariantes en entidades y políticas (`Invoice`, `WorkOrder`, `PaymentMean`, …) |
| **Coordinación de servicios** | `Facade`, `Command`, `CommandExecutor` (commit/rollback sobre conexión compartida), `DTO`, `Assembler` (`records <-> DTO`, `ResultSet -> records`) | `Facade`, `Command`, `CommandExecutor` (`JpaCommandExecutor`, comandos dentro de una transacción), `DTO`, `Assembler` (`DtoAssembler`: entidades de dominio `->` DTO) |
| **Creación y localización de dependencias** | `Simple Factory` (`ServiceFactoryImpl`, `PersistenceFactoryImpl`, …) y `Registry` (factorías y `Connection` actual por hilo: `Factories`, `Jdbc`) | `Abstract Factory` (familias de implementaciones tras contratos: `ServiceFactory`, `PersistenceFactory`, `QueryFactory`, …) y `Registry` (factorías y `EntityManager` actual por hilo: `Factories`, `Jpa`) |
| **Acceso y datos de persistencia / Dominio** | `Table Data Gateway` (`MechanicGateway`, `WorkOrderGateway`, …) y `Persistent Record` (`MechanicRecord`, `InvoiceRecord`, …) | **DDD táctico**: `Entity` (identidad estable mediante `BaseEntity`), `Value Object` (`Money`, `Nif`, `FullName`, `Percentage`), `Aggregate` (`WorkOrder`, `Invoice`) y `Repository` (`MechanicRepository`, `MechanicJpaRepository`) |
| **Infraestructura / Proveedor** | API `JDBC` (`Connection`, `PreparedStatement`, `ResultSet`) | `Data Mapper / ORM` (`EntityManager`, `EclipseLink`, …) que mapea objetos a tablas y rastrea cambios en entidades gestionadas |
| **Soporte de pruebas** | No aparece en el mapa JDBC | `Builder` en `test_extended` (`InvoiceBuilder`, `ClientBuilder`, `WorkOrderBuilder`, …) |

::: aviso Nota sobre el supuesto XML del diagrama
El pie de las diapositivas 2 y 3 recoge explícitamente: *«Agreed assumption: mappings and listener registration externalized to XML»*. Además, la diapositiva 2 aparece fechada como `Reviewed 2026-10-02` y la 1 como `Reviewed 2026-10-05`.
:::

## 2. Por qué el patrón Modelo de Dominio y relaciones entre patrones {#modelo-dominio-y-relaciones}

La elección de **Domain Model** frente a enfoques más simples se justifica en la página 4 mediante la conocida gráfica de Martin Fowler (*Patterns of Enterprise Application Architecture*, p. 29, Figure 2.4).

[Ver diapositivas 4–5](ES.%20Introducci%C3%B3n.pdf#page=4).

![Gráfica de Martin Fowler comparando Transaction Script, Table Module y Domain Model según complejidad y esfuerzo](figuras/pagina-004-fowler-esfuerzo-complejidad.png)

*Figura 3. Relación entre complejidad de la lógica de dominio y esfuerzo de evolución para distintos estilos (página real 4; tomada de Martin Fowler, PoEAA, p. 29). [Ver figura en el PDF](ES.%20Introducci%C3%B3n.pdf#page=4).*

La interpretación que resalta la diapositiva (línea amarilla sobre `Domain Model`) es clara:

- **Cuando la lógica de dominio es sencilla**, *Transaction Script* y *Table Module* requieren menos esfuerzo inicial que *Domain Model*.
- **A medida que aumenta la complejidad**, el esfuerzo de evolución de *Transaction Script* y *Table Module* crece de forma pronunciada (exponencial en el esquema), mientras que *Domain Model* crece de manera mucho más controlada y acaba resultando la opción menos costosa.

En la página 5 se muestra cómo colaboran todos los patrones y roles dentro de **CWS / JPA**:

![Grafo de relaciones entre los patrones de CWS / JPA](figuras/pagina-005-relaciones-patrones-cws-jpa.png)

*Figura 4. Relaciones entre patrones en CWS / JPA (página real 5). [Ver figura en el PDF](ES.%20Introducci%C3%B3n.pdf#page=5).*

::: proceso
Hexagonal / Ports & Adapters → Service Layer (Facade) → CommandExecutor → Command → Repository → Data Mapper / ORM (EntityManager)
:::

Siguiendo las flechas clave de la figura 4:

- **Hexagonal / Ports & Adapters** expone las operaciones mediante la **Service Layer** (implementada como **Facade**) y aísla el **Domain Model** de la tecnología.
- La **Facade** envía comandos al **CommandExecutor**, que registra el contexto de persistencia en **Registry** y ejecuta cada **Command**.
- El **Command** obtiene sus dependencias desde **Registry**, invoca comportamiento en el **Domain Model**, accede a los objetos persistentes a través de **Repository** y transforma el resultado a **DTO** mediante **Assembler**.
- **Repository** ofrece acceso con estilo de colección a las **Entity**, obtiene el contexto de persistencia de **Registry** y se apoya en el **Data Mapper / ORM** (`EntityManager`, `EclipseLink`, …), que rastrea los cambios sobre las entidades.
- **Abstract Factory** crea las implementaciones de las fachadas de servicio y de los adaptadores de persistencia para los repositorios.
- El **Domain Model** se expresa mediante **Entity**, **Value Object** y **Aggregate** (que incluye su raíz y contiene entidades y tipos valor). **Builder** crea instancias de prueba del modelo de dominio.

## 3. Volviendo a la orientación a objetos: flujo de trabajo y grafo en RAM {#flujo-oo-grafo-ram}

Tras plantear la arquitectura, la unidad regresa a la programación orientada a objetos pura (p. 6–11) con un caso de uso completo del taller CWS. En la página 7 se presenta el código íntegro y en la página 8 se agrupa en cinco fases de negocio.

[Ver diapositivas 6–11](ES.%20Introducci%C3%B3n.pdf#page=6).

```java title="Flujo completo del taller CWS en orientación a objetos" origen="diapositivas 7–8"
// 1. Llega un nuevo cliente
Client client = new Client("1234567", "Manuel", ...);
Vehicle vehicle = new Vehicle("1241-CKJ", "seat", "almera");
Owns.link(client, vehicle);
Repo.add( client );
Repo.add( vehicle );

// 2. Se asigna la orden de trabajo
WorkOrder workOrder = new WorkOrder(vehicle, "Pre-revisión ITV");
Mechanic mecanic = Repo.findmechanic("Luis", "Pérez");
workOrder.assignMechanic( mecanic );
Repo.add( workorder );

// 3. El mecánico termina
Map<String, Integer> replacements = Map.of("DKJ.1244", 1 /*quantity*/);
workOrder.addIntervention(30 /*minutes*/, replacements);
workOrder.finished();

// 4. Facturación
Long number = Queries.getNextInvoiceNumber();
Invoice invoice = new Invoice( number, workOrder );
Repo.add( invoice );

// 5. Cuando el cliente recoge el vehículo: se registra un nuevo medio de pago y se realiza el pago
CreditCard visa = new CreditCard("visa", "1214-2154-2221", ...);
Pays.link(client, visa);
Repo.add( visa );

double amount = invoice.getAmount();
invoice.settle( Map.of( visa, amount ) );
```

::: aviso Erratas y diferencias detectadas en las diapositivas 7–10
En el código original de las páginas 7–8 y el diagrama de la página 10 aparecen varias pequeñas erratas o divergencias:

- `Mechanic mecanic` (falta la `h`) y `Repo.add( workorder )` (minúscula frente a la variable `workOrder`).
- En la página 7 y 8 aparece `Repo.findmechanic(...)` con `m` minúscula (en la transcripción de arriba se conserva la lectura exacta del identificador en la imagen: `findmechanic`).
- En la página 8 aparece una letra `V` suelta tras `Repo.add( vehicle );`.
- La página 9 está prácticamente en blanco (solo asoma el borde superior de dos cajas abajo; probablemente un paso de animación roto al exportar a PDF).
- El diagrama de la página 10 muestra el término mal escrito `acummulated = 100` en `:Cash` (en `:CreditCard` sí figura `accumulated = 100`).
- **Divergencia de valores entre el código (p. 7–8) y el diagrama (p. 10):** el código añade una intervención de `30` minutos, cantidad `1` de repuesto y paga el total con una única tarjeta `visa`; el diagrama refleja `minutes = 45`, `quantity = 2`, `amount = 200` y un pago dividido entre `:Cash` (`100`) y `:CreditCard` (`100`) mediante dos instancias de `:Charge`.
:::

La ejecución de ese estilo de código genera en memoria RAM una **red o grafo de objetos enlazados**:

![Diagrama UML de objetos en RAM del taller CWS](figuras/pagina-010-grafo-objetos-ram.png)

*Figura 5. Grafo de objetos en memoria RAM generado para el caso del taller CWS (página real 10). [Ver figura en el PDF](ES.%20Introducci%C3%B3n.pdf#page=10).*

La pregunta clave que cierra este bloque (p. 11) es directa: **el código anterior genera un grafo de objetos en RAM; ¿cómo darle persistencia?**

## 4. Tensión entre OO y persistencia, Modelo de Dominio y DDD {#oo-persistencia-ddd}

Las páginas 12–15 explican el conflicto de fondo y el objetivo que persigue la asignatura.

[Ver diapositivas 12–15](ES.%20Introducci%C3%B3n.pdf#page=12).

- **El problema (p. 12):** la orientación a objetos y la persistencia no encajan de forma natural. La persistencia manual es **muy intrusiva** y va en contra de un diseño orientado a objetos limpio.
- **Por qué mantener OO — patrón Modelo de Dominio (p. 13):**
  - Es limpio.
  - Es más fácil de entender.
  - Es más mantenible, y por tanto más barato.
  - Permite una traducción directa del modelo de dominio.
  - Encaja con **DDD** (*Diseño Dirigido por el Dominio*), enfoque recomendado (la diapositiva cita el libro *Domain-Driven Design: Tackling Complexity in the Heart of Software*, de Eric Evans).
- **Definición de DDD (p. 14):** enfoque de diseño de software con necesidades complejas mediante una **conexión profunda entre implementación, modelo de negocio y conceptos centrales** (citando Wikipedia: `https://en.wikipedia.org/wiki/Domain-driven_design`).
- **¿Por qué combinar OO con bases de datos relacionales? (p. 15):**
  1. Usar el paradigma OO desde el análisis hasta la implementación.
  2. Persistir grandes volúmenes de datos de forma eficiente.
  3. Realizar consultas eficientes.
  4. Atender a la realidad de las empresas, que utilizan mayoritariamente **bases de datos relacionales**.

## 5. Requisitos para persistir un grafo de objetos y el papel del ORM {#requisitos-persistencia-orm}

La página 16 enumera lo que exige persistir correctamente un grafo de objetos como el del taller CWS:

[Ver diapositivas 16–17](ES.%20Introducci%C3%B3n.pdf#page=16).

| Bloque de necesidad (p. 16) | Qué implica en la práctica |
| --- | --- |
| **Guardar el estado y sus relaciones** | Sustituir referencias en memoria por **identificadores persistentes** |
| **Reconstruir el grafo preservando la identidad** | Gestionar **referencias compartidas y ciclos** (por ejemplo, `Client`–`Vehicle`–`WorkOrder`–`Invoice`–`Charge`–`PaymentMean`–`Client`) |
| **Registrar altas, cambios y bajas pendientes** | Definir qué objetos guardar y cargar, y coordinar el guardado con una **Unit of Work** |
| **Separar la persistencia del dominio** | Minimizar la intrusión en las clases del modelo de dominio |

::: pregunta ¿Qué es una Unit of Work en el contexto de esta unidad?
Es el mecanismo que registra las altas, modificaciones y bajas pendientes sobre los objetos del grafo para coordinar su guardado conjunto en la base de datos. En el diagrama de CWS/JPA (p. 2–3 y 5), el ORM (`EntityManager`) rastrea los cambios de las entidades gestionadas dentro de una transacción ejecutada por `JpaCommandExecutor`.
:::

**Explicación didáctica:** en el grafo de la figura 5, el cliente `Manuel` aparece tanto al principio (`Client -> Vehicle`) como a través de los medios de pago (`Invoice -> Charge -> CreditCard -> Client`). Si no se preserva la identidad al reconstruir el grafo desde tablas, se crearían dos copias distintas del mismo cliente en memoria.

**Ejemplo didáctico:** en el código siguiente (puramente conceptual, sin introducir APIs externas) se contrasta la persistencia intrusiva que tendría que coordinar identificadores manualmente frente a la idea de trabajar con objetos del dominio y una unidad de trabajo/repositorio.

```java title="Comparación conceptual de intrusión" origen="ejemplo didáctico"
// Enfoque intrusivo: las clases de dominio conocerían IDs/SQL o tablas
// (dificulta mantener limpio el modelo OO)
// saveRow("TClients", client.getId(), ...);
// saveRow("TVehicles", vehicle.getId(), client.getId(), ...);

// Enfoque con Modelo de Dominio + Repository / ORM (según p. 7-8 y 16)
Client client = new Client("1234567", "Manuel", ...);
Vehicle vehicle = new Vehicle("1241-CKJ", "seat", "almera");
Owns.link(client, vehicle);
Repo.add(client);
Repo.add(vehicle);
// La Unit of Work / ORM coordina qué guardar y cómo traducir referencias a IDs.
```

La página 17 define entonces el **Mapeador objeto/relacional (ORM)** como la herramienta que proporciona **persistencia automática y transparente de objetos en bases de datos relacionales**, con bajo coste en rendimiento y mínima alteración del código.

**Ventajas del ORM señaladas en la página 17:**

1. Soporte para concurrencia.
2. Lenguajes de consulta.
3. Atiende a la realidad de las empresas (bases de datos relacionales).
4. Permite seguir programando y diseñando con orientación a objetos.
5. Evita escribir código JDBC repetitivo.

## 6. Paradigmas diferentes y desadaptación de impedancias {#paradigmas-desadaptacion}

La última diapositiva (p. 18) enlaza directamente con la siguiente unidad ([Desadaptación objeto-relacional](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional)) resumiendo por qué los dos mundos chocan.

[Ver diapositiva 18](ES.%20Introducci%C3%B3n.pdf#page=18).

| Aspecto | Mundo orientado a objetos (OO) | Mundo relacional |
| --- | --- | --- |
| **Estructura** | Los objetos se relacionan formando **grafos** (redes de objetos) | Datos organizados en **tablas** con integridad referencial |
| **Acceso a datos relacionados** | Navegación mediante **referencias** | **Uniones (`JOIN`)** entre tablas en lugar de navegación |
| **Fundamento formal** | **Sin modelo formal** único | Operaciones basadas en el **álgebra relacional** |
| **Resultado de consultas** | Grafos u objetos conectados | Siempre **conjuntos (tablas)** |

Este desajuste entre el paradigma orientado a objetos y el relacional recibe el nombre de **desadaptación de impedancias** (*impedance mismatch*).

## Síntesis y referencias {#sintesis}

- **CWS/JPA** sustituye el enfoque procedimental (*Transaction Script* + *Table Data Gateway* + JDBC) por **arquitectura hexagonal**, **Modelo de Dominio** (DDD táctico: entidades, tipos valor, agregados y repositorios), **Abstract Factory**, **Registry** (con `EntityManager` por hilo) y un **ORM** (`EntityManager`/EclipseLink).
- **Domain Model** compensa cuando la lógica de negocio es compleja, porque su esfuerzo de evolución crece mucho menos que el de *Transaction Script* o *Table Module*.
- Persistir un grafo de objetos exige sustituir referencias por IDs persistentes, preservar la identidad ante referencias compartidas y ciclos, coordinar altas/cambios/bajas mediante *Unit of Work* y separar la persistencia del dominio.
- El **ORM** automatiza de forma transparente esta traducción evitando código JDBC manual, aunque debe resolver la **desadaptación de impedancias** entre grafos OO y tablas relacionales.

::: pregunta ¿Qué patrones de CWS/JDBC siguen presentes (con adaptación) en CWS/JPA?
`Service Layer`, `Facade`, `Command`, `CommandExecutor`, `DTO`, `Assembler` y `Registry` continúan presentes como roles de coordinación y acceso. Cambian la organización global (`Hexagonal / Ports & Adapters` y `Domain Model`), la factoría (`Abstract Factory`), el acceso a datos (`Repository` en lugar de `Table Data Gateway`), el núcleo (`Entity`, `Value Object`, `Aggregate` en lugar de `Persistent Record` y `Transaction Script`) y el proveedor (`ORM / EntityManager` en lugar de `JDBC` directo).
:::

::: examen Claves rápidas de esta unidad
1. Distinguir qué patrones se mantienen y cuáles se incorporan entre CWS/JDBC (p. 1) y CWS/JPA (p. 2–3).
2. Interpretar la gráfica de Fowler (p. 4): cuándo compensa *Domain Model* frente a *Transaction Script* y *Table Module*.
3. Enumerar los 4 requisitos para persistir un grafo de objetos (p. 16) y las diferencias entre mundo OO y mundo relacional (p. 18).
:::

**Enlaces al PDF original y referencias citadas:**

- [Patrones CWS/JDBC vs CWS/JPA](ES.%20Introducci%C3%B3n.pdf#page=1) · [Relaciones entre patrones](ES.%20Introducci%C3%B3n.pdf#page=5) · [Flujo OO y grafo en RAM](ES.%20Introducci%C3%B3n.pdf#page=7) · [Requisitos de persistencia](ES.%20Introducci%C3%B3n.pdf#page=16) · [ORM](ES.%20Introducci%C3%B3n.pdf#page=17) · [Desadaptación de impedancias](ES.%20Introducci%C3%B3n.pdf#page=18).
- Martin Fowler, *Patterns of Enterprise Application Architecture* (p. 29): [martinfowler.com/eaaCatalog/](https://martinfowler.com/eaaCatalog/) (citado en p. 4).
- Eric Evans, *Domain-Driven Design: Tackling Complexity in the Heart of Software* (portada en p. 13) y [Wikipedia — Domain-driven design](https://en.wikipedia.org/wiki/Domain-driven_design) (citado en p. 14).

### Cobertura y notas de revisión

- **Páginas analizadas:** 1–18 (100 % del PDF `ES. Introducción.pdf`).
- **Figuras extraídas en `figuras/`:** 5 (`pagina-001-patrones-cws-jdbc.png`, `pagina-003-patrones-cws-jpa-novedades.png`, `pagina-004-fowler-esfuerzo-complejidad.png`, `pagina-005-relaciones-patrones-cws-jpa.png`, `pagina-010-grafo-objetos-ram.png`). No se extrajeron la portada del libro de p. 13, la diapositiva casi vacía de p. 9 ni las capturas de código de p. 7–8 (transcritas directamente).
- **Ejemplos originales conservados:** flujo Java del taller CWS (p. 7–8) y diagrama de objetos (p. 10).
- **Ejemplos didácticos añadidos:** 1 bloque breve comparando persistencia intrusiva frente a *Unit of Work* / repositorio en la sección 5.
- **Erratas y límites detectados:** `mecanic`, `findmechanic`, `workorder`, `V` suelta (p. 7–8), p. 9 casi en blanco, `acummulated` (p. 10) y divergencia de datos entre el código de p. 7–8 y el diagrama de p. 10.
