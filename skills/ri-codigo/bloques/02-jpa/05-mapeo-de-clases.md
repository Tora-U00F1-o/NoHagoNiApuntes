---
bloque: 02-jpa
unidad: 05-mapeo-de-clases
id_unidad: jpa-mapeo-de-clases
fuente_pdf: ES. Mapeo de clases.pdf
paginas_revisadas: 1-95
estado: Activa
cargar_cuando: mapear entidades, BaseEntity, tipos valor (@Embeddable), claves primarias (@Id/@GeneratedValue/UUID), asociaciones (@OneToMany/@ManyToOne/@OneToOne/@ManyToMany, mappedBy, cascada, orphanRemoval), herencia, @Version, clases asociativas o colecciones (@ElementCollection, @OrderColumn, @OrderBy) en anotaciones o orm.xml
---

# Reglas de código — Mapeo de clases

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Fijar las reglas estrictas de mapeo JPA de entidades, tipos valor, identidad/claves, asociaciones, herencia, control optimista (`@Version`), clases asociativas y colecciones avanzadas (tanto en anotaciones como en `orm.xml`).
- **Reglas críticas (máxima prioridad):**
  - `JPA-U05-MUST-01` y `JPA-U05-MUST-02`: Constructor sin argumentos **`protected`** obligatorio y colecciones declaradas con **interfaces** (`Set<>`, `List<>`, `Collection<>`, `Map<>`).
  - `JPA-U05-MUST-04` y `JPA-U05-MUST-05`: Clave primaria **artificial** (`Long` o `String`/UUID) + **índice único en clave natural**; **`mappedBy` obligatorio** en toda asociación bidireccional.
  - `JPA-U05-MUST-07` y `JPA-U05-MUST-08`: En agregados usar `cascade = CascadeType.ALL` y `orphanRemoval = true`; mantener **`@Version`** gestionado por el mapeador (sin modificarlo manualmente).
  - `JPA-U05-NO-04` y `JPA-U05-NO-07`: Prohibido omitir `mappedBy` en bidireccionales y prohibido usar `cascade` o acceso independiente en `@ElementCollection`.
