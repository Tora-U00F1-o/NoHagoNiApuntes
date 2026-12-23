---
asignatura: Repositorios de Información
titulo: Desadaptación objeto-relacional
resumen: Análisis de las diferencias estructurales (granularidad, subtipos, identidad, asociaciones) y dinámicas (navegabilidad, caché, concurrencia) entre el paradigma OO y el relacional, el papel del ORM y la especificación JPA 3.2.
fuente: ES. Desadaptacion objeto-relacional.pdf
---

# Desadaptación objeto-relacional

La **desadaptación de impedancias** (*impedance mismatch*) o **desadaptación objeto-relacional** describe las diferencias fundamentales entre el modelo orientado a objetos (grafos de objetos conectados por referencias) y el modelo relacional (tablas, claves primarias/ajenas y álgebra relacional). Esta unidad clasifica esas diferencias en **estructurales** y **dinámicas**, explica sus consecuencias sobre el diseño y el rendimiento, y presenta el **mapeador objeto-relacional (ORM)** y la especificación **Jakarta Persistence (JPA) 3.2**.

[Abrir el documento original](ES.%20Desadaptacion%20objeto-relacional.pdf).

::: cifras
27 | diapositivas originales
4 | diferencias estructurales
3 | diferencias dinámicas
3.2 | versión de Jakarta Persistence (JPA) citada (abril 2024)
:::

## Contenido {#contenido}

