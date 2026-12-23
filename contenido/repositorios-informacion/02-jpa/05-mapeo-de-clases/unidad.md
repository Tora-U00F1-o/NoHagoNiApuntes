---
asignatura: Repositorios de Información
titulo: Mapeo de clases
resumen: Mapeo objeto-relacional completo en JPA: requisitos POJO, metadatos con anotaciones y orm.xml, entidades y tipos valor, estrategias de clave y @MappedSuperclass, asociaciones con mappedBy/cascada/orphanRemoval, herencia, control optimista (@Version), clases asociativas y colecciones avanzadas.
fuente: ES. Mapeo de clases.pdf
---

# Mapeo de clases

Esta unidad (la más extensa del bloque JPA, con **95 diapositivas**) explica cómo indicar al mapeador ORM la correspondencia exacta entre un modelo de dominio Java y un esquema relacional. Recorre escenarios *greenfield* y *brownfield*, requisitos de clases mapeables, metadatos (**anotaciones** y **`orm.xml`**), entidades y tipos valor, estrategias de **identidad y claves**, **asociaciones** (`mappedBy`, cascadas, huérfanos), **herencia**, **control optimista de concurrencia (`@Version`)**, **clases asociativas** y **colecciones avanzadas**.

[Abrir el documento original](ES.%20Mapeo%20de%20clases.pdf).

::: cifras
95 | diapositivas originales
11 | categorías de anotaciones JPA
3 | estrategias de mapeo de herencia
6 | tipos de propagación en cascada (`CascadeType`)
:::

## Contenido {#contenido}

