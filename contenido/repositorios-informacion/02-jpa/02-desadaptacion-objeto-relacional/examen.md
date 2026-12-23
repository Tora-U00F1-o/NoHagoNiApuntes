---
asignatura: Repositorios de Información
titulo: Desadaptación objeto-relacional — claves de examen
resumen: Qué dominar, distinguir, aplicar y evitar en Desadaptación objeto-relacional, con reglas clave, errores frecuentes y enlaces a los apuntes y test.
fuente: ES. Desadaptacion objeto-relacional.pdf
---

# Desadaptación objeto-relacional — claves de examen

Esta guía complementa al [resumen de primera lectura](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional&vista=resumen) con un enfoque práctico: qué conceptos distinguir, qué reglas aplicar, cómo leer los diagramas, tablas y fragmentos del tema y qué errores de razonamiento conviene evitar al resolver cuestiones.

## 1. Contraste de paradigmas y mapa de dificultad

Ampliar en: [1. Paradigmas diferentes y mapa de la desadaptación](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#paradigmas-y-mapa).

- **Qué saber:** la desadaptación de impedancias (*impedance mismatch*) responde a una pregunta central: cómo persistir un **grafo de objetos** en una BD relacional sin renunciar al modelo orientado a objetos (p. 2). El modelo OO organiza datos en grafos interconectados recorridos mediante **referencias**, no tiene un modelo formal único universal y produce objetos/grafos. El modelo relacional almacena **tablas** con integridad referencial, se consulta mediante **consultas y `JOIN`**, se apoya en el **álgebra relacional** y cada operación devuelve una **relación** (conjunto de filas) (p. 3).
- **Qué distinguir:** **diferencias estructurales** (p. 5–15, afectan al diseño de **clases** y **tablas**) frente a **diferencias dinámicas** (p. 16–23, afectan al **rendimiento** y la **coherencia** en ejecución).
- **Cómo interpretar el mapa de dificultad (Figura 2, p. 4):** el material ordena los dos bloques de menor a mayor dificultad relativa de implementación:
  - *Estructurales (4):* granularidad → identidad → subtipado → asociaciones.
  - *Dinámicas (3):* navegación → caché → concurrencia.
- **Error frecuente y motivo:** intercambiar el alcance de los dos bloques (por ejemplo, clasificar *asociaciones* como dinámica por hablar de navegación OO, o *navegabilidad/carga* como estructural por afectar a las referencias). Las asociaciones como estructura estática (referencias frente a FK) son estructurales; decidir *cuándo* reconstruir y cargar el grafo en memoria en ejecución es dinámico.

::: examen Qué conviene dominar de la clasificación inicial
Debes poder justificar **por qué** cada una de las 7 diferencias pertenece a su bloque y recordar que *asociaciones* es la más difícil de las estructurales y *concurrencia* la más difícil de las dinámicas según el esquema de la página 4.
:::

## 2. Diferencias estructurales: granularidad, subtipos, identidad y asociaciones

Ampliar en: [2. Diferencias estructurales](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#diferencias-estructurales) · [2.1 Granularidad](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#granularidad) · [2.2 Subtipos](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#subtipos) · [2.3 Identidad](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#identidad) · [2.4 Asociaciones](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#asociaciones).

- **Qué saber y qué distinguir en cada subbloque:**
  - **Granularidad (p. 6–7):** en OO se agrupan datos cohesivos en clases auxiliares (`Address` dentro de `User`), mientras que en SQL suelen desplegarse como columnas de la misma tabla (`ADDRESS_STREET`, `ADDRESS_CITY`, `ADDRESS_ZIPCODE` en `USERS`). La distinción formal se apoya en tres criterios: las **entidades** tienen identidad propia, evolucionan con el tiempo/se relacionan con otras entidades y tienen ciclo de vida independiente; los **tipos valor** no tienen identidad propia, actúan como atributos por composición y su ciclo de vida depende de la entidad contenedora.
  - **Subtipos y herencia (p. 8–9):** el ejemplo `BillingDetail` → `CreditCard` / `BankAccount` ilustra herencia y polimorfismo de subtipos naturales en OO. En el modelo relacional **no existe un equivalente directo** estándar (algunos SGBD admiten soporte limitado, poco común y **no estándar**), por lo que la herencia debe **simularse** con estrategias de mapeo a tablas.
  - **Identidad (p. 10–12):** tres nociones que **no son equivalentes**:
    1. **Identidad Java (de referencia):** `a == b` (mismo objeto en memoria JVM).
    2. **Equivalencia Java:** `a.equals(b)` (misma cosa lógica según cómo se implementen `equals()` y `hashCode()`).
    3. **Identidad relacional:** clave primaria (`PK`) (dos filas distintas no pueden compartir valor de PK).
  - **Asociaciones frente a claves ajenas (p. 13–15):** en OO las asociaciones tienen **navegabilidad** (unidireccional o bidireccional) y **multiplicidad** (`1:1`, `1:N`, `N:M`), y se codifican con referencias y colecciones (como `Set<WorkOrder>` en `Invoice` y `Invoice` en `WorkOrder`). En relacional no hay referencias: se expresan con **claves ajenas** (`TWorkOrders.INVOICE_ID REFERENCES TInvoices(ID)`) y **`JOIN`** en consultas.
- **Qué regla aplicar en identidad (p. 12):** implementar `equals()` y `hashCode()` sobre **uno o varios atributos que nunca cambien**. Como explica la nota didáctica de la unidad, en colecciones basadas en *hash* (`HashSet`, `HashMap`) mutar esos atributos tras insertar el objeto impide localizarlo en su *bucket* o permite duplicados lógicos.
- **Cómo interpretar el ejemplo de la Figura 5 (p. 11):** `Actor1` manipula `userA` y `Actor2` manipula `userB` (con direcciones distintas en memoria: `13 Rue del percebe` frente a `14 rue del mejillón`). En Java se cumple `userA == userB -> false`; el resultado de `userA.equals(userB)` es **`?`** (depende de cómo se haya implementado `equals()`); y `userA.getKey().equals(userB.getKey()) -> true`, porque **ambos representan la misma fila (`Pepe Pérez`) en la BD**.
- **Error frecuente y motivo:** asumir que `userA.equals(userB)` devuelve automáticamente `true` o `false` solo por el diagrama. El material marca explícitamente `?` porque sin conocer la implementación de `equals()`/`hashCode()` no puede determinarse su resultado. Otro error común es pensar que toda clase Java debe convertirse en una tabla independiente: los tipos valor como `Address` suelen aplanarse en columnas de la tabla de la entidad.

::: aviso No confundir identidad de referencia, equivalencia y PK
Dos instancias distintas en memoria (`a == b` falso) pueden representar la misma fila de BD (`PK` igual). Por sí solo, `a == b` tampoco sustituye a la equivalencia lógica ni al control de identidad de filas en la base de datos.
:::

## 3. Diferencias dinámicas: navegabilidad, caché y concurrencia

Ampliar en: [3. Diferencias dinámicas](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#diferencias-dinamicas) · [3.1 Navegabilidad](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#navegabilidad) · [3.2 Caché](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#cache) · [3.3 Concurrencia](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#concurrencia).

- **Qué saber y cómo interpretar el ejemplo de navegación (Figura 6, p. 17):** para evaluar `wo.getVehicle().getVehicleType().getPricePerHour()`, los tres objetos (`WorkOrder`, `Vehicle`, `VehicleType`) deben estar **en memoria**. Como la BD relacional no guarda referencias directas, el ORM debe reconstruir los objetos desde filas y claves ajenas dando la ilusión de un grafo en memoria (p. 18).
- **Qué distinguir en estrategias de carga (Figura 7, p. 19–20):**

| Estrategia | Momento de carga | Riesgo principal descrito en el PDF |
| --- | --- | --- |
| **Carga anticipada (*eager loading*, precarga)** | Junto con la entidad raíz | Traer **muchos más datos de los necesarios**; riesgo de **producto cartesiano** |
| **Carga diferida (*lazy loading*, bajo demanda)** | Solo cuando se navega por la referencia o colección | Demasiados `SELECT * FROM ...` sencillos; **problema de las `n+1` consultas** |

- **Cómo aplicar el conteo `n+1` (ejemplo didáctico de la unidad, sección 3.1):** si una consulta inicial trae `n` entidades raíz (por ejemplo, `n = 100` órdenes de trabajo) y dentro de un bucle se navega por una asociación diferida no cargada aún lanzando 1 `SELECT` adicional por cada orden, el total asciende a `1 + n` consultas (`101` en el ejemplo).
- **Qué saber en caché (p. 21–22):** la caché reduce accesos repetidos a BD y habilita **escritura diferida** (*write-behind*), **recuperación por lotes** (*batch fetching*) y **actualizaciones por lotes** (*batch updates*). Sus tres ámbitos (de menor a mayor alcance y coste de coherencia) son:
  1. **Contexto de persistencia** (`EntityManager`): alcance de una sesión/hilo, coste **bajo**.
  2. **Segundo nivel**: compartida por toda la **aplicación**, coste **medio/alto**.
  3. **Distribuida**: compartida entre **nodos** (clúster), coste **alto**.
- **Qué regla aplicar en caché y concurrencia:**
  - *Caché (p. 22):* **un ámbito más amplio aumenta el coste de mantener coherente el estado en caché.**
  - *Concurrencia (p. 23):* ante varios hilos/usuarios trabajando a la vez sobre datos posiblemente cacheados, la solución más sencilla propuesta para garantizar **ACID** combina dos decisiones simultáneas: **(1) una caché por hilo** y **(2) dejar que la base de datos gestione las transacciones**.
- **Error frecuente y motivo:** pensar que «más caché compartida siempre es mejor» sin considerar el coste de coherencia entre hilos o nodos; o creer que *lazy loading* garantiza mejor rendimiento siempre (sin atender al coste de múltiples viajes `n+1`). También es erróneo pensar que mantener una caché por hilo basta por sí solo para ACID: el documento requiere además delegar la gestión transaccional en la base de datos.

::: examen Trade-off central de carga y caché
Ni `eager` ni `lazy` son óptimas universalmente: una peca por **exceso de datos / producto cartesiano** y la otra por **exceso de consultas (`n+1`)**. En caché, el compromiso enfrenta **reutilización y alcance** frente a **coste de coherencia**.
:::

## 4. ORM y especificación JPA 3.2

Ampliar en: [4. ORM y JPA 3.2](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#orm-y-jpa) · [Aspectos de un ORM (p. 25)](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#aspectos-de-un-orm-p-25) · [Ventajas de usar un ORM (p. 26)](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#ventajas-de-usar-un-orm-p-26) · [Persistencia Java — JPA (p. 27)](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#persistencia-java-jpa-p-27).

- **Qué saber:** el **ORM** (*Object-Relational Mapper*) es un **adaptador** o capa de mapeo entre el mundo OO y el relacional (p. 24).
- **Los 5 aspectos de un ORM (p. 25):** API para operaciones CRUD, portabilidad entre bases de datos, lenguaje o API de consultas, metadatos de mapeo y **políticas configurables** (caché, carga anticipada/diferida y transacciones).
- **Qué matiz conservar en ventajas (p. 26):** las cuatro ventajas son *productividad* (menos código y menos errores), *mantenibilidad* (menos líneas, código más sencillo para diseño OO), *rendimiento* y *independencia de la BD* (portabilidad entre SGBD). **Matiz obligatorio en rendimiento:** los ORM maduros optimizan accesos habituales, **pero el rendimiento depende del mapeo y de las consultas**. No es una garantía automática ni significa que un ORM supere siempre a cualquier SQL manual.
- **Qué distinguir en JPA (p. 27):**
  - **JPA es una especificación** (análoga a JDBC), no un producto ni librería concreta.
  - Versión de la asignatura: **Jakarta Persistence 3.2**, publicada en **abril de 2024**.
  - **Implementaciones ORM citadas:** Hibernate, EclipseLink, TopLink, CocoBase, OpenJPA, Kodo, DataNucleus, Amber, ….
  - **Bases de datos OO puras que también usan JPA como interfaz:** ObjectDB, Versant ODB, Intersystems C, ….
- **Error frecuente y motivo:** tratar JPA como si fuera una implementación concreta equivalente a Hibernate o EclipseLink, o asumir que JPA solo puede usarse sobre bases de datos relacionales. La diapositiva 27 muestra explícitamente que también existen BD OO puras que emplean JPA como interfaz.

## Errores frecuentes y distinciones críticas

| Confusión habitual | Distinción correcta respaldada por la unidad | Ancla |
| --- | --- | --- |
| Confundir «entidad» y «tipo valor» porque ambos son clases Java | Entidad: identidad propia, evoluciona y ciclo independiente. Tipo valor: sin identidad propia, atributo compuesto dependiente de la entidad | [Granularidad](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#granularidad) |
| Tratar `==`, `equals()` y `PK` como sinónimos | `==` compara referencias en JVM; `equals()` evalúa equivalencia lógica; `PK` identifica filas en BD. Pueden discrepar (`userA` vs `userB`) | [Identidad](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#identidad) |
| Usar atributos mutables en `equals()` y `hashCode()` | Deben usarse atributos **que nunca cambien** para evitar fallos en `Set` y `Map` basados en *hash* | [Identidad](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#identidad) |
| Suponer que la herencia OO tiene soporte relacional estándar | No existe equivalente directo estándar; algún SGBD lo ofrece pero es poco común y **no estándar** | [Subtipos](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#subtipos) |
| Confundir el problema de `eager` con el de `lazy` | `eager` → exceso de datos y **producto cartesiano**; `lazy` → demasiados `SELECT` y **`n+1` consultas** | [Navegabilidad](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#navegabilidad) |
| Creer que ampliar la caché reduce costes globales sin contrapartida | A mayor ámbito (contexto → 2.º nivel → distribuida), **mayor coste de coherencia** | [Caché](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#cache) |
| Omitir el papel de la BD en la solución simple de concurrencia | La solución simple une **caché por hilo** + **transacciones gestionadas por la BD** | [Concurrencia](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#concurrencia) |
| Afirmar que un ORM garantiza buen rendimiento automáticamente | Depende **del mapeo y de las consultas** configuradas | [Ventajas ORM](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#ventajas-de-usar-un-orm-p-26) |
| Confundir JPA (especificación) con una implementación ORM | JPA es una especificación (3.2, abril 2024); Hibernate, EclipseLink, etc. son implementaciones | [JPA](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#persistencia-java-jpa-p-27) |

## Límites, matices y erratas del material

No conviene convertir en regla técnica universal las erratas o recortes presentes en las diapositivas originales (documentados en [Cobertura y notas de revisión](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#sintesis)):

::: aviso Erratas y discrepancias reales detectadas en el PDF
- **Orden en el índice frente al desarrollo (p. 4 vs p. 8–12):** la diapositiva 4 lista *Identidad* antes que *Subtipado* al ordenar por dificultad, pero el temario desarrolla primero *Subtipos* (p. 8–9) y después *Identidad* (p. 10–12). No confundir orden de exposición con orden de dificultad.
- **Discrepancias en el ejemplo `User`/`Address` (p. 6):** el UML muestra `firstName` y `lastName`, la clase Java solo `firstName` y el SQL `NAME varchar(50)`. Además, el orden de atributos de `Address` es `street, zipcode, city` en UML frente a `street, city, zipcode` en Java y SQL.
- **Erratas de sintaxis y tipo en Java (p. 14):** el bucle está escrito con punto y coma (`for (WorkOrder w; i.getWorkOrders())`) en lugar de dos puntos (`:`), y `double invoicedTotal = w.getInvoice().getAmount();` asigna a `double` un atributo que el UML adjunto tipa como `Money`.
- **SQL incompleto (p. 15):** la consulta `select from TWorkOrders ...` omite la lista de columnas proyectadas (por ejemplo `*` o columnas concretas) tras `select`.
- **Nombre truncado en BD OO puras (p. 27):** aparece literalmente como `Intersystems C, ...` (presumiblemente *Intersystems Caché* en la fuente original, pero el PDF no muestra la palabra completa).
- **Límite de ejemplos didácticos:** la explicación sobre `bucket` en `HashSet`/`HashMap` (sección 2.3) y el bloque de código `n+1` con `n = 100` (sección 3.1) son añadidos didácticos de `unidad.md`, no código literal del PDF. Tampoco la unidad desarrolla todavía las estrategias concretas de mapeo de herencia, anotaciones JPA ni el código de configuración de caché/transacciones (se remite a unidades posteriores).
:::

## Cómo abordar preguntas con afirmaciones combinadas (I, II, III, IV)

En el cuestionario difícil existen preguntas que presentan varias afirmaciones numeradas (`I.`, `II.`, `III.` y, en su caso, `IV.`) en el enunciado. Para evitar errores lógicos al elegir la alternativa:

1. **Evalúa cada afirmación de forma independiente** como verdadera (`V`) o falsa (`F`) usando únicamente las reglas de `unidad.md`, anotando si contiene un matiz omitido (por ejemplo, decir que el rendimiento de un ORM es independiente del mapeo, o que `equals()` siempre es `false` en el ejemplo de la p. 11).
2. **Distingue con rigor el significado de cada cuantificador** antes de marcar:
   - **«Todas son correctas»** exige que todas sean `V` (`V, V, V` o `V, V, V, V`).
   - **«Todas son falsas»** exige que ninguna sea `V` (`F, F, F` o `F, F, F, F`).
   - **«Alguna es incorrecta»** significa **una o más** falsas (no exactamente una).
   - **«Exactamente una es incorrecta»** exige que **todas las demás** sean verdaderas.
   - Si las opciones listan **subconjuntos exactos** (por ejemplo, «Solo I y III»), solo es válida la alternativa que recoge **todas y únicamente** las afirmaciones verdaderas.
3. **Revisa las condiciones compuestas:** una afirmación como «la solución simple de concurrencia garantiza ACID manteniendo solo una caché por hilo» es `F` porque omite la segunda mitad (*dejar que la BD gestione las transacciones*). Del mismo modo, en afirmaciones sobre `userA`/`userB`, comprueba si distinguen `==`, `equals()` y `PK`.

## Enlaces de estudio y práctica

- **Apuntes completos:** [Desadaptación objeto-relacional](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional)
- **Resumen de primera lectura:** [Desadaptación objeto-relacional — resumen](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional&vista=resumen)
- **Cuestionarios de práctica:** [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-desadaptacion-objeto-relacional--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-desadaptacion-objeto-relacional--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-desadaptacion-objeto-relacional--dificil)
- **PDF original:** [ES. Desadaptacion objeto-relacional.pdf](ES.%20Desadaptacion%20objeto-relacional.pdf) ([p. 4](ES.%20Desadaptacion%20objeto-relacional.pdf#page=4) · [p. 11](ES.%20Desadaptacion%20objeto-relacional.pdf#page=11) · [p. 14](ES.%20Desadaptacion%20objeto-relacional.pdf#page=14) · [p. 20](ES.%20Desadaptacion%20objeto-relacional.pdf#page=20) · [p. 22](ES.%20Desadaptacion%20objeto-relacional.pdf#page=22) · [p. 27](ES.%20Desadaptacion%20objeto-relacional.pdf#page=27))
