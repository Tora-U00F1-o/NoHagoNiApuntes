---
asignatura: Repositorios de Información
titulo: Mapeo de clases — claves de examen
resumen: Qué dominar, distinguir, aplicar y evitar en Mapeo de clases, con reglas clave, errores frecuentes y enlaces a los apuntes y test.
fuente: ES. Mapeo de clases.pdf
---

# Mapeo de clases — claves de examen

Esta guía complementa al [resumen de primera lectura](?u=repositorios-informacion%2Fjpa-mapeo-de-clases&vista=resumen): no repite la síntesis general de la unidad, sino que concentra **qué reglas aplicar, qué conceptos distinguir, cómo interpretar esquemas y anotaciones, qué errores evitar y qué matices o erratas presenta el material original** (pp. 1–95). No sustituye a los apuntes ni anticipa qué preguntará un examen concreto.

## 1. Escenarios de mapeo y requisitos POJO

Revisa [Escenarios y requisitos](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#escenarios-y-requisitos), [Escenarios de mapeo (p. 3)](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#escenarios-de-mapeo-p-3) y [Requisitos para mapear una clase Java (p. 4–5)](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#requisitos-para-mapear-una-clase-java-p-4-5).

- **Qué saber:** en proyectos *greenfield* (nuevos), el diseño no está condicionado por una base de datos previa y **el mapeador genera el esquema**; en proyectos *brownfield* (*legacy*), se parte de una base de datos con datos existentes y **el mapeo debe adaptarse a ella**.
- **Qué regla aplicar:** toda clase Java mapeable (POJO) debe cumplir dos requisitos estructurales:
  1. **Constructor sin argumentos**, siendo `protected` la visibilidad más restrictiva admitida por JPA (por ejemplo, `protected Client() {}`).
  2. **Atributos de colección declarados con interfaces** (`Set<>`, `List<>`, `Collection<>`, `Map<>`), aunque se inicialicen con clases concretas (`= new HashSet<>()`).
- **Qué distinguir:** el tipo **declarado** del atributo (interfaz obligatoria) frente a la **implementación** instanciada por defecto (`HashSet`, `ArrayList`, etc.). Si declaras `private HashSet<Vehicle> vehicles;`, el proveedor no puede sustituir la colección por su propia implementación gestionada.

::: examen Regla de verificación rápida en código
Ante un fragmento de entidad JPA, comprueba primero: presencia de `@Entity`, existencia de constructor sin argumentos al menos `protected`, colecciones declaradas con interfaz (`Set`, `List`, `Collection`, `Map`) y cómo se gestionan los metadatos (`@Anotaciones` o XML).
:::

## 2. Metadatos: anotaciones frente a `orm.xml` y categorías JPA

Revisa [Metadatos y categorías](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#metadatos-y-categorias) y [Categorías de anotaciones JPA (p. 14–16)](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#categorias-de-anotaciones-jpa-p-14-16).

- **Qué regla aplicar (precedencia):** `META-INF/orm.xml`, referenciado desde `META-INF/persistence.xml`, **prevalece siempre sobre las anotaciones**. Esto permite que en despliegue un administrador modifique el mapeo o ajuste el rendimiento sin recompilar ni tocar el código fuente.
- **Qué distinguir (figura 2, p. 12):**

| Criterio | Anotaciones | XML (`orm.xml`) |
| --- | --- | --- |
| Comodidad y concisión | Cómodas, concretas y compactas | Menos cómodas, más verbosas |
| Mantenimiento y limpieza | Ensucian el código; mapeo disperso | Dejan el código limpio; mapeo centralizado |
| Cambio de configuración | Requiere recompilar | Permite ajustes en despliegue |
| Detección de errores | En **compilación** | En **ejecución (*runtime*)** |

- **Qué saber (11 categorías, pp. 14–16):** *Entidad* (`@Entity`, `@AccessType`), *Esquema de BD* (`@Table`, `@SecondaryTable`, `@Column`, `@JoinColumn`, `@PrimaryKeyJoinColumn`, `@JoinTable`, `@UniqueConstraint`…), *Identidad* (`@Id`, `@IdClass`, `@EmbeddedId`, `@GeneratedValue`, `@SequenceGenerator`, `@TableGenerator`), *Mapeos directos* (`@Basic`, `@Enumerated`, `@Temporal`, `@Lob`, `@Transient`), *Mapeo de relaciones* (`@OneToOne`, `@ManyToOne`, `@OneToMany`, `@ManyToMany`, `@MapKey`, `@OrderBy`, `@OrderColumn`), *Composición* (`@Embeddable`, `@Embedded`, `@ElementCollection`, `@AttributeOverride(s)`, `@AssociationOverride(s)`), *Herencia* (`@Inheritance`, `@DiscriminatorColumn`, `@DiscriminatorValue`, `@MappedSuperclass`, overrides), *Bloqueo* (`@Version`), *Ciclo de vida* (`@PrePersist`, `@PostPersist`, `@PreRemove`, `@PostRemove`, `@PreUpdate`, `@PostUpdate`, `@PostLoad`, `@EntityListeners`, `@ExcludeDefaultListeners`, `@ExcludeSuperclassListeners`), *Gestor de entidades* (`@PersistenceUnit(s)`, `@PersistenceContext(s)`, `@PersistenceProperty`) y *Consultas* (`@NamedQuery(s)`, `@NamedNativeQuery(s)`, `@QueryHint`, `@ColumnResult`, `@EntityResult`, `@FieldResult`, `@SqlResultSetMapping(s)`).

::: aviso Contexto del bloque JPA
La unidad 1 (`jpa-introduccion`) opta por externalizar mapeos y listeners a XML en `cws_services_jpa`; en esta unidad se emplean anotaciones por ser más compactas para explicar los conceptos, pero todo lo mostrado es expresable y sobrescribible en `orm.xml`.
:::

## 3. Entidades, mapeo directo y tipos valor (`@Embeddable` y `@AttributeOverride`)

Revisa [Entidades, atributos y tipos valor](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#entidades-atributos-tipos-valor), [Anotaciones de mapeo directo](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#anotaciones-de-mapeo-directo) y [Tipos valor (`@Embeddable`, `@AttributeOverride`, `@ElementCollection`)](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#tipos-valor-embeddable-attributeoverride-elementcollection).

- **Qué saber (4 caminos de persistencia de un atributo, p. 20):**
  1. Tipo Java básico (`String`, `Double`, `Long`, `Date`, `LocalDate`, `Integer`, `Short`, `Boolean`, `Byte`…): mapeo directo automático.
  2. Tipo valor del dominio: columnas incrustadas en la tabla de la entidad (`@Embeddable` en la clase o `@Embedded` en el atributo).
  3. Extremo de asociación: clave ajena hacia otra entidad.
  4. Resto de casos: serialización (el tipo debe implementar `Serializable`).
- **Qué distinguir en anotaciones de mapeo directo:**
  - `@Table`: aplica a la **tabla** (`name`, `catalog`, `schema`, `uniqueConstraints`); sin ella, toma el nombre de la clase. `@Column`: aporta metadatos **DDL** de la columna (`name`, `nullable`, `unique`, `length`, `precision`, `scale`, `insertable`, `updatable`, `table`, `columnDefinition`); sin ella, toma el nombre del atributo.
  - `@Enumerated`: por defecto almacena **`EnumType.ORDINAL`** (`INTEGER`); si quieres guardar el nombre textual (`VARCHAR`), debes indicar explícitamente **`EnumType.STRING`**.
  - `@Temporal`: necesario para `java.util.Date` y `java.util.Calendar` (`DATE`, `TIME`, `TIMESTAMP`), pero **no se necesita** para `LocalDate`, `LocalTime` ni `LocalDateTime`.
  - `@Lob`: objetos binarios grandes (por ejemplo `byte[]`), habitualmente acompañado de `@Basic(fetch = LAZY)`.
  - `@Transient`: excluye el atributo de la persistencia (la regla por defecto es que **todos** los atributos se persisten).
- **Cómo interpretar `@AttributeOverride` (p. 29):** cuando una entidad declara varios atributos del mismo `@Embeddable` —como `subtotal`, `vatAmount` y `total` de tipo `Money` en `Invoice`, o `home` y `billing` de tipo `Address` en `User` (p. 27)—, sus columnas chocarían en el DDL si no se renombra cada atributo incrustado con `@AttributeOverride(name = "...", column = @Column(name = "..."))`.
- **Qué distinguir en composición UML (p. 26 y p. 30):** un tipo valor como **atributo simple** se aplana en columnas de la propia tabla de la entidad; como **agregado/colección** necesita otra tabla con FK a la PK de la entidad propietaria (`@ElementCollection` + `@CollectionTable`).

## 4. Identidad, claves, generación y `@MappedSuperclass`

Revisa [Identidad, claves y `@MappedSuperclass`](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#identidad-claves-superclass), [Clave natural frente a clave artificial](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#clave-natural-frente-a-clave-artificial-p-35-38), [Generación de claves artificiales](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#generacion-de-claves-artificiales-p-39-44) y [`@MappedSuperclass` y `BaseEntity`](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#mappedsuperclass-y-baseentity-p-45-46).

- **Qué saber:** toda entidad requiere al menos un `@Id`. Una clave compuesta se declara con varios `@Id` + `@IdClass` o con `@EmbeddedId`. Dentro del **contexto de persistencia** («contexto de identidad garantizada», p. 34) coinciden las tres identidades: `a == b`, `a.equals(b)` y `a.getId().equals(b.getId())`.
- **Qué regla aplicar (clave primaria):** preferir **clave artificial** (`Long` o `String`) como PK y añadir **siempre un índice único sobre la clave natural** (NIF, NSS, matrícula) para impedir duplicados. Las claves naturales resultan problemáticas como PK si cambian (por ejemplo, por una errata de entrada). **Nunca** debe generarla el usuario.
- **Qué distinguir en `GenerationType` (p. 41):** `AUTO` (decide el proveedor), `IDENTITY` (columna identidad de la BD), `SEQUENCE` (secuencia de la BD), `TABLE` (tabla auxiliar para unicidad) y `UUID` (identificador universal generado por el proveedor como `java.util.UUID` o `String`).
- **Qué distinguir en `equals()` / `hashCode()` según quién genere la clave:**

| Enfoque | Estabilidad de la identidad | Consecuencia obligatoria |
| --- | --- | --- |
| `@GeneratedValue` por proveedor/BD (`Long`) | **Inestable** (puede no asignarse hasta el `FLUSH`) | `equals`/`hashCode` deben basarse en la **identidad natural** (sin *setters*). Índices eficientes. |
| UUID generado por el dominio (`String`) | **Estable desde la creación** del objeto | `equals`/`hashCode` se pueden generalizar en `@MappedSuperclass` (`BaseEntity`) usando `id`. Ocupa 36 caracteres e índices menos eficientes que `Long`. |

::: examen Uso de `@MappedSuperclass`
`BaseEntity` (anotada con `@MappedSuperclass`, no como `@Entity`) centraliza `@Id` (UUID), `@Version`, getters y `equals`/`hashCode` para reutilizar mapeo común en las subclases entidades sin convertir la base en una jerarquía de tablas de herencia.
:::

## 5. Asociaciones, `mappedBy`, cascada y eliminación de huérfanos

Revisa [Asociaciones y cascada](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#asociaciones-cascada) y [Persistencia en cascada y eliminación de huérfanos](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#persistencia-en-cascada-y-eliminacion-de-huerfanos-p-57-59).

- **Qué regla aplicar (esquema según cardinalidad y direccionalidad):**
  - `@ManyToOne` unidireccional → **clave ajena (FK)** en la tabla del lado «muchos» (`Vehicle_Id` en `TWorkOrders`).
  - `@OneToMany` unidireccional → **tabla intermedia** (`TVehicles_TWorkOrders`).
  - `@OneToMany` + `@ManyToOne` bidireccional → FK en el lado «muchos», con `mappedBy` **obligatorio en `@OneToMany`** (ejemplo: `@OneToMany(mappedBy = "vehicle")`).
  - `@OneToOne` bidireccional → FK con restricción `<<UNIQUE>>` en una de las tablas (`USERS.SHIPPING_ADDRESS_ID`); **`mappedBy` obligatorio en el lado que NO contiene la FK** (`Address`).
  - `@ManyToMany` bidireccional → tabla intermedia (`TVehicles_TClients`); **`mappedBy` obligatorio en uno de los dos lados**.
- **Cómo interpretar la ausencia de `mappedBy` (figura 9, p. 54):** si `Vehicle` declara `@OneToMany` y `WorkOrder` declara `@ManyToOne` sin `mappedBy`, el mapeador considera ambos extremos como **dos asociaciones independientes**: genera la FK `Vehicle_Id` en `TWorkOrders` **y además** crea una tabla intermedia (`Vehicle_Id`, `WorkOrder_Id`).
- **Qué saber sobre coherencia en memoria (p. 48):** JPA exige mantener sincronizados ambos extremos mediante una clase específica de enlace (`Associations.Pays.link(c, pm)` / `Associations.Pays.unlink(pm)`).
- **Qué distinguir en agregados (pp. 57–59):**
  - `CascadeType` tiene **6 valores**: `ALL`, `MERGE`, `PERSIST`, `REFRESH`, `REMOVE` y `DETACH`. Propaga operaciones de ciclo de vida desde la raíz del agregado (`Invoice`) a sus miembros (`Charge`).
  - `orphanRemoval = true` **no equivale** a `CascadeType.REMOVE`: `orphanRemoval` elimina automáticamente de la BD los hijos cuando se **quitan de la colección** (p. ej. `charges`), aunque la raíz (`Invoice`) siga existiendo.

## 6. Estrategias de mapeo de herencia

Revisa [Estrategias de mapeo de herencia](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#mapeo-herencia).

- **Qué distinguir (comparativa de decisión rápida):**

| Aspecto | `SINGLE_TABLE` (por defecto) | `TABLE_PER_CLASS` (opcional) | `JOINED` |
| --- | --- | --- | --- |
| Número de tablas | **1** para toda la jerarquía | **1** por cada clase **no abstracta** | **1** por cada clase (**abstracta o no**) |
| Claves / discriminador | Columna discriminadora (`@DiscriminatorColumn` / `@DiscriminatorValue` opcionales) | Repite columnas comunes; FKs polimórficas repetidas | Subclases enlazadas con superclase por **PK/FK** |
| Nulos y normalización | Admite **nulos** en columnas específicas; desperdicio de espacio | Sin nulos; columnas comunes duplicadas | **Totalmente normalizado**, sin nulos |
| Consultas polimórficas | Muy rápidas (sin `JOIN` ni `UNION`) | Lentas: varios `SELECT` con **`UNION`** | Usan **`JOIN`** (menos rápidas que `SINGLE_TABLE`) |
| Cambios en clase base | Sencillo añadir/quitar atributos | Se propagan a todas las tablas de subclases | Aislados en la tabla de la clase base |
| Soporte y uso habitual | Pocas propiedades específicas y polimorfismo crítico | Puede **no estar soportada** por todos los proveedores; polimorfismo no crítico | **Recomendada en la mayoría de casos** (subclases con columnas distintas, sin nulos, con polimorfismo) |

- **Cómo interpretar los diagramas (pp. 62, 67 y 70):** con `BillingDetails` (abstracta), `CreditCard` y `BankAccount`, `SINGLE_TABLE` produce 1 tabla (`BILLING_DETAILS` con `BILLING_DETAILS_TYPE`, `CC_*` y `BA_*`), `TABLE_PER_CLASS` produce 2 tablas (`CREDIT_CARD` y `BANK_ACCOUNT`, ambas repitiendo `OWNER`), y `JOINED` produce 3 tablas (`BILLING_DETAILS`, `CREDIT_CARD` y `BANK_ACCOUNT` unidas por `PK/FK`).

## 7. Control optimista de concurrencia (`@Version`)

Revisa [Control optimista de concurrencia (`@Version`)](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#control-optimista-version).

- **Qué saber:** aborda el problema de la **actualización perdida** en conversaciones largas que abarcan varias transacciones (cuando dos usuarios leen `D1` y uno sobrescribe al otro).
- **Qué distinguir (figura 14, p. 75):**
  - En el **bloqueo pesimista**, `Tx A` bloquea `D1` (`lock`) en su `SELECT` y lo libera (`unlock`) en su `UPDATE` antes del `COMMIT`; mientras tanto, `Tx B` falla al intentar `UPDATE` y hace `ROLLBACK`.
  - En el **control optimista**, ninguna transacción bloquea la fila al leer: ambas leen `v1.0`; `Tx B` actualiza primero (`D1` pasa a `v2.0`) y confirma (`COMMIT`); cuando `Tx A` intenta actualizar aportando `v1.0`, el mapeador detecta que la versión ya no coincide y provoca `ROLLBACK`.
- **Qué regla aplicar:** `@Version` (de tipo `Long` contador o `Timestamp` de última modificación) se declara en las entidades o en `BaseEntity`. **Lo mantiene automáticamente el mapeador** en cada actualización y sirve para detectar cambios entre estados `detached` y `persistent`. En caso de conflicto lanza **`OptimisticLockException`**, una excepción **no comprobada** (hereda de `PersistenceException` → `RuntimeException`).

## 8. Clases asociativas

Revisa [Mapeo de clases asociativas](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#mapeo-clases-asociativas).

- **Cómo interpretar una clase asociativa (figura 15, p. 79):** en Java se modela como una entidad más (`Charge`) con referencias `@ManyToOne` a ambos extremos (`Invoice` y `PaymentMean`) y sus atributos propios (`amount`); en la BD es una tabla (`TCHARGES`) con las dos FKs y las columnas adicionales.
- **Qué distinguir (dos estrategias de clave primaria, pp. 80–82):**
  1. **Identidad artificial + unicidad compuesta:** `@Id private String id = UUID.randomUUID().toString();` más `@UniqueConstraint` sobre las dos columnas FK para impedir duplicar la pareja `(INVOICE, PAYMENTMEAN)`.
  2. **Identidad compuesta con `@IdClass(ChargeKey.class)`:** ambos atributos `@ManyToOne` llevan `@Id`. La clase clave `ChargeKey` debe: implementar **`Serializable`**, definir **`hashCode()` y `equals()`**, y declarar atributos con el **mismo nombre** que en `Charge` (`invoice`, `paymentMean`) y con el **tipo del `@Id` de cada entidad referenciada** (`String`, no `Invoice` ni `PaymentMean`).

::: aviso Error típico al implementar @IdClass
Declarar en `ChargeKey` atributos de tipo entidad (`private Invoice invoice;`) en lugar del tipo del identificador (`private String invoice;`), u olvidar `Serializable`, `equals()` o `hashCode()`, rompe la correspondencia exigida por el ejemplo de p. 82.
:::

## 9. Asociaciones avanzadas y colecciones de tipos valor (`@ElementCollection`)

Revisa [Asociaciones avanzadas y colecciones](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#asociaciones-avanzadas-colecciones), [Opciones avanzadas en `1:N` y `N:M`](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#opciones-avanzadas-en-asociaciones-1-n-y-n-m) y [Colecciones de tipos valor (`@ElementCollection`)](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#colecciones-de-tipos-valor-elementcollection-p-90-95).

- **Qué distinguir en colecciones de asociaciones:**
  - **Bag (`Collection<>` inicializada con `ArrayList<>`):** sin orden y **admite duplicados**. Es la opción **más eficiente** porque no exige cargar toda la colección antes de añadir un elemento.
  - **`List<>` + `@OrderColumn`:** añade una columna de posición en BD (p. ej. `BID_POSITION`) y **persiste el orden de inserción**.
  - **`@OrderBy`:** aplica `ORDER BY` **al recuperar desde la BD** (sin parámetros ordena por PK). **No** reordena automáticamente los elementos añadidos después en memoria ni guarda una columna de orden en la BD.
  - **`@ManyToMany` + `@JoinTable`:** permite fijar explícitamente el nombre de la tabla intermedia (`name`), `joinColumns` e `inverseJoinColumns`.
- **Qué regla aplicar en `@ElementCollection` (pp. 90–95):**
  - Sirve para colecciones (`Set`, *bag*, `List`, `Map`) de **tipos valor o `@Embeddable`**, no de entidades.
  - **Limitaciones estrictas:** sus elementos **no se pueden consultar, persistir ni actualizar de forma independiente** de la entidad propietaria (composición/propiedad exclusiva) y **no existe opción `cascade`**.
  - **Claves compuestas en la tabla de colección:** `Set<String>` → `(ITEM_ID, FILENAME)`; `List<String>` + `@OrderColumn(name = "POSITION")` → `(ITEM_ID, POSITION)`; `Map<String, String>` → `(ITEM_ID, PROPERTIES_KEY)`.
  - **Matiz de `@OrderBy("DESC")` sobre `Set<String>` (p. 95):** la BD ordena con `ORDER BY` y el proveedor emplea internamente una implementación de `Set` que conserva el orden de recuperación.

## 10. Errores frecuentes y distinciones críticas

| Confusión habitual | Regla correcta según la unidad | Referencia |
| --- | --- | --- |
| Declarar el atributo colección como `HashSet<T>` | Debe declararse con la interfaz (`Set<T>`, `List<T>`, `Collection<T>`, `Map<T>`) | [p. 4–5](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#requisitos-para-mapear-una-clase-java-p-4-5) |
| Creer que las anotaciones prevalecen sobre `orm.xml` | **XML prevalece sobre las anotaciones** | [p. 11](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#metadatos-y-categorias) |
| Poner `@Temporal` a `LocalDate`, `LocalTime` o `LocalDateTime` | Solo es necesario para `java.util.Date`, `Calendar`, etc. | [p. 25](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#anotaciones-de-mapeo-directo) |
| Asumir que `@Enumerated` guarda texto por defecto | Por defecto usa `EnumType.ORDINAL` (`INTEGER`), no `STRING` | [p. 24](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#anotaciones-de-mapeo-directo) |
| Usar `@Id` generado por BD dentro de `equals`/`hashCode` | Identidad inestable hasta `FLUSH`: usar identidad natural (o cambiar a UUID de dominio) | [p. 43–44](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#generacion-de-claves-artificiales-p-39-44) |
| Omitir `mappedBy` en `@OneToMany` + `@ManyToOne` | Genera dos asociaciones independientes: FK + tabla intermedia | [p. 54](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#asociaciones-cascada) |
| Confundir `CascadeType.REMOVE` con `orphanRemoval = true` | `orphanRemoval` borra al hijo quitado de la colección aunque siga existiendo el padre | [p. 58–59](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#persistencia-en-cascada-y-eliminacion-de-huerfanos-p-57-59) |
| Confundir `SINGLE_TABLE` con `JOINED` o `TABLE_PER_CLASS` | Defecto: `SINGLE_TABLE` (1 tabla, nulos); `TABLE_PER_CLASS`: 1 por concreta (`UNION`, opcional); `JOINED`: 1 por clase (normalizada, `JOIN`) | [p. 61–72](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#mapeo-herencia) |
| Tratar `OptimisticLockException` como comprobada | Es **no comprobada** (`PersistenceException` → `RuntimeException`) | [p. 77](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#control-optimista-version) |
| Confundir `@OrderBy` con `@OrderColumn` | `@OrderBy` solo ordena al consultar BD; `@OrderColumn` persiste el índice de posición | [p. 86–87](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#opciones-avanzadas-en-asociaciones-1-n-y-n-m) |
| Buscar `cascade` en `@ElementCollection` | No existe: los tipos valor siempre viven y mueren con su entidad propietaria | [p. 91](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#colecciones-de-tipos-valor-elementcollection-p-90-95) |

## 11. Límites, matices y erratas del material

Para no convertir una errata o captura antigua en regla técnica, ten presentes estas observaciones registradas en [Cobertura y notas de revisión](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#sintesis) y a lo largo de la unidad:

- **Diapositiva 27 (diagrama `User`):** figura la errata tipográfica `firatName` en el atributo de la clase `User` (solo un detalle visual del esquema).
- **Diapositiva 56 (`@ManyToMany`):** el código mezcla los identificadores en español (`Cliente`/`Vehiculo`) con los tipos en inglés (`Vehicle`/`Client`).
- **Diapositiva 59 (`unSettle()`):** lleva explícitamente el comentario `// demo code, not a valid solution`, y además `copy` se inicializa vacío; no debe copiarse como patrón válido de producción.
- **Diapositiva 67 (`TABLE_PER_CLASS`):** la imagen contiene la errata `"fom BillingDetails where owner = ?"` en lugar de `"from"`.
- **Diapositiva 77 (`OptimisticLockException`):** la captura de jerarquía muestra el paquete histórico `javax.persistence.*`; en JPA 3.2 el paquete vigente es `jakarta.persistence.*`.
- **Diapositiva 81 (`Charge` con UUID):** en `@UniqueConstraint` aparece `"PAYMENT_ID"`, mientras que en el diagrama de p. 79 y en el código de p. 82 la columna se denomina `"PAYMENTMEAN_ID"`.
- **Diapositiva 94 (`Map<String, String>`):** la tabla de ejemplo reutiliza por error el título `ITEM_IMAGE`.
- **Limitación general:** `TABLE_PER_CLASS` es una estrategia **opcional** en la especificación JPA según la p. 66, por lo que no se puede asumir su soporte universal en cualquier proveedor.

## 12. Cómo abordar preguntas con afirmaciones combinadas (I, II, III, IV)

En los cuestionarios de nivel difícil aparecen enunciados que agrupan tres o cuatro afirmaciones (`I.`, `II.`, `III.` y, en algunos casos, `IV.`). Para resolverlas sin fallos:

1. **Evalúa cada afirmación de forma independiente** y clasifícala como verdadera (V) o falsa (F) verificando condiciones, valores por defecto y excepciones (p. ej., `protected` vs `public`, `ORDINAL` vs `STRING`, unidireccional vs bidireccional, `mappedBy` presente vs ausente).
2. **Distingue con precisión el cuantificador de cada opción:**
   - «**Todas son correctas**» solo vale si todas son V.
   - «**Todas son falsas**» solo vale si todas son F.
   - «**Alguna es incorrecta**» significa una o más F (no equivale necesariamente a una sola).
   - «**Exactamente una es incorrecta**» exige que todas las demás sean V.
3. **Si las opciones enumeran el conjunto exacto**, comprueba que incluyan **todas y solo** las verdaderas (una sola afirmación colada o faltante invalida la alternativa).
4. **Lee el detalle hasta el final:** muchas afirmaciones falsas en esta unidad mezclan una premisa cierta con un remate invertido (p. ej., afirmar que `@OrderBy` guarda la posición en BD o que `@GeneratedValue` permite usar el `id` en `equals`/`hashCode` desde el constructor).

## Enlaces de estudio y práctica

- Apuntes completos: [Mapeo de clases](?u=repositorios-informacion%2Fjpa-mapeo-de-clases)
- Resumen de primera lectura: [Mapeo de clases — resumen](?u=repositorios-informacion%2Fjpa-mapeo-de-clases&vista=resumen)
- Cuestionarios de práctica: [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-mapeo-de-clases--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-mapeo-de-clases--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-mapeo-de-clases--dificil)
- PDF original: [ES. Mapeo de clases.pdf](ES.%20Mapeo%20de%20clases.pdf) ([p. 3](ES.%20Mapeo%20de%20clases.pdf#page=3) · [p. 11](ES.%20Mapeo%20de%20clases.pdf#page=11) · [p. 24](ES.%20Mapeo%20de%20clases.pdf#page=24) · [p. 38](ES.%20Mapeo%20de%20clases.pdf#page=38) · [p. 54](ES.%20Mapeo%20de%20clases.pdf#page=54) · [p. 61](ES.%20Mapeo%20de%20clases.pdf#page=61) · [p. 75](ES.%20Mapeo%20de%20clases.pdf#page=75) · [p. 82](ES.%20Mapeo%20de%20clases.pdf#page=82) · [p. 91](ES.%20Mapeo%20de%20clases.pdf#page=91))
