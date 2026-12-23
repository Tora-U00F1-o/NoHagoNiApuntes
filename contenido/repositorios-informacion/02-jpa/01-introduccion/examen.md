---
asignatura: Repositorios de Información
titulo: Introducción — claves de examen
resumen: Qué dominar, distinguir, aplicar y evitar en Introducción, con reglas clave, errores frecuentes y enlaces a los apuntes y test.
fuente: ES. Introducción.pdf
---

# Introducción — claves de examen

Esta guía complementa al [resumen](?u=repositorios-informacion%2Fjpa-introduccion&vista=resumen) y a los [apuntes completos](?u=repositorios-informacion%2Fjpa-introduccion) de la unidad **Introducción**. No sustituye la lectura ni enumera supuestas preguntas concretas: ordena qué conviene **saber**, **distinguir**, **aplicar**, **interpretar en diagramas y código** y **evitar** al resolver ejercicios de teoría y test.

## 1. Evolución arquitectónica: CWS/JDBC frente a CWS/JPA {#claves-evolucion}

Ampliación en los apuntes: [1. De CWS/JDBC a CWS/JPA](?u=repositorios-informacion%2Fjpa-introduccion#evolucion-arquitectonica).

- **Qué saber:**
  - Las diapositivas 1–3 comparan los patrones y roles de `cws_services_jdbc` y `cws_services_jpa`. En el mapa de CWS/JDBC (p. 1), `Layers` y `Transaction Script` aparecen tachados con trazos rojos.
  - En el mapa de CWS/JPA (p. 3), las **novedades resaltadas en amarillo** respecto a JDBC son: `Hexagonal / Ports & Adapters`, `Domain Model`, `Abstract Factory`, el bloque de **DDD táctico** (`Entity`, `Value Object`, `Aggregate`, `Repository`) y `Data Mapper / ORM`.
  - **Roles que continúan presentes (adaptados):** `Service Layer`, `Facade`, `Command`, `CommandExecutor`, `DTO`, `Assembler` y `Registry`.
  - **Nota clave de los dos mapas:** cada caja representa un **patrón o rol**, y **una misma clase puede cumplir varios roles**. En CWS/JPA se añade la caja `Builder` en `test_extended` (`InvoiceBuilder`, `ClientBuilder`, `WorkOrderBuilder`, …) como soporte de pruebas, que no figuraba en el mapa JDBC.
- **Qué distinguir:**
  - `Simple Factory` (CWS/JDBC: centraliza la creación de implementaciones concretas como `ServiceFactoryImpl`, `PersistenceFactoryImpl`) frente a `Abstract Factory` (CWS/JPA: familias de implementaciones tras contratos como `ServiceFactory`, `PersistenceFactory`, `QueryFactory`).
  - `Registry` en JDBC (almacena factorías y la `Connection` actual por hilo: `Factories`, `Jdbc`) frente a `Registry` en JPA (almacena factorías y el `EntityManager` actual por hilo: `Factories`, `Jpa`).
  - `Assembler` en JDBC (`records <-> DTO` y `ResultSet -> records`, p. ej. `MechanicDtoAssembler`, `MechanicRecordAssembler`) frente a `Assembler` en JPA (`entidades de dominio -> DTO`, p. ej. `DtoAssembler`).
  - `Table Data Gateway` + `Persistent Record` (CWS/JDBC: acceso SQL por tabla y filas con IDs de referencia) frente a `Repository` + `Entity` / `Value Object` / `Aggregate` (CWS/JPA: acceso estilo colección e identidad estable mediante `BaseEntity`).
  - `Persistent Record` se define explícitamente en el mapa de p. 1 como un **caso de DTO** para datos de persistencia, no como una entidad de dominio con comportamiento.
- **Cómo interpretar los diagramas de las páginas 1 y 3:**
  - En `Hexagonal / Ports & Adapters`, los **servicios** son **puertos de entrada** (`MechanicCrudService`) y los **repositorios**, **consultas** y el **ejecutor** son **puertos de salida** con adaptadores JPA tras contratos (`MechanicRepository`, `MechanicJpaRepository`).
  - En ambos diagramas, `CommandExecutor` y `Assembler` son roles de implementación (en p. 1 también `Persistent Record` y `JDBC` se clasifican como roles de implementación o datos).
  - En DDD táctico: `Entity` mantiene continuidad de identidad a pesar de cambios en sus datos (`BaseEntity`: `Mechanic`, `WorkOrder`, `Invoice`); `Value Object` agrupa microtipos con igualdad por valor y validación (`Money`, `Nif`, `FullName`, `Percentage`); `Aggregate` tiene una raíz que controla los cambios y el ciclo de vida (`WorkOrder` con `Intervention` y `Substitution`; `Invoice` con `Charge`).

::: examen Regla rápida de contraste JDBC vs JPA
No respondas que «todo cambia» ni que «solo cambia la base de datos»: la infraestructura pasa de `JDBC` (`Connection`, `PreparedStatement`, `ResultSet`) a `Data Mapper / ORM` (`EntityManager`, `EclipseLink`, …), el núcleo pasa de lógica procedimental y `Persistent Record` a `Domain Model` con DDD táctico, pero `Service Layer`, `Facade`, `Command`, `CommandExecutor`, `DTO`, `Assembler` y `Registry` **permanecen** como roles adaptados.
:::

## 2. Gráfica de Fowler y grafo de relaciones entre patrones {#claves-fowler-relaciones}

Ampliación en los apuntes: [2. Por qué el patrón Modelo de Dominio y relaciones entre patrones](?u=repositorios-informacion%2Fjpa-introduccion#modelo-dominio-y-relaciones).

- **Qué saber:**
  - La figura 3 (p. 4, tomada de Martin Fowler, *Patterns of Enterprise Application Architecture*, p. 29, Figure 2.4) relaciona en el eje horizontal la **complejidad de la lógica de dominio** (*Complexity of Domain Logic*) y en el vertical el **esfuerzo de evolución/mejora** (*Effort to Enhance*).
  - Compara tres estilos: `Transaction Script`, `Table Module` y `Domain Model` (resaltado en amarillo).
  - La figura 4 (p. 5) describe las dependencias exactas entre los patrones de CWS/JPA.
- **Qué regla aplicar al leer la gráfica de Fowler:**
  - **Baja complejidad:** `Transaction Script` y `Table Module` arrancan con menos esfuerzo inicial que `Domain Model` (en la propia figura, `Table Module` parte ligeramente por debajo de `Transaction Script`, y ambos muy por debajo de `Domain Model`).
  - **Alta complejidad:** el esfuerzo de evolución de `Transaction Script` sube primero de forma muy pronunciada y cruza antes a `Domain Model`; `Table Module` también acaba disparándose y cruza después a `Domain Model`; `Domain Model` crece de manera más contenida y resulta la opción **menos costosa** cuando la complejidad es elevada.
  - Por tanto, **es falso** afirmar que `Domain Model` sea siempre la opción más barata o que `Transaction Script` resulte mejor cuanto más compleja sea la lógica.
- **Cómo interpretar las flechas de la figura 4 (p. 5):**
  - **Flujo principal:** `Hexagonal / Ports & Adapters` expone operaciones mediante `Service Layer` (implementada como `Facade`), que envía comandos a `CommandExecutor` y delega la implementación de la operación a `Command`.
  - **Quién registra frente a quién obtiene el contexto de persistencia:** `CommandExecutor` **registra** el contexto de persistencia en `Registry` (`registers the persistence context through`); `Command` **obtiene dependencias** de `Registry` (`obtains dependencies through`); `Repository` **obtiene el contexto de persistencia** de `Registry` (`obtains the persistence context from`).
  - **Responsabilidades de `Abstract Factory`:** crea implementaciones de `Facade`, crea adaptadores de persistencia para `Repository` y proporciona acceso a `Registry`.
  - **Responsabilidades de `Command`:** invoca comportamiento en `Domain Model`, accede a objetos persistentes a través de `Repository`, obtiene DTO de salida mediante `Assembler` (que lee datos del `Domain Model` y produce `DTO`) y toma dependencias de `Registry`.
  - **Relación con el ORM:** `Repository` da acceso estilo colección a `Entity` y se apoya en `Data Mapper / ORM` (`EntityManager`, `EclipseLink`, …), que rastrea los cambios sobre `Entity`.
  - **Expresión del modelo:** `Domain Model` se expresa mediante `Entity`, `Value Object` y `Aggregate` (que incluye su raíz y contiene entidades y tipos valor). `Builder` crea instancias de prueba del `Domain Model`.

::: aviso No confundas las responsabilidades de `Facade` y `Command`
Según la figura 4 (p. 5), la `Facade` **no** invoca directamente al `Repository` ni al `Data Mapper / ORM`, ni convierte entidades con `Assembler`: envía comandos al `CommandExecutor` y delega la implementación en `Command`. Es `Command` quien coordina `Domain Model`, `Repository` y `Assembler`.
:::

## 3. Flujo OO del taller CWS y grafo de objetos en RAM {#claves-grafo-ram}

Ampliación en los apuntes: [3. Volviendo a la orientación a objetos: flujo de trabajo y grafo en RAM](?u=repositorios-informacion%2Fjpa-introduccion#flujo-oo-grafo-ram).

- **Qué saber:**
  - El caso de uso del taller (p. 7–8) se divide en **5 fases**: (1) llega un nuevo cliente (`Client`, `Vehicle`, `Owns.link`, `Repo.add`), (2) se asigna la orden de trabajo (`WorkOrder`, búsqueda de `Mechanic`, `assignMechanic`, `Repo.add`), (3) el mecánico termina (`addIntervention` con repuestos, `finished()`), (4) facturación (`Queries.getNextInvoiceNumber()`, `new Invoice(number, workOrder)`, `Repo.add`) y (5) recogida y pago (`CreditCard`, `Pays.link`, `Repo.add`, `invoice.getAmount()`, `invoice.settle(...)`).
  - La ejecución genera en RAM una **red o grafo de objetos enlazados** (p. 10), donde todas las cajas del diagrama llevan el estereotipo `«entity»`.
- **Cómo interpretar el grafo de objetos (figura 5, p. 10):**
  - El grafo contiene **múltiples referencias compartidas y ciclos**, no es un árbol simple:
    - Ciclo largo de pago 1: `:Client` — `:Vehicle` — `:WorkOrder` — `:Invoice` — `:Charge` — `:Cash` — `:Client`.
    - Ciclo largo de pago 2: `:Client` — `:Vehicle` — `:WorkOrder` — `:Invoice` — `:Charge` — `:CreditCard` — `:Client`.
    - Ciclo corto en triángulo: `:WorkOrder` — `:Mechanic` — `:Intervention` — `:WorkOrder`.
    - Cadena de repuestos desde la intervención: `:Intervention` — `:Substitution` — `:SparePart`.
  - En el diagrama, `:WorkOrder` aparece con `status = FACTURADA` y `:Invoice` con `status = ABONADA`.
  - La pregunta que abre el resto de la unidad (p. 11) es directa: **ese código produce un grafo de objetos en RAM; ¿cómo darle persistencia?**
- **Qué distinguir en los datos de las diapositivas 7–8 frente a la 10:**
  - **Código (p. 7–8):** `addIntervention(30, replacements)` con `quantity = 1` de `"DKJ.1244"` y pago único con tarjeta `visa` por el importe total (`invoice.settle(Map.of(visa, amount))`).
  - **Diagrama (p. 10):** `minutes = 45` (`date = 12/12/2018`), `quantity = 2` (`SparePart` con `price = 120`, `code = DKJ.1244`), `Invoice` con `amount = 200` y pago dividido en **dos** instancias de `:Charge` (`amount = 100` cada una): una vinculada a `:Cash` y otra a `:CreditCard`.

## 4. Tensión entre OO y persistencia, Modelo de Dominio y DDD {#claves-oo-ddd}

Ampliación en los apuntes: [4. Tensión entre OO y persistencia, Modelo de Dominio y DDD](?u=repositorios-informacion%2Fjpa-introduccion#oo-persistencia-ddd).

- **Qué saber:**
  - **El problema (p. 12):** orientación a objetos y persistencia no encajan de forma natural; la persistencia manual es **muy intrusiva** y va contra un diseño OO limpio.
  - **5 razones para mantener OO / patrón Modelo de Dominio (p. 13):** es limpio, más fácil de entender, más mantenible (y por tanto más barato), permite traducción directa del modelo de dominio y encaja con **DDD** (citando el libro de Eric Evans, *Domain-Driven Design: Tackling Complexity in the Heart of Software*).
  - **Definición de DDD (p. 14):** enfoque de diseño de software con necesidades complejas mediante una **conexión profunda entre implementación, modelo de negocio y conceptos centrales** (citando Wikipedia).
  - **4 razones para combinar OO con bases de datos relacionales (p. 15):** (1) usar el paradigma OO desde el análisis hasta la implementación, (2) persistir grandes volúmenes de datos de forma eficiente, (3) realizar consultas eficientes y (4) atender a la realidad empresarial, que usa mayoritariamente bases de datos relacionales.
- **Qué distinguir:**
  - No confundas los **motivos para usar el patrón Modelo de Dominio** (limpieza, comprensión, mantenibilidad/coste, traducción directa, encaje con DDD) con los **motivos para combinar OO y BD relacionales** (continuidad del paradigma, grandes volúmenes, consultas eficientes, realidad empresarial) ni con las **ventajas específicas del ORM** (sección siguiente).

## 5. Requisitos para persistir grafos de objetos y papel del ORM {#claves-requisitos-orm}

Ampliación en los apuntes: [5. Requisitos para persistir un grafo de objetos y el papel del ORM](?u=repositorios-informacion%2Fjpa-introduccion#requisitos-persistencia-orm).

- **Qué saber:**
  - Los **4 bloques de necesidades** para persistir un grafo de objetos (p. 16):
    1. **Guardar el estado y sus relaciones:** sustituir referencias en memoria por **identificadores persistentes**.
    2. **Reconstruir el grafo preservando la identidad:** gestionar **referencias compartidas y ciclos**.
    3. **Registrar altas, cambios y bajas pendientes:** decidir qué guardar/cargar y coordinar el guardado con una **Unit of Work**.
    4. **Separar la persistencia del dominio:** minimizar la intrusión en las clases del modelo de dominio.
  - **Unit of Work:** mecanismo que registra altas, modificaciones y bajas pendientes sobre los objetos del grafo para coordinar su guardado conjunto en la base de datos. En CWS/JPA (p. 2–3 y 5), el ORM (`EntityManager`) rastrea los cambios de las entidades gestionadas dentro de una transacción ejecutada por `JpaCommandExecutor`.
  - **Definición de ORM (p. 17):** herramienta que proporciona **persistencia automática y transparente de objetos en bases de datos relacionales**, con bajo coste en rendimiento y mínima alteración del código.
  - **5 ventajas del ORM (p. 17):** (1) soporte para concurrencia, (2) lenguajes de consulta, (3) atiende a la realidad de las empresas (BD relacionales), (4) permite seguir programando y diseñando con OO y (5) evita escribir código JDBC repetitivo.
- **Qué regla aplicar (identidad y ciclos):**
  - En el grafo del taller, `Manuel` (`Client`) es alcanzable tanto por `Client -> Vehicle` como por `Invoice -> Charge -> CreditCard/Cash -> Client`. Si al reconstruir desde tablas **no** se preserva la identidad, se crearán **varias instancias distintas en RAM** para el mismo cliente, rompiendo la consistencia del grafo.
- **Cómo interpretar el ejemplo didáctico de la sección 5:**
  - El fragmento contrasta llamadas intrusivas tipo `saveRow("TClients", client.getId(), ...)` (donde el dominio tendría que conocer tablas, IDs o SQL) frente al estilo del dominio con `Owns.link` y `Repo.add`, dejando que la `Unit of Work` / ORM traduzca referencias a IDs y coordine el guardado. Es un ejemplo **puramente conceptual** (no una API concreta de JPA).

::: examen Matiz importante sobre el ORM
El material define el ORM con **bajo coste en rendimiento** y **mínima alteración del código**, no con coste nulo ni cero configuración: en CWS/JPA (p. 2–3) existe incluso un supuesto explícito de mapeos y registro de listeners externalizados a XML.
:::

## 6. Paradigmas diferentes y desadaptación de impedancias {#claves-desadaptacion}

Ampliación en los apuntes: [6. Paradigmas diferentes y desadaptación de impedancias](?u=repositorios-informacion%2Fjpa-introduccion#paradigmas-desadaptacion).

- **Qué saber y distinguir (los 4 ejes de la p. 18):**

| Aspecto | Mundo orientado a objetos (OO) | Mundo relacional |
| --- | --- | --- |
| **Estructura** | Grafos (redes de objetos) | Tablas con integridad referencial |
| **Acceso a datos relacionados** | Navegación mediante referencias | Uniones (`JOIN`) entre tablas |
| **Fundamento formal** | Sin modelo formal único | Álgebra relacional |
| **Resultado de consultas** | Grafos u objetos conectados | Siempre conjuntos (tablas) |

- Este desajuste entre ambos paradigmas recibe el nombre de **desadaptación de impedancias** (*impedance mismatch*) y da paso a la siguiente unidad: [Desadaptación objeto-relacional](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional).

## 7. Errores frecuentes y distinciones críticas {#errores-frecuentes}

- **Creer que CWS/JPA elimina `Service Layer`, `Facade`, `Command`, `CommandExecutor`, `DTO`, `Assembler` o `Registry`:** todos continúan como roles, aunque adaptados (por ejemplo, `Registry` guarda el `EntityManager` por hilo en vez de `Connection`, y `Assembler` convierte entidades a DTO en vez de `ResultSet`/`records`).
- **Invertir la interpretación de Fowler (p. 4):** `Domain Model` **no** es más barato para lógica simple; compensa a partir de un nivel de complejidad en que `Transaction Script` (primero) y `Table Module` (después) disparan su esfuerzo de evolución.
- **Atribuir a `Facade` o a `Repository` el registro del contexto en `Registry`:** según la figura 4 (p. 5), quien **registra** el contexto de persistencia es `CommandExecutor`; `Repository` solo lo **obtiene** de `Registry`.
- **Confundir `Persistent Record` con `Entity`:** `Persistent Record` (CWS/JDBC) es un rol de datos de persistencia definido como un caso de DTO con identificadores de fila/referencia; `Entity` (CWS/JPA) pertenece al dominio con comportamiento e identidad estable (`BaseEntity`).
- **Olvidar los ciclos al explicar la reconstrucción del grafo:** guardar IDs en lugar de referencias resuelve el almacenamiento (requisito 1), pero no evita duplicar objetos en memoria si no se preserva la identidad ante referencias compartidas y ciclos (requisito 2).
- **Mezclar listas cercanas:** las 5 ventajas del ORM (p. 17) incluyen concurrencia, lenguajes de consulta y evitar JDBC repetitivo; las 4 razones de OO + BD relacionales (p. 15) hablan de continuidad del paradigma OO, grandes volúmenes, consultas eficientes y realidad empresarial.
- **Dar por cierto que «OO tiene un modelo formal único» o que «las consultas relacionales devuelven grafos»:** en p. 18 se establece justo lo contrario: OO no tiene modelo formal único y el mundo relacional se apoya en álgebra relacional y devuelve siempre conjuntos (tablas).

## 8. Límites, matices y erratas del material {#limites-y-erratas}

Al estudiar y responder preguntas, **no conviertas una errata ni un supuesto particular del diagrama en una regla técnica universal**:

::: aviso Erratas y divergencias documentadas en el PDF original
- **Código de p. 7–8:** `Mechanic mecanic` (falta la `h`), `Repo.add( workorder )` (minúscula frente a `workOrder`), `Repo.findmechanic(...)` (`m` minúscula conservada tal como aparece en la imagen) y una letra `V` suelta tras `Repo.add( vehicle );` en la p. 8.
- **Diapositiva 9:** aparece prácticamente en blanco (solo asoma el borde superior de dos cajas; probable animación rota al exportar a PDF).
- **Diagrama de p. 10:** `:Cash` muestra `acummulated = 100` (errata), mientras que `:CreditCard` muestra `accumulated = 100`.
- **Divergencia de datos entre p. 7–8 y p. 10:** el código registra `30` minutos, cantidad `1` de repuesto y pago total con una sola tarjeta `visa`; el diagrama refleja `minutes = 45`, `quantity = 2`, `amount = 200` y dos `:Charge` de `100` (`:Cash` y `:CreditCard`).
- **Supuesto arquitectónico y fechas de los mapas:** las diapositivas 2 y 3 declaran *«Agreed assumption: mappings and listener registration externalized to XML»* (es un supuesto de diseño de este material, no una prohibición de otras formas de mapeo en JPA). Además, la p. 1 figura fechada `Reviewed 2026-10-05` y la p. 2 `Reviewed 2026-10-02`.
- **Ejemplo didáctico de la sección 5:** el bloque de `saveRow(...)` es una ilustración conceptual añadida en los apuntes para contrastar intrusión frente a repositorio/*Unit of Work*, no código extraído del PDF ni de la API de JPA.
:::

## 9. Cómo abordar preguntas con afirmaciones combinadas (I, II, III, IV) {#afirmaciones-combinadas}

El cuestionario [Difícil](?cuestionario=repositorios-informacion--jpa-introduccion--dificil) incluye ejercicios con varias afirmaciones numeradas (`I.`, `II.`, `III.` y, en ocasiones, `IV.`) que mezclan apartados distintos de la unidad (por ejemplo, comparar mapas JDBC/JPA con Fowler, requisitos de persistencia y desadaptación de impedancias).

- **Evalúa cada afirmación por separado** y anota si es verdadera o falsa antes de leer las alternativas.
- **Distínguelo con precisión:**
  - *«Todas son correctas»* exige que **cada una** sea verdadera.
  - *«Todas son falsas»* exige que **ninguna** sea verdadera.
  - *«Alguna es incorrecta»* significa **una o más** (no necesariamente una sola).
  - *«Exactamente una es incorrecta»* exige que **todas las demás** sean verdaderas.
- **Vigila los matices de esta unidad:** una afirmación puede ser casi cierta pero fallar por **un solo detalle** (p. ej. atribuir `Connection` a `Registry` en CWS/JPA, decir que `Domain Model` es mejor con lógica simple, confundir `CommandExecutor` con `Repository` al registrar el contexto en `Registry`, o tratar `findmechanic` / `acummulated` como nombres correctos sin advertir que son erratas del PDF).
- **Contrasta siempre la referencia:** cada explicación del nivel difícil indica la sección exacta (`repositorios-informacion/jpa-introduccion#<ancla>`) de cada afirmación evaluada para que puedas verificar el motivo exacto del fallo.

## Enlaces de estudio y práctica

- Apuntes completos: [Introducción](?u=repositorios-informacion%2Fjpa-introduccion)
- Resumen rápido: [Introducción — resumen](?u=repositorios-informacion%2Fjpa-introduccion&vista=resumen)
- Cuestionarios de práctica: [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-introduccion--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-introduccion--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-introduccion--dificil)
- PDF original: [ES. Introducción.pdf](ES.%20Introducci%C3%B3n.pdf) ([p. 1](ES.%20Introducci%C3%B3n.pdf#page=1) · [p. 3](ES.%20Introducci%C3%B3n.pdf#page=3) · [p. 4](ES.%20Introducci%C3%B3n.pdf#page=4) · [p. 5](ES.%20Introducci%C3%B3n.pdf#page=5) · [p. 7](ES.%20Introducci%C3%B3n.pdf#page=7) · [p. 10](ES.%20Introducci%C3%B3n.pdf#page=10) · [p. 16](ES.%20Introducci%C3%B3n.pdf#page=16) · [p. 17](ES.%20Introducci%C3%B3n.pdf#page=17) · [p. 18](ES.%20Introducci%C3%B3n.pdf#page=18))