- **Dependencias con otras fichas:** Implementa el mapeo ORM exigido por [01-introduccion.md](01-introduccion.md) (incluyendo el supuesto de externalización a `orm.xml`), resuelve los retos de [02-desadaptacion-objeto-relacional.md](02-desadaptacion-objeto-relacional.md) y mapea las clases de dominio de [03-modelo-de-dominio-a-java.md](03-modelo-de-dominio-a-java.md).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JPA-U05-MUST-01` | Incluir un **constructor sin argumentos** en toda clase entidad mapeable con visibilidad al menos **`protected`** (la más restrictiva que permite JPA). | Entidades JPA | Verificar existencia de `protected <Entidad>() {}` (o más visible) en cada entidad. | `PDF p. 4-5`, `unidad.md#escenarios-y-requisitos` |
| `JPA-U05-MUST-02` | Declarar los atributos de colección mediante **interfaces** (`Set<>`, `List<>`, `Collection<>`, `Map<>`), nunca con tipos concretos en la declaración del campo. | Entidades y `@Embeddable` | Comprobar que ningún campo persistente está tipado como `HashSet`, `ArrayList`, `HashMap`, etc. | `PDF p. 4-5`, `unidad.md#escenarios-y-requisitos` |
| `JPA-U05-MUST-03` | Asignar al menos un identificador **`@Id`** a toda entidad (simple, o compuesto mediante varios `@Id` + `@IdClass` o un `@EmbeddedId`). | Entidades JPA | Verificar `@Id` en la entidad o en su `@MappedSuperclass` (`BaseEntity`). | `PDF p. 33-34`, `unidad.md#identidad-claves-superclass` |
| `JPA-U05-MUST-04` | En proyectos nuevos (estrategia recomendada), usar **clave artificial** (`Long` o `String`/UUID) como clave primaria y definir **siempre un índice único sobre la clave natural** (`@Column(unique = true)` / `@UniqueConstraint`). | Claves primarias | Revisar que cada entidad usa PK artificial y tiene restricción única sobre su clave natural. | `PDF p. 38, 42`, `unidad.md#identidad-claves-superclass` |
| `JPA-U05-MUST-05` | En toda asociación **bidireccional**, indicar **`mappedBy`** en el lado inverso (`@OneToMany`, `@OneToOne` en el lado que **no** contiene la FK, y uno de los lados de `@ManyToMany`). | Asociaciones bidireccionales | Verificar presencia y nombre exacto del atributo en `mappedBy` en toda pareja bidireccional. | `PDF p. 52-56`, `unidad.md#asociaciones-cascada` |
| `JPA-U05-MUST-06` | Usar **`@AttributeOverride`** cuando una entidad contiene varios atributos del mismo tipo valor `@Embeddable` (p. ej. `subtotal`, `vatAmount`, `total` de tipo `Money`). | Tipos valor repetidos | Comprobar ausencia de nombres de columna duplicados en el DDL generado. | `PDF p. 29`, `unidad.md#entidades-atributos-tipos-valor` |
| `JPA-U05-MUST-07` | En los **agregados** (relaciones todo/parte como `Invoice` → `Charge`), configurar propagación en cascada (**`cascade = CascadeType.ALL`**) y **`orphanRemoval = true`** cuando los miembros deban eliminarse de la BD al quitarlos de la colección. | Raíces de agregado | Comprobar `cascade` y `orphanRemoval` en las asociaciones internas del agregado. | `PDF p. 57-59`, `unidad.md#asociaciones-cascada` |
| `JPA-U05-MUST-08` | Incluir un campo **`@Version`** (`Long` contador o `Timestamp`) en entidades / `BaseEntity` para control optimista de concurrencia, dejándolo gestionado por el mapeador (sin modificarlo manualmente). | Concurrencia optimista | Comprobar `@Version` en `BaseEntity`/entidad y ausencia de *setter* público o escritura manual. | `PDF p. 46, 74-77`, `unidad.md#control-optimista-version` |
| `JPA-U05-MUST-09` | En **clases asociativas** (`Charge`), proteger la unicidad de la pareja mediante **`@UniqueConstraint`** compuesto sobre ambas FKs; si se usa identidad compuesta (`@IdClass`), la clase clave debe implementar `Serializable`, redefinir `equals`/`hashCode` y tener **mismos nombres de campo y tipos del `@Id` referenciado**. | Clases asociativas | Verificar `@UniqueConstraint` compuesto y, si hay `@IdClass`, revisar `Serializable`, nombres, tipos y `equals`/`hashCode`. | `PDF p. 81-82`, `unidad.md#mapeo-clases-asociativas` |
| `JPA-U05-MUST-10` | Centralizar opciones de mapeo comunes a varias entidades (como `@Id` UUID, `@Version` y `equals`/`hashCode` generalizados) en una superclase anotada con **`@MappedSuperclass`** (`BaseEntity`). | Jerarquía base de entidades | Verificar `BaseEntity` anotada con `@MappedSuperclass` y entidades extendiéndola cuando aplica. | `PDF p. 45-46`, `unidad.md#identidad-claves-superclass` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JPA-U05-CONV-01` | Al usar XML, ubicar los metadatos en **`META-INF/orm.xml`** y referenciarlos desde **`META-INF/persistence.xml`** (recordando que **XML prevalece sobre anotaciones**). | `<entity class="uo.ri.cws.domain.Client"><table name="TClients"/>...` | Configuración ORM | `PDF p. 10-11`, `unidad.md#metadatos-y-categorias` |
| `JPA-U05-CONV-02` | Anotar los tipos valor con **`@Embeddable`** (admitiéndose Java `record` en JPA 3.2, como `Address` y `Money`). | `@Embeddable public record Address(...)` | Tipos valor | `PDF p. 7, 28-29`, `unidad.md#escenarios-y-requisitos` |
| `JPA-U05-CONV-03` | Usar `@Table(name = "T...")` para fijar nombres de tabla y `@Enumerated(EnumType.STRING)` cuando la columna almacena el enum como `VARCHAR`. | `@Table(name = "TCLIENTS")`, `@Enumerated(EnumType.STRING)` | Entidades y enums | `PDF p. 6, 19, 24`, `unidad.md#entidades-atributos-tipos-valor` |
| `JPA-U05-CONV-04` | Declarar la opción **`@JoinTable`** en `@ManyToMany` para controlar el nombre de la tabla intermedia y de sus columnas (`joinColumns`, `inverseJoinColumns`). | `@JoinTable(name = "CATEGORY_ITEM", joinColumns = ...)` | Asociaciones N:M | `PDF p. 88`, `unidad.md#asociaciones-avanzadas-colecciones` |
| `JPA-U05-CONV-05` | Usar **`Collection<>`** (inicializado con `ArrayList<>`) para bags, **`List<>` + `@OrderColumn`** cuando importa persistir el orden de inserción, y **`@OrderBy`** solo para ordenar en consulta BD. | `private Collection<Bid> bids = new ArrayList<>();` | Asociaciones `1:N` y `@ElementCollection` | `PDF p. 84-87, 93, 95`, `unidad.md#asociaciones-avanzadas-colecciones` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JPA-U05-NO-01` | Omitir el constructor sin argumentos en una entidad o declararlo `private`. | Es requisito obligatorio de JPA; `protected` es la visibilidad más restrictiva permitida. | Añadir `protected <Entidad>() {}`. | `PDF p. 4-5`, `unidad.md#escenarios-y-requisitos` |
| `JPA-U05-NO-02` | Declarar campos persistentes de colección con clases concretas (`private HashSet<Vehicle> vehicles;`). | Las clases mapeables deben declarar colecciones con interfaces. | Usar `Set<>`, `List<>`, `Collection<>` o `Map<>` en el tipo del atributo. | `PDF p. 4-5`, `unidad.md#escenarios-y-requisitos` |
| `JPA-U05-NO-03` | Dejar que el **usuario** proporcione el valor de una clave artificial. | Tachado expresamente con «¡Nunca!» en la diapositiva 40. | Generar la clave en la aplicación (UUID) o con `@GeneratedValue`. | `PDF p. 40`, `unidad.md#identidad-claves-superclass` |
| `JPA-U05-NO-04` | Omitir **`mappedBy`** en una asociación bidireccional (`@OneToMany` + `@ManyToOne`, `@OneToOne` o `@ManyToMany`). | El mapeador trata ambos extremos como dos asociaciones independientes (p. ej. FK + tabla intermedia en `1:N`). | Añadir `mappedBy = "<nombreAtributo>"` en el lado inverso. | `PDF p. 52-56`, `unidad.md#asociaciones-cascada` |
| `JPA-U05-NO-05` | Usar **`@Temporal`** sobre `LocalDate`, `LocalTime` o `LocalDateTime`. | `@Temporal` solo aplica a `java.util.Date`/`Calendar` y **no se necesita** para los tipos `java.time`. | Omitir `@Temporal` con `LocalDate`/`LocalTime`/`LocalDateTime`. | `PDF p. 25`, `unidad.md#entidades-atributos-tipos-valor` |
| `JPA-U05-NO-06` | Basar `equals()`/`hashCode()` en una clave **`@GeneratedValue`** asignada por el proveedor/BD. | La identidad generada por BD/proveedor es **inestable** hasta el `FLUSH`. | Si se usa `@GeneratedValue`, basar `equals()`/`hashCode()` en la **identidad natural sin setters**; o usar UUID generado en dominio. | `PDF p. 43-44`, `unidad.md#identidad-claves-superclass` |
| `JPA-U05-NO-07` | Configurar `cascade` en `@ElementCollection` o intentar consultar/persistir/actualizar tipos valor de colección independientemente de su propietario. | Son objetos dependientes con propiedad exclusiva; no tienen opción de cascada ni ciclo de vida propio. | Gestionarlos siempre a través de su entidad propietaria. | `PDF p. 91`, `unidad.md#asociaciones-avanzadas-colecciones` |
| `JPA-U05-NO-08` | Modificar manualmente un campo anotado con **`@Version`**. | El campo de versión lo mantiene exclusivamente el mapeador para detectar conflictos (`OptimisticLockException`). | No exponer *setter* y dejar que JPA lo incremente automáticamente. | `PDF p. 76-77`, `unidad.md#control-optimista-version` |
| `JPA-U05-NO-09` | Asumir que `InheritanceType.TABLE_PER_CLASS` es obligatoria en todos los proveedores JPA. | Es una estrategia **opcional** en JPA; algunos proveedores pueden no admitirla. | Preferir `JOINED` o `SINGLE_TABLE` para portabilidad. | `PDF p. 68`, `unidad.md#mapeo-herencia` |
| `JPA-U05-NO-10` | Confiar en **`@OrderBy`** para reordenar elementos añadidos después en memoria o mantener un orden persistente en BD. | `@OrderBy` solo aplica al `ORDER BY` al recuperar desde la BD. | Usar `List<>` + `@OrderColumn` si hay que persistir el orden de inserción. | `PDF p. 86-87`, `unidad.md#asociaciones-avanzadas-colecciones` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### 1. `JPA-U05-NO-04` — Asociación `1:N` bidireccional sin `mappedBy` vs con `mappedBy`