- [1. Escenarios de mapeo y requisitos de clases Java mapeables](#escenarios-y-requisitos)
- [2. Metadatos: anotaciones, `orm.xml` y categorías](#metadatos-y-categorias)
- [3. Mapeo básico de entidades, atributos y tipos valor](#entidades-atributos-tipos-valor)
- [4. Identidad, generación de claves y `@MappedSuperclass`](#identidad-claves-superclass)
- [5. Asociaciones, `mappedBy`, cascada y eliminación de huérfanos](#asociaciones-cascada)
- [6. Estrategias de mapeo de herencia](#mapeo-herencia)
- [7. Control optimista de concurrencia (`@Version`)](#control-optimista-version)
- [8. Mapeo de clases asociativas](#mapeo-clases-asociativas)
- [9. Asociaciones avanzadas y colecciones de tipos valor](#asociaciones-avanzadas-colecciones)
- [Síntesis y referencias](#sintesis)

## 1. Escenarios de mapeo y requisitos de clases Java mapeables {#escenarios-y-requisitos}

[Ver diapositivas 2–7](ES.%20Mapeo%20de%20clases.pdf#page=2).

![Mapa mental del mapeo JPA](figuras/pagina-002-mapa-mental-mapeo-jpa.png)

*Figura 1. Mapa general del tema de mapeo de clases en JPA (página real 2). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=2).*

### Escenarios de mapeo (p. 3)

| Escenario | Situación | Quién manda en el esquema |
| --- | --- | --- |
| **Proyecto nuevo (*greenfield*)** | Diseño no condicionado por versiones anteriores | **El mapeador genera el esquema de la BD** |
| **Sistema existente (*brownfield* / legacy)** | Se amplía o actualiza un sistema con BD y datos existentes | **El mapeo debe adaptarse a la BD existente** (quizá compleja) |

### Requisitos para mapear una clase Java (p. 4–5)

Son clases Java normales (**POJO**), pero deben cumplir dos requisitos estructurales:

1. **Constructor sin argumentos obligatorio:** la visibilidad más restrictiva que permite JPA es **`protected`** (p. 5: `protected Client() {}`).
2. **Colecciones declaradas con interfaces:** `Set<>`, `List<>`, `Collection<>`, `Map<>` (no tipos concretos como `HashSet<>` en el atributo).

La información adicional para persistencia se añade como **metadatos** mediante `@Anotaciones` o **`xml`**.

```java title="Entidad Client y tipo valor Address (Java record)" origen="diapositivas 6–7"
@Entity
@Table(name = "TCLIENTS")
public class Client extends BaseEntity {

    @AttributeOverride(name = "nif", column = @Column(unique = true, length = 9))
    private Nif nif;
    private FullName fullName;
    private Email email;
    private PhoneNumber phone;
    private Address address;

    @OneToMany(mappedBy = "client")
    private Set<PaymentMean> paymentMeans = new HashSet<>();

    @OneToMany(mappedBy = "client")
    private Set<Vehicle> vehicles = new HashSet<>();

    // ---- Constructors ----
    protected Client() {}
}

@Embeddable
public record Address(
        String street,
        String city,
        String country,
        String postalCode
) {
    public Address {
        street = normalize(street);
        city = normalize(city);
        country = normalize(country);
        postalCode = normalize(postalCode);

        ArgumentChecks.isTrue(isValid(street, city, country, postalCode),
                "Street, city, country and postal code are required");
    }
}
```

## 2. Metadatos: anotaciones, `orm.xml` y categorías {#metadatos-y-categorias}

[Ver diapositivas 8–16](ES.%20Mapeo%20de%20clases.pdf#page=8).

- **Anotaciones (p. 9):** introducidas en Java 5 (`@Entity`, `@Embeddable`, `@Id`, etc.). Cómodas y compiladas (detección temprana de errores).
- **XML (`META-INF/orm.xml`, p. 10–11):** se referencia desde `META-INF/persistence.xml`. **XML prevalece sobre las anotaciones**, permitiendo que durante el despliegue un administrador ajuste el rendimiento sin modificar el código fuente.

*(Nota de coherencia con la unidad 1: en el mapa de `cws_services_jpa` de [Introducción](?u=repositorios-informacion%2Fjpa-introduccion#evolucion-arquitectonica), se acordó externalizar mapeos y registro de listeners a XML; este tema explica el catálogo de conceptos mediante anotaciones por ser más compactas y didácticas, y recuerda que todo ello es expresable y sobrescribible en `orm.xml`.)*

```xml title="Ejemplo de metadatos en orm.xml para Client" origen="diapositiva 10"
<entity class="uo.ri.cws.domain.Client">
    <table name="TClients"/>
    <attributes>
        <basic name="dni" optional="false">
            <column unique="true"/>
        </basic>
        <basic name="name" optional="false"/>
        <basic name="surname" optional="false"/>

        <one-to-many name="paymentMeans" mapped-by="client" />
        <one-to-many name="vehicles" mapped-by="client" />
    </attributes>
</entity>
```

![Tabla comparativa entre anotaciones y XML](figuras/pagina-012-anotaciones-vs-xml.png)

*Figura 2. Ventajas e inconvenientes de anotaciones frente a XML (página real 12). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=12).*

### Categorías de anotaciones JPA (p. 14–16)

Las 11 categorías que enumera la página 14 son: *Entidad*, *Esquema de la base de datos*, *Identidad*, *Mapeos directos*, *Mapeo de relaciones*, *Composición*, *Herencia*, *Bloqueo*, *Ciclo de vida*, *Gestor de entidades* y *Consultas*.

![Anotaciones JPA por categoría, parte 1](figuras/pagina-015-anotaciones-categorias-1.png)

*Figura 3. Anotaciones de Entity, Database Schema Attributes, Identity, Direct Mappings y Relationship Mappings (página real 15). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=15).*

![Anotaciones JPA por categoría, parte 2](figuras/pagina-016-anotaciones-categorias-2.png)

*Figura 4. Anotaciones de Composition, Inheritance, Locking, Lifecycle Callback Events, Entity Manager y Queries (página real 16). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=16).*

## 3. Mapeo básico de entidades, atributos y tipos valor {#entidades-atributos-tipos-valor}

[Ver diapositivas 17–31](ES.%20Mapeo%20de%20clases.pdf#page=17).

- **Entidades (p. 18–19):** una entidad siempre se mapea a una tabla (o varias, en casos poco frecuentes). Se marca con **`@Entity`** y opcionalmente **`@Table`** (`name`, `catalog`, `schema`, `uniqueConstraints`). Por defecto, la tabla tiene el mismo nombre que la clase.
- **Cómo persiste el mapeador cada atributo (p. 20):**
  1. **Tipos Java básicos** (`String`, `Double`, `Long`, `Date`, `LocalDate`, `Integer`, `Short`, `Boolean`, `Byte`…): el mapeador sabe mapearlos directamente.
  2. **Tipos valor del dominio:** sus atributos se incrustan en la tabla de la entidad (`@Embeddable` en la clase o `@Embedded` en el atributo).
  3. **Extremos de asociaciones:** clave ajena a la tabla de la otra entidad.
  4. **Resto de casos:** serialización (el tipo debe implementar `Serializable`).

### Anotaciones de mapeo directo

| Anotación | Página | Función y detalles clave |
| --- | --- | --- |
| **`@Column`** | p. 21–22 | Aporta información DDL (`name`, `nullable`, `unique`, `length`, `precision`, `scale`, `insertable`, `updatable`, `table`, `columnDefinition`). Sin ella, la columna toma el nombre del atributo. |
| **`@Basic`** | p. 23 | Para tipos básicos Java (primitivos, wrappers, `String`, `BigInteger`, `BigDecimal`, fechas, `byte[]`, `char[]`, enums, `Serializable`). Admite `fetch` (`FetchType`) y `optional` (`boolean`). |
| **`@Enumerated`** | p. 24 | Controla cómo se almacena un `enum`: **`EnumType.ORDINAL`** (`INTEGER`, por defecto) o **`EnumType.STRING`** (`VARCHAR`). |
| **`@Temporal`** | p. 25 | Formato BD (`DATE`, `TIME`, `TIMESTAMP`) para `java.util.Date`, `java.util.Calendar`, etc. **No se necesita para `LocalDate`, `LocalTime` ni `LocalDateTime`.** |
| **`@Lob`** | p. 31 | Objetos binarios grandes (p. ej. imágenes `byte[]`); suele acompañarse de `@Basic(fetch = LAZY)`. |
| **`@Transient`** | p. 31 | Marca un atributo como **no persistente** (por defecto todos son persistentes). |

### Tipos valor (`@Embeddable`, `@AttributeOverride`, `@ElementCollection`)

- **Como atributo (p. 26–28):** sus atributos se incrustan como columnas en la tabla de la entidad. Los atributos del `@Embeddable` también admiten `@Basic`, `@Column`, `@Lob`, `@Temporal` y `@Enumerated`.
- **Como agregado / composición UML (p. 26, 30):** requiere otra tabla con clave ajena a la PK de la entidad propietaria (`@ElementCollection` + `@CollectionTable`).

![Dos atributos de tipo valor Address incrustados como columnas en la tabla USERS](figuras/pagina-027-tipos-valor-incrustados-tabla.png)

*Figura 5. `User` con dos atributos `Address` (`home` y `billing`) desplegados en columnas separadas en `USERS` (página real 27). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=27).*

Cuando una entidad tiene **varios atributos del mismo tipo valor**, se usa **`@AttributeOverride`** para evitar nombres de columna duplicados en el DDL (p. 29):

```java title="Desambiguación de columnas con @AttributeOverride en Invoice" origen="diapositiva 29"
@Entity
@Table(name = "TINVOICES")
public class Invoice extends BaseEntity {
    @Column(unique = true) private long number;
    private LocalDate date;

    @AttributeOverride(name = "amount", column = @Column(name = "subtotal", precision = 19, scale = 2))
    private Money subtotal = Money.ZERO; // cents

    @AttributeOverride(name = "value", column = @Column(name = "vatRate"))
    private Percentage vatRate = Percentage.ofPercent(21); // defaults to 21%

    @AttributeOverride(name = "amount", column = @Column(name = "vatAmount", precision = 19, scale = 2))
    private Money vatAmount = Money.ZERO; // cents

    @AttributeOverride(name = "amount", column = @Column(name = "total", precision = 19, scale = 2))
    private Money total = Money.ZERO; // cents
}
```

## 4. Identidad, generación de claves y `@MappedSuperclass` {#identidad-claves-superclass}

[Ver diapositivas 32–46](ES.%20Mapeo%20de%20clases.pdf#page=32).

- **Todas las entidades deben tener al menos un `@Id`** (p. 33–34).
- Para **claves compuestas**: varios `@Id` + **`@IdClass`**, o un **`@EmbeddedId`**.
- **Las tres nociones de identidad** (`a == b`, `a.equals(b)`, `a.getId().equals(b.getId())`) coinciden dentro del **contexto de persistencia** («contexto de identidad garantizada», p. 34).

### Clave natural frente a clave artificial (p. 35–38)

Una clave nunca puede ser `NULL`, es única por fila e idealmente nunca cambia. Las **claves naturales** (NIF, NSS, matrícula) acaban causando problemas como PK (¿y si el usuario comete una errata y hay que cambiarla?, p. 37).

::: examen Estrategia recomendada de clave primaria (p. 38)
- Usar **claves artificiales** como claves primarias (`Long` para índices eficientes o `String`). Siempre posible en proyectos nuevos; quizá no en sistemas existentes.
- **Definir siempre un índice único sobre la clave natural** para evitar repeticiones.
:::

### Generación de claves artificiales (p. 39–44)

¿Quién la genera? **El usuario: ¡nunca!** (p. 40). Las opciones válidas son la **aplicación** (UUID) o el **mapeador/BD** (`@GeneratedValue`):

| `GenerationType` (p. 41) | Cómo genera el valor |
| --- | --- |
| **`AUTO`** | El proveedor elige una estrategia adecuada para la BD. |
| **`IDENTITY`** | Columna identidad de la base de datos. |
| **`SEQUENCE`** | Secuencia de la base de datos. |
| **`TABLE`** | Tabla auxiliar subyacente para garantizar unicidad. |
| **`UUID`** | El proveedor genera un identificador universal (`java.util.UUID` o `String`). |

| Enfoque | Ventajas | Inconvenientes / consecuencias en `equals`/`hashCode` |
| --- | --- | --- |
| **`@GeneratedValue` por proveedor/BD (`Long`)** (p. 43) | Índices eficientes; libera al programador | **Identidad inestable** (puede no asignarse hasta el `FLUSH`). Por ello **`hashCode()` y `equals()` deben basarse en la identidad natural** (sin *setters*). |
| **UUID generado por el dominio (`String`)** (p. 44) | **Identidad estable desde la creación**; `equals`/`hashCode` generalizables en superclase; único universalmente (referencias externas); impredecible (seguridad) | 36 caracteres (más espacio) e índices menos eficientes que `Long`. |

### `@MappedSuperclass` y `BaseEntity` (p. 45–46)

Permite definir en una clase base opciones de mapeo comunes a varias entidades:

```java title="Clase base BaseEntity con UUID, @Version y equals/hashCode generalizados" origen="diapositiva 46"
@MappedSuperclass
public abstract class BaseEntity {

    @Id private String id = UUID.randomUUID().toString();
    @Version private Long version;

    public String getId() {
        return id;
    }

    public Long getVersion() {
        return version;
    }

    @Override
    public int hashCode() {
        final int prime = 31;
        int result = 1;
        result = prime * result + ((id == null) ? 0 : id.hashCode());
        return result;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj)
            return true;
        if (obj == null)
            return false;
        ...
    }
}
```

## 5. Asociaciones, `mappedBy`, cascada y eliminación de huérfanos {#asociaciones-cascada}

[Ver diapositivas 47–59](ES.%20Mapeo%20de%20clases.pdf#page=47).

La página 48 recuerda mantener coherentes ambos extremos usando una **clase específica** (`Associations.Pays.link(c, pm);` / `Associations.Pays.unlink(pm);`). En JPA existen `1:1`, `N:M`, y las direccionales `1:N` y `N:1` (p. 49).

| Tipo de asociación | Páginas | Esquema relacional generado | Uso de `mappedBy` |
| --- | --- | --- | --- |
| **`@ManyToOne` unidireccional** | p. 50 | FK `Vehicle_Id` en `TWorkOrders` | No aplica |
| **`@OneToMany` unidireccional** | p. 51 | **Tabla intermedia** `TVehicles_TWorkOrders` | No aplica |
| **`@OneToMany` + `@ManyToOne` bidireccional** | p. 52–53 | FK `Vehicle_Id` en `TWorkOrders` | Obligatorio en `@OneToMany(mappedBy = "vehicle")` |
| **`@OneToOne` bidireccional** | p. 55 | FK `<<UNIQUE>>` en `USERS` | Obligatorio en el lado que **no** contiene la FK (`Address`) |
| **`@ManyToMany` bidireccional** | p. 56 | Tabla intermedia `TVehicles_TClients` | Obligatorio en uno de los dos lados (`mappedBy = "clients"`) |

![Muchos a uno unidireccional](figuras/pagina-050-muchos-a-uno-unidireccional.png)

*Figura 6. Asociación `@ManyToOne` unidireccional (página real 50). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=50).*

![Uno a muchos unidireccional con tabla intermedia](figuras/pagina-051-uno-a-muchos-unidireccional.png)

*Figura 7. Asociación `@OneToMany` unidireccional: genera tabla intermedia (página real 51). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=51).*

![Uno a muchos bidireccional con mappedBy](figuras/pagina-052-uno-a-muchos-bidireccional.png)

*Figura 8. Asociación bidireccional correctamente emparejada con `mappedBy = "vehicle"` (página real 52). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=52).*

![Error de omitir mappedBy generando doble asociación](figuras/pagina-054-sin-mappedby-doble-asociacion.png)

*Figura 9. **Sin `mappedBy`**, el mapeador trata ambos extremos como dos asociaciones independientes y crea FK + tabla intermedia (página real 54). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=54).*

![Uno a uno bidireccional con clave ajena](figuras/pagina-055-uno-a-uno-clave-ajena.png)

*Figura 10. Asociación `@OneToOne` bidireccional: `mappedBy` se coloca en el lado que **no** contiene la clave ajena (página real 55). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=55).*

*(Nota sobre errata en p. 56: el código de la diapositiva 56 alterna los nombres `Cliente`/`Vehiculo` con los tipos `Vehicle`/`Client`.)*

### Persistencia en cascada y eliminación de huérfanos (p. 57–59)

En los **agregados** (relaciones todo/parte), las operaciones de persistencia deben propagarse desde la raíz a sus miembros internos. Los 6 valores de `CascadeType` (p. 58) son: **`ALL`**, **`MERGE`**, **`PERSIST`**, **`REFRESH`**, **`REMOVE`** y **`DETACH`**.

```java title="Cascada y orphanRemoval en el agregado Invoice" origen="diapositivas 57 y 59"
@Entity
@Table(name = "TINVOICES")
public class Invoice extends BaseEntity {
    @Column(unique = true) private long number;

    @OneToMany(
        mappedBy = "invoice",
        cascade = CascadeType.ALL,
        orphanRemoval = true
    )
    private Set<Charge> charges = new HashSet<>();
}
```

- **`orphanRemoval = true` (p. 59):** elimina automáticamente de la BD los cargos (`Charge`) al quitarlos de la colección `charges`. *(En la parte inferior de p. 59 el método `unSettle()` lleva el comentario `// demo code, not a valid solution`, donde además `copy` se inicializa vacío.)*

## 6. Estrategias de mapeo de herencia {#mapeo-herencia}

[Ver diapositivas 60–72](ES.%20Mapeo%20de%20clases.pdf#page=60).

JPA ofrece tres estrategias para simular jerarquías de clases en tablas relacionales:

| Estrategia | Tablas | Ventajas | Inconvenientes | Cuándo usarla |
| --- | --- | --- | --- | --- |
| **`SINGLE_TABLE`** *(por defecto, p. 62–65)* | **1** tabla para toda la jerarquía + columna discriminadora | Sencilla y eficiente; consultas polimórficas rápidas; fácil añadir/quitar atributos | Columnas no comunes admiten **nulos**; complica consultas; **desperdicio de espacio** | Pocas propiedades específicas en subclases y necesidad de polimorfismo eficiente |
| **`TABLE_PER_CLASS`** *(opcional en JPA, p. 66–68)* | **1** tabla por cada clase **no abstracta** (repite columnas comunes) | Evita nulos | FKs polimórficas repetidas; polimorfismo lento (**varios `SELECT` con `UNION`**); cambios en base se propagan | Cuando las consultas polimórficas no son necesarias o críticas *(puede no estar soportada)* |
| **`JOINED`** *(p. 69–72)* | **1** tabla por cada clase (**abstracta o no**), unidas por PK/FK | Modelo **totalmente normalizado**; sin nulos; admite polimorfismo; cambios en base aislados | Consultas polimórficas requieren **`JOIN`** (menos eficientes que `SINGLE_TABLE`) | **En la mayoría de casos**, sobre todo si las subclases difieren en columnas, no se admiten nulos y se necesita polimorfismo |

![Herencia SINGLE_TABLE](figuras/pagina-062-herencia-single-table.png)

*Figura 11. `InheritanceType.SINGLE_TABLE`: una tabla `BILLING_DETAILS` con columna discriminadora (página real 62). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=62).*

![Herencia TABLE_PER_CLASS](figuras/pagina-067-herencia-table-per-class.png)

*Figura 12. `InheritanceType.TABLE_PER_CLASS`: tablas `CREDIT_CARD` y `BANK_ACCOUNT` con columnas repetidas (página real 67; errata tipográfica `"fom BillingDetails..."` en la imagen original). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=67).*

![Herencia JOINED](figuras/pagina-070-herencia-joined.png)

*Figura 13. `InheritanceType.JOINED`: tablas normalizadas enlazadas por PK/FK (página real 70). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=70).*

```java title="Declaración de SINGLE_TABLE (p. 65) y JOINED (p. 72)" origen="diapositivas 65 y 72"
// SINGLE_TABLE (estrat. por defecto; @DiscriminatorColumn y @DiscriminatorValue son opcionales)
@Entity
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(
    name = "BILLING_DETAILS_TYPE",
    discriminatorType = DiscriminatorType.STRING
)
public abstract class BillingDetails {
    @Id @GeneratedValue
    private Long id = null;
    private String owner;
    ...
}

@Entity
@DiscriminatorValue("CC")
public class CreditCard extends BillingDetails {
    private String number;
    ...
}

// JOINED
@Entity
@Inheritance(strategy = InheritanceType.JOINED)
public abstract class BillingDetails {
    @Id @GeneratedValue
    private Long id = null;
    ...
}

@Entity
public class BankAccount extends BillingDetails { ... }
```

## 7. Control optimista de concurrencia (`@Version`) {#control-optimista-version}

[Ver diapositivas 73–77](ES.%20Mapeo%20de%20clases.pdf#page=73).

En conversaciones largas que abarcan varias transacciones (p. 74), dos usuarios pueden leer el mismo dato (`D1`) y sobrescribirse (**actualización perdida**).

![Comparación entre bloqueo pesimista y control optimista con versiones](figuras/pagina-075-bloqueo-pesimista-vs-optimista.png)

*Figura 14. Bloqueo pesimista (`lock`/`unlock`) frente a control optimista mediante versión (`v1.0` → `v2.0` → `ROLLBACK`) (página real 75). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=75).*

- El **control optimista** añade un campo anotado con **`@Version`** (`Long` contador o `Timestamp` de última modificación) en las entidades o en `BaseEntity` (p. 76):
  - Sirve para detectar cambios entre los estados `detached` y `persistent`.
  - **Lo mantiene automáticamente el mapeador**: lo actualiza con cada modificación de la fila.
  - Antes de actualizar, el mapeador compara la versión de la entidad con la de la BD; si difieren, lanza **`OptimisticLockException`** (excepción **no comprobada**, subclase de `PersistenceException` → `RuntimeException`, p. 77). *(Nota: la captura de jerarquía en p. 77 muestra el paquete histórico `javax.persistence.*`; en JPA 3.2 el paquete es `jakarta.persistence.*`.)*

## 8. Mapeo de clases asociativas {#mapeo-clases-asociativas}

[Ver diapositivas 78–82](ES.%20Mapeo%20de%20clases.pdf#page=78).

![Mapeo UML y relacional de la clase asociativa Charge](figuras/pagina-079-mapeo-clases-asociativas.png)

*Figura 15. Clase asociativa `Charge` mapeada como tabla `TCHARGES` con claves ajenas a `TINVOICES` y `TPAYMENTMEANS` y columna adicional `AMOUNT` (página real 79). [Ver figura en el PDF](ES.%20Mapeo%20de%20clases.pdf#page=79).*

Existen dos alternativas de clave primaria para mapear una clase asociativa (p. 80–82):

```java title="Alternativa 1: identidad artificial + índice único compuesto (p. 81)" origen="diapositiva 81"
@Entity
@Table(name = "TCharges", uniqueConstraints = {
    @UniqueConstraint(columnNames = { "INVOICE_ID", "PAYMENT_ID" })
})
public class Charge {
    @Id private String id = UUID.randomUUID().toString();

    @ManyToOne private Invoice invoice;
    @ManyToOne private PaymentMean paymentMean;
    private double amount = 0.0;

    Charge() {}
}
```

```java title="Alternativa 2: identidad compuesta con @IdClass (p. 82)" origen="diapositiva 82"
@Entity
@Table(
    name = "TCharges",
    uniqueConstraints = {
        @UniqueConstraint(columnNames = { "INVOICE_ID", "PAYMENTMEAN_ID" })
    }
)
@IdClass(ChargeKey.class)
public class Charge {
    @Id @ManyToOne private Invoice invoice;
    @Id @ManyToOne private PaymentMean paymentMean;
    private double amount = 0.0;
    ...
}

public class ChargeKey implements Serializable {
    private String invoice;      // mismo nombre que en Charge y tipo del @Id de Invoice
    private String paymentMean;  // mismo nombre que en Charge y tipo del @Id de PaymentMean
    // hashCode & equals
}
```

*(Errata detectada en p. 81: la columna aparece escrita `"PAYMENT_ID"`, mientras que en el diagrama p. 79 y en p. 82 aparece `"PAYMENTMEAN_ID"`.)*

## 9. Asociaciones avanzadas y colecciones de tipos valor {#asociaciones-avanzadas-colecciones}

[Ver diapositivas 83–95](ES.%20Mapeo%20de%20clases.pdf#page=83).

### Opciones avanzadas en asociaciones (`1:N` y `N:M`)

| Tipo / anotación | Páginas | Comportamiento y clave |
| --- | --- | --- |
| **Bag** (`Collection<>` con `ArrayList<>`) | p. 84–85 | Colección **sin orden** que **permite duplicados**. **Más eficiente**: no hace falta cargar la colección antes de añadir un elemento. |
| **`List<>` + `@OrderColumn`** | p. 86 | Persiste el **orden de inserción** en una columna adicional (p. ej. `BID_POSITION`). |
| **`@OrderBy`** | p. 87 | Ordena al recuperar **desde la BD** (sin parámetros: por PK). **No reordena automáticamente** los elementos añadidos después en memoria ni mantiene su orden en BD. |
| **`@ManyToMany` + `@JoinTable`** | p. 88 | Especifica el nombre de la tabla intermedia (`name`), `joinColumns` e `inverseJoinColumns`. |

### Colecciones de tipos valor (`@ElementCollection`, p. 90–95)

Sirve para conjuntos, bags, listas y mapas de tipos valor o `@Embeddable` (similar a `@OneToMany`, pero con tipos valor, no entidades).

**Limitaciones estrictas (p. 91):**

- **No se pueden consultar, persistir ni actualizar de forma independiente** de su clase propietaria (objetos dependientes con propiedad exclusiva / composición).
- **No hay opción de cascada:** se persisten, actualizan y eliminan junto con su clase propietaria.

| Colección | Página | Clave compuesta de la tabla de colección |
| --- | --- | --- |
| **`Set<String>`** | p. 92 | `(ITEM_ID, FILENAME)` — evita duplicados del mismo `ITEM`. |
| **`List<String>` + `@OrderColumn(name = "POSITION")`** | p. 93 | `(ITEM_ID, POSITION)` — conserva el orden. |
| **`Map<String, String>`** | p. 94 | `(ITEM_ID, PROPERTIES_KEY)` — conserva las claves del mapa; sin duplicados. *(Errata menor: la tabla de ejemplo reutiliza el título `ITEM_IMAGE`.)* |
| **`@OrderBy("DESC")` sobre `Set<String>`** | p. 95 | Se ordena en la BD con `ORDER BY`; incluso para un `Set`, el proveedor usa una implementación que conserva el orden de recuperación. |

## Síntesis y referencias {#sintesis}

- **POJO mapeable:** constructor sin argumentos al menos **`protected`** y colecciones declaradas con **interfaces** (`Set<>`, `List<>`, `Collection<>`, `Map<>`).
- **Metadatos:** anotaciones (cómodas, validadas al compilar) vs `META-INF/orm.xml` (**prevalece sobre anotaciones**, deja el código limpio y permite ajustes en despliegue).
- **Claves:** preferir **clave artificial** (`Long` o `String`/UUID) + **índice único en la clave natural**. Si el ID lo genera el proveedor (`@GeneratedValue`), su identidad es inestable hasta `FLUSH` y `equals`/`hashCode` deben usar la identidad natural; si es **UUID de dominio**, es estable desde la creación (`BaseEntity`).
- **Asociaciones bidireccionales:** **`mappedBy` obligatorio** en el lado inverso (`@OneToMany`, `@OneToOne` sin FK, `@ManyToMany`). En agregados: `cascade = CascadeType.ALL` y `orphanRemoval = true`.
- **Herencia:** `SINGLE_TABLE` (por defecto, rápida, con nulos), `TABLE_PER_CLASS` (opcional, `UNION`) y **`JOINED`** (normalizada, recomendada en la mayoría de casos).
- **Concurrencia optimista:** `@Version` mantenido por el mapeador → lanza `OptimisticLockException` (no comprobada) si hay conflicto.

::: pregunta ¿Qué ocurre si se omite `mappedBy` en una asociación `@OneToMany` + `@ManyToOne` bidireccional?
El mapeador trata ambos extremos como **dos asociaciones independientes**: genera la clave ajena `Vehicle_Id` en `TWorkOrders` **y además** una tabla intermedia `TVehicles_TWorkOrders` (p. 54).
:::

::: pregunta ¿Por qué `@ElementCollection` no tiene atributo `cascade`?
Porque sus elementos son **tipos valor dependientes** con propiedad exclusiva de su entidad propietaria: no tienen existencia ni ciclo de vida propios y siempre se persisten, actualizan y eliminan junto con ella (p. 91).
:::

::: examen Claves rápidas de esta unidad
1. Constructor sin argumentos `protected` + colecciones con interfaces + `@Entity`/`@Table` + `@Temporal` no necesario para `LocalDate`/`LocalTime`/`LocalDateTime`.
2. **XML (`orm.xml`) prevalece sobre las anotaciones** (p. 11).
3. Clave artificial + índice único en clave natural; `@GeneratedValue` (inestable hasta `FLUSH`) vs UUID de dominio (estable) y `BaseEntity` con `@MappedSuperclass` (p. 38–46).
4. `mappedBy` en `1:N`, `1:1` (lado sin FK) y `N:M`; `CascadeType.ALL` + `orphanRemoval = true` en agregados (p. 52–59).
5. Comparativa de las 3 estrategias de herencia (`SINGLE_TABLE`, `TABLE_PER_CLASS`, `JOINED`, p. 61–72) y control optimista con `@Version` (p. 74–77).
6. Diferencia entre `bag` (`Collection`), `List` con `@OrderColumn` y `@OrderBy` (p. 84–87, 95).
:::

**Enlaces al PDF original:**

- [Escenarios y requisitos POJO](ES.%20Mapeo%20de%20clases.pdf#page=3) · [Anotaciones vs XML](ES.%20Mapeo%20de%20clases.pdf#page=9) · [Entidades y tipos valor](ES.%20Mapeo%20de%20clases.pdf#page=18) · [Claves y `BaseEntity`](ES.%20Mapeo%20de%20clases.pdf#page=33) · [Asociaciones y `mappedBy`](ES.%20Mapeo%20de%20clases.pdf#page=48) · [Cascada y huérfanos](ES.%20Mapeo%20de%20clases.pdf#page=57) · [Herencia](ES.%20Mapeo%20de%20clases.pdf#page=61) · [`@Version`](ES.%20Mapeo%20de%20clases.pdf#page=74) · [Clases asociativas](ES.%20Mapeo%20de%20clases.pdf#page=79) · [Colecciones avanzadas](ES.%20Mapeo%20de%20clases.pdf#page=84).

### Cobertura y notas de revisión

- **Páginas analizadas:** 1–95 (100 % del PDF `ES. Mapeo de clases.pdf`, idéntico SHA-256 a `ES. Mapeo de clases (1).pdf`).
- **Figuras extraídas en `figuras/`:** 15 (`pagina-002`, `012`, `015`, `016`, `027`, `050`, `051`, `052`, `054`, `055`, `062`, `067`, `070`, `075`, `079`). Se omitieron las fotos decorativas de p. 3.
- **Erratas y límites detectados:** `Cliente`/`Vehiculo` mezclado con `Vehicle`/`Client` (p. 56), `unSettle()` marcado como `demo code` con `copy` vacío (p. 59), `"fom BillingDetails..."` (p. 67), paquete histórico `javax.persistence` (p. 77), `"PAYMENT_ID"` frente a `"PAYMENTMEAN_ID"` (p. 81) y título `ITEM_IMAGE` reutilizado en el mapa (p. 94).
