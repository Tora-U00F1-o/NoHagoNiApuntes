---
asignatura: Repositorios de Información
titulo: Mapeo de clases — resumen
resumen: Síntesis del mapeo JPA: requisitos POJO, anotaciones vs orm.xml, claves y BaseEntity, asociaciones con mappedBy/cascada/huérfanos, herencia, @Version, clases asociativas y colecciones avanzadas.
fuente: ES. Mapeo de clases.pdf
---

# Mapeo de clases: resumen

El mapeo JPA describe cómo traducir clases Java POJO y relaciones a tablas relacionales, tanto en proyectos nuevos (*greenfield*: el mapeador genera el esquema) como existentes (*brownfield*: el mapeo se adapta a la BD).

## Requisitos POJO y metadatos

- **Constructor sin argumentos obligatorio** (visibilidad mínima: **`protected`**).
- **Colecciones declaradas con interfaces** (`Set<>`, `List<>`, `Collection<>`, `Map<>`).
- **Metadatos:** anotaciones (cómodas, validadas al compilar) o **`META-INF/orm.xml`** referenciado desde `persistence.xml`. **XML prevalece sobre las anotaciones** y permite ajustes en despliegue sin recompilar.

## Entidades, tipos valor y claves

- `@Entity` / `@Table`, `@Column`, `@Basic`, `@Enumerated` (`ORDINAL` o `STRING`), `@Lob` (con `fetch = LAZY`), `@Transient`. `@Temporal` **no** hace falta para `LocalDate`, `LocalTime` ni `LocalDateTime`.
- **Tipos valor:** `@Embeddable` (incluye Java `record` en JPA 3.2). Con varios atributos del mismo tipo valor, usar **`@AttributeOverride`** para evitar columnas duplicadas.
- **Estrategia de clave recomendada:** **clave artificial** (`Long` o `String`/UUID) + **índice único en la clave natural**.
  - **`@GeneratedValue`** (`AUTO`, `IDENTITY`, `SEQUENCE`, `TABLE`, `UUID`): con generación por proveedor/BD la identidad es **inestable hasta `FLUSH`** → `equals`/`hashCode` sobre identidad natural sin *setters*.
  - **UUID generado por dominio (`String`):** **estable desde la creación** → `equals`/`hashCode` generalizables en **`@MappedSuperclass` `BaseEntity`** (junto con `@Version`). Más espacio (36 chars) e índices menos eficientes que `Long`.

## Asociaciones, cascada y huérfanos

- **`mappedBy` obligatorio** en el lado inverso de toda asociación bidireccional (`@OneToMany`, `@OneToOne` en el lado **sin** FK, `@ManyToMany`). **Sin `mappedBy`**, el mapeador crea **dos asociaciones distintas** (FK + tabla intermedia).
- `@OneToMany` **unidireccional** genera tabla intermedia; `@ManyToOne` unidireccional genera FK.
- **Agregados:** `cascade = CascadeType.ALL` (`ALL`, `MERGE`, `PERSIST`, `REFRESH`, `REMOVE`, `DETACH`) y **`orphanRemoval = true`** para borrar de la BD los miembros quitados de la colección.

## Estrategias de herencia

| Estrategia | Tablas | Clave de decisión |
| --- | --- | --- |
| **`SINGLE_TABLE`** *(defecto)* | 1 tabla + discriminador | Rápida y polimórfica, pero columnas con nulos y espacio desperdiciado |
| **`TABLE_PER_CLASS`** *(opcional)* | 1 por clase concreta | Sin nulos, pero polimorfismo con `UNION`; algunos proveedores no la admiten |
| **`JOINED`** *(recomendada)* | 1 por clase (abstracta o no) | Normalizada, sin nulos y polimórfica; usa `JOIN` en consultas |

## Concurrencia, clases asociativas y colecciones avanzadas

- **`@Version` (`Long` o `Timestamp`):** control optimista mantenido por el mapeador; si la versión en BD no coincide al actualizar, lanza **`OptimisticLockException`** (no comprobada).
- **Clases asociativas (`Charge`):** identidad artificial (`UUID` + `@UniqueConstraint` compuesto) o compuesta (`@IdClass(ChargeKey.class)` con `Serializable`, `equals`/`hashCode` y mismos nombres/tipos de `@Id`).
- **Colecciones:** **bag** (`Collection<>` con `ArrayList<>`: sin orden, admite duplicados, muy eficiente al añadir) · `List<>` + **`@OrderColumn`** (persiste orden de inserción) · **`@OrderBy`** (solo ordena en la consulta BD, no mantiene orden en memoria ni en BD).
- **`@ElementCollection`:** colecciones de tipos valor (`Set`, `List`, `Map`). **Sin** consulta/persistencia independiente y **sin `cascade`**.

## Enlaces de estudio

- Apuntes completos: [Mapeo de clases](?u=repositorios-informacion%2Fjpa-mapeo-de-clases)
- Claves de examen: [Mapeo de clases — claves de examen](?u=repositorios-informacion%2Fjpa-mapeo-de-clases&vista=examen)
- Cuestionarios de práctica: [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-mapeo-de-clases--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-mapeo-de-clases--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-mapeo-de-clases--dificil)
- Apartados clave: [Requisitos POJO](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#escenarios-y-requisitos) · [Metadatos y `orm.xml`](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#metadatos-y-categorias) · [Identidad y `BaseEntity`](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#identidad-claves-superclass) · [Asociaciones y `mappedBy`](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#asociaciones-cascada) · [Herencia](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#mapeo-herencia) · [`@Version`](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#control-optimista-version) · [Colecciones avanzadas](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#asociaciones-avanzadas-colecciones)
- PDF original: [ES. Mapeo de clases.pdf](ES.%20Mapeo%20de%20clases.pdf) ([p. 4](ES.%20Mapeo%20de%20clases.pdf#page=4) · [p. 11](ES.%20Mapeo%20de%20clases.pdf#page=11) · [p. 38](ES.%20Mapeo%20de%20clases.pdf#page=38) · [p. 54](ES.%20Mapeo%20de%20clases.pdf#page=54) · [p. 61](ES.%20Mapeo%20de%20clases.pdf#page=61) · [p. 77](ES.%20Mapeo%20de%20clases.pdf#page=77) · [p. 91](ES.%20Mapeo%20de%20clases.pdf#page=91))