**PROHIBIDO (MAL):**

```java
// Genera FK en TWorkOrders Y tabla intermedia TVehicles_TWorkOrders
public class Vehicle {
    @OneToMany
    private Set<WorkOrder> workOrders = new HashSet<>();
}
public class WorkOrder {
    @ManyToOne
    private Vehicle vehicle;
}
```

**OBLIGATORIO (BIEN):**

```java
public class Vehicle {
    @OneToMany(mappedBy = "vehicle")
    private Set<WorkOrder> workOrders = new HashSet<>();
}
public class WorkOrder {
    @ManyToOne
    private Vehicle vehicle;
}
```

#### 2. `JPA-U05-NO-01` y `JPA-U05-NO-02` — POJO mapeable

**PROHIBIDO (MAL):**

```java
public class Client {
    private HashSet<Vehicle> vehicles = new HashSet<>(); // tipo concreto
    private Client() {}                                  // private: demasiado restrictivo
}
```

**OBLIGATORIO (BIEN):**

```java
public class Client extends BaseEntity {
    @OneToMany(mappedBy = "client")
    private Set<Vehicle> vehicles = new HashSet<>();     // interfaz Set<>
    protected Client() {}                                // protected
}
```

#### 3. `JPA-U05-MUST-06` — Múltiples `@Embeddable` del mismo tipo sin `@AttributeOverride`