- [1. Paradigmas diferentes y mapa de la desadaptación](#paradigmas-y-mapa)
- [2. Diferencias estructurales](#diferencias-estructurales)
  - [2.1 Granularidad: entidades y tipos valor](#granularidad)
  - [2.2 Subtipos y herencia](#subtipos)
  - [2.3 Identidad](#identidad)
  - [2.4 Asociaciones frente a claves ajenas](#asociaciones)
- [3. Diferencias dinámicas](#diferencias-dinamicas)
  - [3.1 Navegabilidad y estrategias de carga](#navegabilidad)
  - [3.2 Caché y ámbitos de coherencia](#cache)
  - [3.3 Concurrencia y transacciones](#concurrencia)
- [4. Mapeador objeto-relacional (ORM) y JPA 3.2](#orm-y-jpa)
- [Síntesis y referencias](#sintesis)

## 1. Paradigmas diferentes y mapa de la desadaptación {#paradigmas-y-mapa}

La pregunta central que abre la unidad (p. 2) es: **¿cómo podemos persistir un grafo de objetos en una base de datos relacional sin renunciar al modelo de programación orientado a objetos?**

[Ver diapositivas 1–4](ES.%20Desadaptacion%20objeto-relacional.pdf#page=1).

![Esquema visual comparando el mundo orientado a objetos en grafo frente a las tablas relacionales](figuras/pagina-002-desadaptacion-oo-relacional.png)

*Figura 1. Desadaptación entre un grafo de objetos y datos en tablas relacionales (página real 2). [Ver figura en el PDF](ES.%20Desadaptacion%20objeto-relacional.pdf#page=2).*

La página 3 formaliza el contraste entre ambos paradigmas:

| Dimensión | Orientación a objetos (OO) | Modelo relacional |
| --- | --- | --- |
| **Organización de datos** | Los objetos forman un **grafo interconectado** | Datos en **tablas** con integridad referencial |
| **Recuperación / recorrido** | Navegación siguiendo **referencias** | **Consultas y `JOIN`**, no navegación por referencias |
| **Base formal** | No existe un único modelo formal de datos adoptado universalmente | Operaciones definidas semánticamente por el **álgebra relacional** |
| **Resultado de operaciones** | Objetos y grafos | Cada operación devuelve una **relación** (un conjunto de filas) |

La página 4 organiza la desadaptación en dos bloques y los ordena de menor a mayor **dificultad relativa de implementación**:

![Clasificación de diferencias estructurales y dinámicas ordenadas por dificultad relativa](figuras/pagina-004-diferencias-dificultad.png)

*Figura 2. Diferencias estructurales y dinámicas y su dificultad relativa de implementación (página real 4). [Ver figura en el PDF](ES.%20Desadaptacion%20objeto-relacional.pdf#page=4).*

- **Diferencias estructurales** (p. 5–15): influyen en el diseño tanto del modelo de objetos (**clases** en el código) como del esquema de la base de datos (**tablas**). De menor a mayor dificultad: *granularidad*, *identidad*, *subtipado* y *asociaciones*.
- **Diferencias dinámicas** (p. 16–23): plantean problemas de **rendimiento y coherencia** en tiempo de ejecución. De menor a mayor dificultad: *navegación*, *caché* y *concurrencia*.

*(Nota: en el índice de la página 4 aparece «Identidad» antes que «Subtipado», mientras que en el desarrollo de las diapositivas se explica primero «Subtipos» en p. 8–9 y después «Identidad» en p. 10–12.)*

## 2. Diferencias estructurales {#diferencias-estructurales}

### 2.1 Granularidad: entidades y tipos valor {#granularidad}

En orientación a objetos es habitual agrupar datos cohesivos en una clase auxiliar (por ejemplo `Address` dentro de `User`). En una tabla relacional, en cambio, no suele crearse una tabla aparte para una dirección dependiente, sino que sus atributos se **despliegan en varias columnas** de la misma tabla.

[Ver diapositivas 6–7](ES.%20Desadaptacion%20objeto-relacional.pdf#page=6).

![Ejemplo de granularidad con User, Address en UML, Java y tabla SQL USERS](figuras/pagina-006-granularidad-ejemplo.png)

*Figura 3. Ejemplo de granularidad: `address` es un atributo de tipo `Address` en `User`, pero se despliega en columnas en `USERS` (página real 6). [Ver figura en el PDF](ES.%20Desadaptacion%20objeto-relacional.pdf#page=6).*

```java title="Modelo Java de User y Address" origen="diapositiva 6"
public class User {
    private Address address;
    private String firstName;
    ...
}

public class Address {
    private String street;
    private String city;
    private String zipcode;
    ...
}
```

```sql title="Representación relacional en la tabla USERS" origen="diapositiva 6"
create table USERS (
    USERNAME varchar(15) not null primary key,
    NAME varchar(50) not null,
    ADDRESS_STREET varchar(50),
    ADDRESS_CITY varchar(15),
    ADDRESS_ZIPCODE varchar(5),
    ...
```

::: aviso Pequeñas discrepancias en la diapositiva 6
En el ejemplo original de la página 6, el diagrama UML muestra `firstName` y `lastName`, la clase Java muestra solo `firstName`, y el `create table USERS` muestra `NAME varchar(50)`. Además, en UML los atributos de `Address` aparecen en orden `street, zipcode, city`, mientras que en Java y SQL aparecen como `street, city, zipcode`.
:::

La página 7 distingue los dos tipos de clases que conviven en un modelo de dominio OO:

| Característica | Entidades | Tipos valor |
| --- | --- | --- |
| **Identidad** | **Tienen identidad** propia | **No tienen identidad** propia |
| **Evolución / papel** | Evolucionan con el tiempo y se relacionan con otras entidades | Son **atributos de las entidades** (composición) |
| **Ciclo de vida** | Independiente (su existencia importa por sí misma) | **Depende** de la entidad que los contiene |

### 2.2 Subtipos y herencia {#subtipos}

La herencia de clases y el polimorfismo de subtipos son naturales en los lenguajes orientados a objetos (por ejemplo, `CreditCard` y `BankAccount` especializando a `BillingDetail`, asociados con `User`).

[Ver diapositivas 8–9](ES.%20Desadaptacion%20objeto-relacional.pdf#page=8).

![Jerarquía UML BillingDetail con subclases CreditCard y BankAccount](figuras/pagina-008-subtipos-herencia.png)

*Figura 4. Jerarquía de herencia `BillingDetail` → `CreditCard` / `BankAccount` sin equivalente directo en el esquema relacional (página real 8). [Ver figura en el PDF](ES.%20Desadaptacion%20objeto-relacional.pdf#page=8).*

En el **modelo relacional** (p. 9):

- **No existe un equivalente directo** de la herencia de clases ni del polimorfismo de subtipos.
- Algunos SGBD lo admiten, pero es poco común y **no estándar**.
- Por tanto, la herencia debe **simularse mediante distintas estrategias** de mapeo a tablas (que se estudiarán en la unidad de mapeo de clases).

### 2.3 Identidad {#identidad}

El concepto de identidad difiere entre Java y el modelo relacional, dando lugar a **tres nociones distintas** (p. 10–11):

[Ver diapositivas 10–12](ES.%20Desadaptacion%20objeto-relacional.pdf#page=10).

| Noción | Expresión | Significado exacto |
| --- | --- | --- |
| **Identidad Java (de referencia)** | `a == b` | Dos referencias apuntan al **mismo objeto** en memoria |
| **Equivalencia Java** | `a.equals(b)` | Dos objetos se consideran representaciones de la **misma cosa** (según cómo se definan `equals()` y `hashCode()`) |
| **Identidad relacional** | Clave primaria (`PK`) | Dos filas distintas de una tabla no pueden tener el mismo valor de clave primaria |

![Diagrama JVM con userA y userB apuntando a la misma fila de base de datos](figuras/pagina-011-tres-nociones-identidad.png)

*Figura 5. Escenario en el que `userA` y `userB` son objetos Java distintos, pueden no ser equivalentes, pero representan la misma fila en BD (página real 11). [Ver figura en el PDF](ES.%20Desadaptacion%20objeto-relacional.pdf#page=11).*

En el ejemplo de la página 11 (`Actor1` trabaja con `userA` y `Actor2` trabaja con `userB`):

```java title="Comparación de las tres nociones de identidad" origen="diapositiva 11"
userA == userB -> false
userA.equals(userB) -> ?
userA.getKey().equals(userB.getKey()) -> true
```

- `userA` y `userB` **son objetos diferentes** en la JVM (`address` incluso difiere: `13 Rue del percebe` frente a `14 rue del mejillón`).
- Pueden **no ser equivalentes** según cómo se hayan definido `equals()` y `hashCode()`.
- Sin embargo, **¡representan la misma fila!** en la base de datos (`Pepe Pérez`).

La página 12 responde cómo alinear la identidad de la entidad con la identidad Java y con la clave primaria relacional:

- **Definir `equals()` y `hashCode()` sobre uno o varios atributos que nunca cambien.**
- Tener especial cuidado con los **problemas en `java.util.Set` y `Map`**.

**Explicación didáctica:** en Java, las colecciones basadas en *hash* (`HashSet`, `HashMap`) colocan cada objeto en un depósito (*bucket*) según el valor de `hashCode()` en el momento de insertarlo. Si los atributos usados por `equals()` y `hashCode()` cambian después de insertar la entidad en un `Set` o usarla como clave de un `Map`, la colección deja de encontrar el objeto correctamente o permite duplicados lógicos.

### 2.4 Asociaciones frente a claves ajenas {#asociaciones}

En el modelo OO (p. 13), las asociaciones se caracterizan por:

- **Navegabilidad:** unidireccional o bidireccional.
- **Multiplicidad:** uno a uno, uno a muchos o muchos a muchos.

En código Java (p. 14), esas asociaciones se implementan mediante **referencias a objetos** (y colecciones en el lado «muchos»):

```java title="Asociación bidireccional Invoice - WorkOrder en Java" origen="diapositiva 14"
public class Invoice {
    ...
    private Set<WorkOrder> workOrders;
    ...
}

public class WorkOrder {
    ...
    private Invoice invoice;
    ...
}

Invoice i = ...
Money amount = Money.ZERO;
for (WorkOrder w; i.getWorkOrders()) {
    amount = amount.add( w.getAmount() );
}

WorkOrder w = ...
double invoicedTotal = w.getInvoice().getAmount();
```

::: aviso Erratas sintácticas/de tipo en el código de la diapositiva 14
En la imagen original de la página 14 se detectan dos erratas:
1. El bucle mejorado está escrito con punto y coma (`for (WorkOrder w; i.getWorkOrders())`) en lugar de dos puntos (`:`).
2. `double invoicedTotal = w.getInvoice().getAmount();` asigna el resultado a `double`, cuando en el mismo código `amount` de `Invoice` y `WorkOrder` aparece tipado como `Money` en el diagrama UML adjunto.
:::

En el **modelo relacional** (p. 15) no hay navegación por referencias, sino **claves ajenas y `JOIN` en las consultas**:

```sql title="Clave ajena y JOIN en SQL" origen="diapositiva 15"
TWorkOrders.INVOICE_ID REFERENCES TInvoices(ID)

select
from TWorkOrders tw
    join TInvoices ti on tw.INVOICE_ID = ti.id
where ti.number = ?
```

*(Nota: en la diapositiva 15 falta la lista de columnas proyectadas tras `select`, por ejemplo `*` o las columnas concretas.)*

## 3. Diferencias dinámicas {#diferencias-dinamicas}

Las diferencias dinámicas (p. 16–23) no afectan solo a la estructura estática de clases y tablas, sino al **rendimiento y a la coherencia** durante la ejecución.

### 3.1 Navegabilidad y estrategias de carga {#navegabilidad}

Para seguir una cadena de referencias en Java, todos los objetos referenciados deben estar **disponibles en memoria** (p. 17–18):

[Ver diapositivas 17–20](ES.%20Desadaptacion%20objeto-relacional.pdf#page=17).

![Grafo en memoria WorkOrder -> Vehicle -> VehicleType](figuras/pagina-017-navegacion-grafo-memoria.png)

*Figura 6. Para evaluar `wo.getVehicle().getVehicleType().getPricePerHour()`, los tres objetos deben estar en memoria (página real 17). [Ver figura en el PDF](ES.%20Desadaptacion%20objeto-relacional.pdf#page=17).*

Dado que los objetos y sus referencias no se almacenan directamente en la base de datos relacional, **deben reconstruirse a partir de filas y claves ajenas** antes o durante la navegación (p. 18). Esto obliga a decidir **cuándo cargar los objetos asociados**, dando la ilusión de que todos están en memoria mediante dos estrategias (p. 19–20):

![Esquema comparativo de carga anticipada frente a carga bajo demanda](figuras/pagina-019-carga-anticipada-vs-diferida.png)

*Figura 7. Precarga (*eager loading*) frente a carga bajo demanda (*lazy loading*) (página real 19). [Ver figura en el PDF](ES.%20Desadaptacion%20objeto-relacional.pdf#page=19).*

| Estrategia | Cuándo carga asociaciones | Riesgo / problema principal (p. 20) |
| --- | --- | --- |
| **Carga anticipada** (*eager loading*, precarga) | Recupera las asociaciones seleccionadas **junto con la entidad raíz** | Puede cargar **muchos más datos de los necesarios**; riesgo de **producto cartesiano** |
| **Carga diferida** (*lazy loading*, bajo demanda) | Solo **cuando se navega** por la referencia o colección | Demasiados `SELECT * FROM ...` sencillos; **problema de las `n+1` consultas** |

**Ejemplo didáctico:** el problema de las `n+1` consultas aparece al recuperar una lista de `n` entidades con **carga diferida** y navegar dentro de un bucle por una asociación aún no cargada:

```java title="Esquema del problema n+1 con carga diferida" origen="ejemplo didáctico"
// 1 consulta inicial para obtener n órdenes de trabajo (n = 100, por ejemplo)
List<WorkOrder> orders = repo.findAll();

// En cada iteración se navega a una asociación cargada bajo demanda:
// se lanza 1 consulta adicional por cada orden -> n consultas más (1 + n = 101)
for (WorkOrder wo : orders) {
    Vehicle v = wo.getVehicle(); // SELECT adicional si no estaba cargado
    // ...
}
```

### 3.2 Caché y ámbitos de coherencia {#cache}

La **caché** (p. 21–22) reduce los accesos repetidos a la base de datos y habilita optimizaciones clave:

- **Escritura diferida** (*write-behind* / retrasar el envío de escrituras).
- **Recuperación por lotes** (*batch fetching*).
- **Actualizaciones por lotes** (*batch updates*).

[Ver diapositivas 21–22](ES.%20Desadaptacion%20objeto-relacional.pdf#page=21).

Los ámbitos posibles de caché (sesión, aplicación o clúster en p. 21; concretados en p. 22) son:

| Ámbito de caché (p. 22) | Alcance | Coste de coherencia |
| --- | --- | --- |
| **Caché del contexto de persistencia** | Limitada a un **`EntityManager`** | Bajo (aislada a una sesión/hilo) |
| **Caché de segundo nivel** | Compartida por toda la **aplicación** | Medio/alto (cambios desde varios hilos/transacciones) |
| **Caché distribuida** | Compartida entre **nodos** (clúster) | Alto (sincronización entre servidores) |

::: examen Regla de compromiso en caché (p. 22)
**Un ámbito más amplio aumenta el coste de mantener coherente el estado en caché.**
:::

### 3.3 Concurrencia y transacciones {#concurrencia}

Cuando **varios hilos (usuarios)** trabajan simultáneamente sobre los mismos datos —que además podrían estar ya en caché—, surge la pregunta (p. 23): **¿cómo garantizar las propiedades ACID de las transacciones?**

[Ver diapositiva 23](ES.%20Desadaptacion%20objeto-relacional.pdf#page=23).

La solución más sencilla que propone el documento consiste en dos decisiones:

1. Mantener **una caché por hilo**.
2. **Dejar que la base de datos gestione las transacciones.**

## 4. Mapeador objeto-relacional (ORM) y JPA 3.2 {#orm-y-jpa}

El **ORM** (*Object-Relational Mapper*) actúa como un **adaptador entre los dos mundos** (p. 24): una capa de mapeo entre los objetos y los datos relacionales.

[Ver diapositivas 24–27](ES.%20Desadaptacion%20objeto-relacional.pdf#page=24).

### Aspectos de un ORM (p. 25)

- **API para operaciones CRUD.**
- **Portabilidad** entre bases de datos.
- **Lenguaje o API de consultas.**
- **Metadatos de mapeo.**
- **Políticas configurables:**
  - Caché.
  - Carga anticipada y diferida.
  - Transacciones.

### Ventajas de usar un ORM (p. 26)

| Ventaja | Detalle según el PDF |
| --- | --- |
| **Productividad** | Menos código y menos errores |
| **Mantenibilidad** | Menos líneas de código; código más sencillo que permite un diseño orientado a objetos |
| **Rendimiento** | Los ORM maduros optimizan los accesos habituales, **pero el rendimiento depende del mapeo y de las consultas** |
| **Independencia de la BD** | Portabilidad entre sistemas gestores de bases de datos |

### Persistencia Java — JPA (p. 27)

- **JPA es una especificación**, al igual que JDBC.
- En la asignatura se trabaja con la versión **3.2 (Jakarta Persistence)**, publicada en **abril de 2024**.
- **Implementaciones ORM disponibles:** Hibernate, EclipseLink, TopLink, CocoBase, OpenJPA, Kodo, DataNucleus, Amber, …
- **Bases de datos OO puras que también usan JPA como interfaz:** ObjectDB, Versant ODB, Intersystems C, … *(en la diapositiva 27 el nombre aparece cortado como `Intersystems C, ...`, presumiblemente *Intersystems Caché* en el original, pero se mantiene literal según el PDF)*.

## Síntesis y referencias {#sintesis}

- La **desadaptación objeto-relacional** nace de oponer **grafos de objetos** navegados por referencias (OO) frente a **tablas** con integridad referencial, álgebra relacional y `JOIN` (relacional).
- Las **4 diferencias estructurales** son *granularidad*, *identidad*, *subtipado* y *asociaciones* (afectan a clases y tablas).
- Las **3 diferencias dinámicas** son *navegación* (`eager` vs `lazy`), *caché* (contexto de persistencia, 2.º nivel, distribuida) y *concurrencia* (caché por hilo + transacciones en BD).
- Un **ORM** actúa como adaptador configurable (CRUD, portabilidad, consultas, metadatos, caché/carga/transacciones), pero **su rendimiento depende de cómo se configuren el mapeo y las consultas**.
- **JPA** es una especificación; en la asignatura se emplea **Jakarta Persistence 3.2 (abril de 2024)**.

::: pregunta ¿En qué se diferencian `a == b`, `a.equals(b)` y la clave primaria relacional?
`a == b` comprueba si dos referencias apuntan exactamente al mismo objeto en memoria JVM. `a.equals(b)` comprueba equivalencia lógica según la implementación de `equals()`/`hashCode()`. La clave primaria identifica de forma única una fila en la tabla relacional. Dos objetos distintos (`==` falso) pueden representar la misma fila si comparten clave.
:::

::: pregunta ¿Por qué ni `eager` ni `lazy` son siempre la opción ideal sin configurar?
`eager` puede traer muchos más datos de los necesarios y provocar productos cartesianos al unir varias colecciones. `lazy` evita traer datos innecesarios, pero al navegar en bucle puede disparar demasiados `SELECT` sencillos (**problema de las `n+1` consultas**).
:::

::: examen Claves rápidas de esta unidad
1. Clasificar las 7 diferencias en estructurales (4) y dinámicas (3) e indicar su dificultad relativa (p. 4).
2. Explicar el ejemplo de las tres nociones de identidad (`userA` vs `userB`, p. 11) y por qué `equals`/`hashCode` deben usar atributos que nunca cambien (p. 12).
3. Contrastar `eager loading` (producto cartesiano) y `lazy loading` (`n+1` consultas) (p. 19–20).
4. Recordar que cuanto más amplio es el ámbito de caché, mayor es el coste de coherencia (p. 22), y la solución simple de concurrencia: una caché por hilo y transacciones en BD (p. 23).
5. Distinguir que JPA es una **especificación** (versión **3.2**, abril 2024) y EclipseLink/Hibernate son **implementaciones** (p. 27).
:::

**Enlaces al PDF original:**

- [Paradigmas y mapa de diferencias](ES.%20Desadaptacion%20objeto-relacional.pdf#page=2) · [Granularidad](ES.%20Desadaptacion%20objeto-relacional.pdf#page=6) · [Subtipos](ES.%20Desadaptacion%20objeto-relacional.pdf#page=8) · [Identidad](ES.%20Desadaptacion%20objeto-relacional.pdf#page=10) · [Asociaciones y FK](ES.%20Desadaptacion%20objeto-relacional.pdf#page=13) · [Navegabilidad](ES.%20Desadaptacion%20objeto-relacional.pdf#page=17) · [Caché](ES.%20Desadaptacion%20objeto-relacional.pdf#page=21) · [Concurrencia](ES.%20Desadaptacion%20objeto-relacional.pdf#page=23) · [ORM y JPA 3.2](ES.%20Desadaptacion%20objeto-relacional.pdf#page=25).

### Cobertura y notas de revisión

- **Páginas analizadas:** 1–27 (100 % del PDF `ES. Desadaptacion objeto-relacional.pdf`).
- **Figuras extraídas en `figuras/`:** 7 (`pagina-002-desadaptacion-oo-relacional.png`, `pagina-004-diferencias-dificultad.png`, `pagina-006-granularidad-ejemplo.png`, `pagina-008-subtipos-herencia.png`, `pagina-011-tres-nociones-identidad.png`, `pagina-017-navegacion-grafo-memoria.png`, `pagina-019-carga-anticipada-vs-diferida.png`). Se omitieron las fotos decorativas de enchufes/adaptadores de p. 1 y p. 24.
- **Ejemplos originales conservados:** `User`/`Address` + SQL `USERS` (p. 6), `BillingDetail` (p. 8), `userA`/`userB` (p. 11), `Invoice`/`WorkOrder` (p. 14), SQL con FK y `JOIN` (p. 15) y `WorkOrder -> Vehicle -> VehicleType` (p. 17).
- **Ejemplos didácticos añadidos:** 1 bloque corto ilustrando el problema de las `n+1` consultas (sección 3.1) y una explicación didáctica sobre `HashSet`/`HashMap` (sección 2.3).
- **Erratas y límites detectados:** discrepancias en `firstName`/`lastName`/`NAME` y orden de columnas (p. 6), `for (WorkOrder w; ...)` y asignación `Money`→`double` (p. 14), `select` sin proyección (p. 15), orden distinto en p. 4 (*Identidad*/*Subtipado*) frente a p. 8–12 y nombre cortado `Intersystems C, ...` (p. 27).