**PROHIBIDO (MAL):**

```java
private Money subtotal;   // colisionaría la columna "amount"
private Money total;      // colisionaría la columna "amount"
```

**OBLIGATORIO (BIEN):**

```java
@AttributeOverride(name = "amount", column = @Column(name = "subtotal", precision = 19, scale = 2))
private Money subtotal = Money.ZERO;

@AttributeOverride(name = "amount", column = @Column(name = "total", precision = 19, scale = 2))
private Money total = Money.ZERO;
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JPA-U05-IF-01` | Se mapea una jerarquía de herencia donde las subclases difieren mucho en columnas, no se admiten nulos y se necesita polimorfismo. | Elegir **`InheritanceType.JOINED`** (recomendación general de p. 71). | `PDF p. 69-71`, `unidad.md#mapeo-herencia` |
| `JPA-U05-IF-02` | Las subclases añaden pocas propiedades y se necesitan consultas polimórficas muy eficientes (admitiendo columnas con nulos). | Elegir **`InheritanceType.SINGLE_TABLE`** (estrategia por defecto). | `PDF p. 62-64`, `unidad.md#mapeo-herencia` |
| `JPA-U05-IF-03` | No es necesario conservar orden en una colección `1:N` y se permiten duplicados. | Usar una **bag** (`Collection<>` con `ArrayList<>`) para evitar cargar la colección antes de añadir elementos. | `PDF p. 84-85`, `unidad.md#asociaciones-avanzadas-colecciones` |
| `JPA-U05-IF-04` | Se usa generación de ID por proveedor/BD (`@GeneratedValue`) con `Long`. | Basar `equals()`/`hashCode()` en la **identidad natural** sin *setters* (porque el ID es inestable hasta `FLUSH`). | `PDF p. 43`, `unidad.md#identidad-claves-superclass` |
| `JPA-U05-IF-05` | Se usa UUID generado por el dominio (`String`). | Permitir `equals()`/`hashCode()` generalizados basados en `id` en `BaseEntity` (`@MappedSuperclass`), asumiendo 36 caracteres e índices menos eficientes que `Long`. | `PDF p. 44, 46`, `unidad.md#identidad-claves-superclass` |

## 6. Contratos técnicos exactos

- **Precedencia de metadatos (`PDF p. 11`):** **`META-INF/orm.xml` prevalece sobre las anotaciones**.
- **Atributos de `@Column` (`PDF p. 22`):** `columnDefinition`, `insertable`, `length`, `name`, `nullable`, `precision`, `scale`, `table`, `unique`, `updatable`.
- **Atributos de `@Table` (`PDF p. 19`):** `name`, `catalog`, `schema`, `uniqueConstraints`.
- **Valores de `GenerationType` (`PDF p. 41`):** `AUTO`, `IDENTITY`, `SEQUENCE`, `TABLE`, `UUID`.
- **Valores de `CascadeType` (`PDF p. 58`):** `ALL`, `MERGE`, `PERSIST`, `REFRESH`, `REMOVE`, `DETACH`.
- **Estrategias de `InheritanceType` (`PDF p. 61`):** `SINGLE_TABLE`, `TABLE_PER_CLASS` (opcional), `JOINED`.
- **Claves de `@ElementCollection` (`PDF p. 92-94`):** `Set` → `(owner_id, value)`; `List` + `@OrderColumn` → `(owner_id, position)`; `Map` → `(owner_id, key)`.

## 7. Excepciones, transacciones y ciclo de vida

- **Control optimista (`PDF p. 77`):** al detectar versión distinta en BD antes de actualizar una fila, el proveedor lanza **`OptimisticLockException`** (excepción no comprobada, subclase de `PersistenceException` → `RuntimeException`).
- **Ciclo de vida de agregados (`PDF p. 57-59`):** `CascadeType.ALL` propaga `persist`, `remove`, `merge`, `refresh`, `detach`; `orphanRemoval = true` borra automáticamente en BD las entidades eliminadas de la colección.
- **Ciclo de vida de `@ElementCollection` (`PDF p. 91`):** siempre dependiente del propietario (sin cascada).

## 8. Límites, erratas y ambigüedades de la fuente

- **Erratas en PDF:**
  - `p. 56`: mezcla `Cliente`/`Vehiculo` con los tipos `Vehicle`/`Client`.
  - `p. 59`: `unSettle()` lleva el comentario `// demo code, not a valid solution` y `copy` se crea vacío.
  - `p. 67`: `"fom BillingDetails where owner = ?"`.
  - `p. 77`: jerarquía de excepciones capturada con el paquete histórico `javax.persistence.*` (en JPA 3.2 es `jakarta.persistence.*`).
  - `p. 81`: `@UniqueConstraint` usa `"PAYMENT_ID"` frente a `"PAYMENTMEAN_ID"` en p. 79 y p. 82.
  - `p. 94`: tabla de ejemplo para `Map` reutiliza el título `ITEM_IMAGE`.
- **Anotaciones vs XML:** en `cws_services_jpa` el supuesto acordado de la unidad 1 externaliza mapeos y listeners a `orm.xml`.

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JPA-U05-MUST-01`: ¿Toda entidad tiene constructor sin argumentos al menos `protected`?
- [ ] `PASS / FAIL` — `JPA-U05-MUST-02`: ¿Todas las colecciones persistentes están declaradas con interfaces (`Set<>`, `List<>`, `Collection<>`, `Map<>`)?
- [ ] `PASS / FAIL` — `JPA-U05-MUST-03`: ¿Toda entidad tiene al menos un `@Id` (propio o heredado, simple o compuesto)?
- [ ] `PASS / FAIL` — `JPA-U05-MUST-04`: ¿Se usa clave artificial + índice único sobre la clave natural?
- [ ] `PASS / FAIL` — `JPA-U05-MUST-05`: ¿Toda asociación bidireccional tiene `mappedBy` en el lado inverso?
- [ ] `PASS / FAIL` — `JPA-U05-MUST-06`: ¿Se usa `@AttributeOverride` cuando se repite un `@Embeddable` en la misma entidad?
- [ ] `PASS / FAIL` — `JPA-U05-MUST-07`: ¿Los agregados configuran `cascade = CascadeType.ALL` y `orphanRemoval = true` cuando corresponde?
- [ ] `PASS / FAIL` — `JPA-U05-MUST-08`: ¿Las entidades/BaseEntity incluyen `@Version` sin modificación manual?
- [ ] `PASS / FAIL` — `JPA-U05-MUST-09`: ¿Las clases asociativas tienen `@UniqueConstraint` compuesto y, con `@IdClass`, clase `Serializable` correcta?
- [ ] `PASS / FAIL` — `JPA-U05-MUST-10`: ¿`BaseEntity` está anotada con `@MappedSuperclass` para opciones comunes?
- [ ] `PASS / FAIL` — `JPA-U05-CONV-01`: ¿Los metadatos XML están en `META-INF/orm.xml` referenciados desde `persistence.xml`?
- [ ] `PASS / FAIL` — `JPA-U05-CONV-02`: ¿Los tipos valor están anotados con `@Embeddable`?
- [ ] `PASS / FAIL` — `JPA-U05-CONV-03`: ¿Se usan `@Table(name="T...")` y `@Enumerated(EnumType.STRING)` cuando aplica?
- [ ] `PASS / FAIL` — `JPA-U05-CONV-04`: ¿Las `@ManyToMany` especifican `@JoinTable` cuando se controla tabla/columnas?
- [ ] `PASS / FAIL` — `JPA-U05-CONV-05`: ¿Se elige correctamente `Collection<>` (bag), `List<>` + `@OrderColumn` o `@OrderBy`?
- [ ] `PASS / FAIL` — `JPA-U05-NO-01`: ¿Ausencia de entidades sin constructor sin argumentos o con constructor `private`?
- [ ] `PASS / FAIL` — `JPA-U05-NO-02`: ¿Ausencia de campos de colección declarados con tipos concretos?
- [ ] `PASS / FAIL` — `JPA-U05-NO-03`: ¿Ausencia de claves artificiales proporcionadas por el usuario?
- [ ] `PASS / FAIL` — `JPA-U05-NO-04`: ¿Ausencia de asociaciones bidireccionales sin `mappedBy`?
- [ ] `PASS / FAIL` — `JPA-U05-NO-05`: ¿Ausencia de `@Temporal` sobre `LocalDate`/`LocalTime`/`LocalDateTime`?
- [ ] `PASS / FAIL` — `JPA-U05-NO-06`: ¿Ausencia de `equals`/`hashCode` sobre claves `@GeneratedValue` inestables?
- [ ] `PASS / FAIL` — `JPA-U05-NO-07`: ¿Ausencia de `cascade` o acceso independiente sobre `@ElementCollection`?
- [ ] `PASS / FAIL` — `JPA-U05-NO-08`: ¿Ausencia de escritura manual o *setter* público sobre `@Version`?
- [ ] `PASS / FAIL` — `JPA-U05-NO-09`: ¿Ausencia de dependencia ciega en `TABLE_PER_CLASS`?
- [ ] `PASS / FAIL` — `JPA-U05-NO-10`: ¿Ausencia de suposiciones de que `@OrderBy` reordena en memoria o persiste orden?
- [ ] `PASS / FAIL` — `JPA-U05-IF-01`: (O `N/A`) Subclases dispares sin nulos y con polimorfismo → ¿`JOINED`?
- [ ] `PASS / FAIL` — `JPA-U05-IF-02`: (O `N/A`) Pocas propiedades extra y polimorfismo rápido admitiendo nulos → ¿`SINGLE_TABLE`?
- [ ] `PASS / FAIL` — `JPA-U05-IF-03`: (O `N/A`) `1:N` sin orden y con duplicados → ¿bag (`Collection`/`ArrayList`)?
- [ ] `PASS / FAIL` — `JPA-U05-IF-04`: (O `N/A`) Con `@GeneratedValue` `Long` → ¿`equals`/`hashCode` sobre identidad natural sin *setters*?
- [ ] `PASS / FAIL` — `JPA-U05-IF-05`: (O `N/A`) Con UUID de dominio → ¿`equals`/`hashCode` en `BaseEntity`?
