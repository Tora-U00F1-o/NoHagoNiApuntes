---
asignatura: Repositorios de Información
titulo: Algunas preguntas interesantes
resumen: Guía de repaso con todas las preguntas del documento oficial sobre modelo de dominio en Java, funcionamiento del mapeador JPA, mapeo, consultas JPQL y arquitectura hexagonal, con respuestas fundamentadas en las unidades 01–07.
fuente: ES. preguntas interesantes.pdf
---

# Algunas preguntas interesantes

Esta unidad reúne **todas las preguntas** del documento oficial *Algunas preguntas interesantes que deberías saber responder* (curso 2026/2027), organizadas en sus cinco bloques originales: **modelo de dominio en Java**, **funcionamiento del mapeador**, **mapeo**, **consultas JPQL** y **arquitectura**. El PDF original contiene únicamente los enunciados; las respuestas desplegables se fundamentan estrictamente en las unidades [01–07 de JPA](?u=repositorios-informacion%2Fjpa-introduccion) de este repositorio.

[Abrir el documento original](ES.%20preguntas%20interesantes.pdf).

::: cifras
4 | páginas del documento original
5 | bloques temáticos (modelo Java, mapeador, mapeo, JPQL, arquitectura)
57 | preguntas/subpreguntas de repaso respondidas
:::

## Contenido {#contenido}

- [1. Implementar modelo en Java](#implementar-modelo-java)
- [2. Funcionamiento del mapeador](#funcionamiento-mapeador)
- [3. Mapeo](#mapeo)
- [4. Consultas JPQL](#consultas-jpql)
- [5. Arquitectura](#arquitectura)
- [Síntesis y referencias](#sintesis)

## 1. Implementar modelo en Java {#implementar-modelo-java}

[Ver página 1 del PDF](ES.%20preguntas%20interesantes.pdf#page=1) · Fundamento: [Modelo de dominio a Java](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java).

### Entidades, `ValueType`, mutabilidad e identidad

::: pregunta Define Entidad y ValueType. ¿Qué es mutable e inmutable en cada uno de ellos?
- **Entidad** (`Client`, `WorkOrder`, `Invoice`, `Mechanic`): posee **identidad propia inmutable** y ciclo de vida independiente. Su **identidad es inmutable**, pero sus **propiedades no identificativas pueden cambiar** sin dejar de ser la misma entidad.
- **`ValueType` / tipo valor** (`Address`, `FullName`, `Money`, `Nif`): **no tiene identidad propia**, depende del ciclo de vida de su entidad propietaria y **debe ser completamente inmutable** (sin *setters*; si se incluye un tipo mutable como `Date`, se usan copias defensivas).

Fundamento: [Entidades, tipos valor y agregados](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#entidades-tipos-valor-agregados).
:::

::: pregunta ¿Sobre qué atributos se deben definir los métodos `hashCode()` y `equals()` en cada uno de ellos?
- **Entidades:** **únicamente** sobre sus **atributos de identidad** (identidad natural inmutable o identidad artificial `UUID` fijada desde la creación en `BaseEntity`).
- **`ValueType`:** sobre **todos** sus atributos.

Fundamento: [`equals()`, `hashCode()` y `toString()`](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#equals-hashcode-tostring).
:::

::: pregunta ¿Por qué los ValueTypes deben ser inmutables?
Porque **no tienen identidad propia** y su igualdad depende de todos sus atributos. Si pudieran mutar, dos entidades que compartieran una misma referencia a un `ValueType` sufrirían efectos colaterales no deseados, y su `hashCode()` cambiaría rompiendo su ubicación en colecciones como `Set` o `Map`. Además, al ser inmutables no necesitan copias defensivas al devolverse en *getters*.

Fundamento: [Encapsulación](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#encapsulacion) y [Entidades, tipos valor y agregados](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#entidades-tipos-valor-agregados).
:::

::: pregunta ¿Qué métodos no hay que implementar en un ValueType?
**`setters` (métodos mutadores)** que modifiquen su estado interno tras la construcción. Tampoco debe exponer referencias directas a campos mutables internos.
:::

::: pregunta ¿Qué atributos no deben cambiar nunca en una Entidad?
Los **atributos que forman su identidad** (clave natural inmutable o identificador artificial `UUID`). Cambiarlos alteraría `equals()` y `hashCode()`, rompiendo colecciones `Set`/`Map` y la identidad lógica del objeto (además del `id` artificial persistido en BD).
:::

::: pregunta En la implementación de una entidad, ¿a qué llamábamos atributos naturales?
A los atributos del propio **dominio del negocio** que identifican o describen a la entidad independientemente de la base de datos (por ejemplo `nif` en `Client`/`Mechanic`, `plateNumber` en `Vehicle`, `number` en `Invoice`), frente a los *accidental attributes* (como un `id` artificial generado).
:::

::: pregunta ¿De qué formas puedo implementar la identidad de una entidad?
1. **Identidad natural:** simple (p. ej. `nif`), compuesta (p. ej. `Vehicle` o clase asociativa), en clases derivadas o implícita.
2. **Identidad artificial** + índice único sobre la clave natural:
   - Generada por el proveedor/BD (`@GeneratedValue`: `AUTO`, `IDENTITY`, `SEQUENCE`, `TABLE`, `UUID`), **inestable hasta `flush()`** → `equals`/`hashCode` sobre identidad natural.
   - **UUID generado por el dominio (`String`)**, **estable desde la creación** → `equals`/`hashCode` generalizables en **`BaseEntity`** (`@MappedSuperclass`).

Fundamento: [Identidad en Java](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#representacion-identidad) e [Identidad y `BaseEntity`](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#identidad-claves-superclass).
:::

### Agregados, asociaciones, constructores y `toString()`

::: pregunta ¿Qué es un agregado? ¿Por qué se necesitan? ¿De qué está compuesto?
Un **agregado** es un **límite de consistencia** que agrupa un conjunto de entidades y objetos de valor relacionados (por ejemplo `WorkOrder` con `Intervention` y `Substitution`, o `Invoice` con `Charge`). Se necesita para garantizar invariantes y controlar el ciclo de vida: se persiste y elimina como una unidad. Está compuesto por una **raíz de agregado** (entidad principal) y sus **miembros internos** (entidades dependientes y *value objects*).
:::

::: pregunta ¿En qué clase del agregado deben estar los métodos que cambian el estado interno del agregado?
En la **raíz del agregado** (p. ej. `WorkOrder` o `Invoice`). Todo cambio, alta o baja de miembros internos debe pasar por la raíz para mantener los invariantes del agregado.
:::

::: pregunta ¿Pueden las clases internas del agregado tener o recibir referencias externas? Matiza la respuesta.
**Explicación didáctica:** las clases internas **no deben ser referenciadas directamente desde fuera del agregado** para modificar su estado (ni tener repositorios propios que permitan saltarse la raíz). Sí pueden **colaborar o apuntar hacia fuera** a raíces de otros agregados cuando el dominio lo exige (por ejemplo, `Intervention` mantiene una referencia al `Mechanic` que la realizó o `Substitution` al `SparePart` utilizado), y en `RepositoryFactory` de la unidad 07 aparece `InterventionRepository` como caso concreto del proyecto.
:::

::: pregunta ¿Por qué escribimos métodos para el mantenimiento de las asociaciones `Associations.Xxx.link(...)/unlink(...)` en vez de hacer las asignaciones directamente?
Porque en las asociaciones **bidireccionales** es obligatorio mantener coherentes ambos extremos:
- Hacerlo en el código cliente es repetitivo, propenso a errores y **rompe la encapsulación**.
- Centralizarlo en `Associations.<Rol>.link/unlink` (junto con *getters*/*setters* de paquete `_getX()`, `_setX()`) garantiza siempre el **orden correcto**: en `link`, primero `_set...` y luego `add`; en `unlink`, primero `remove` y luego `_set...(null)`.

Fundamento: [Gestión de asociaciones](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#gestion-asociaciones).
:::

::: pregunta ¿Cómo se implementa en Java una clase asociativa UML?
1. Se transforma previamente la clase asociativa en **dos asociaciones `1`–`0..*`**.
2. Su **identidad** está compuesta por los **dos extremos** (o clave artificial `UUID` + restricción única compuesta en mapeo).
3. Su **constructor** recibe como mínimo los dos extremos (más los atributos obligatorios) y llama a **`Associations.<Clase>.link(...)` como última línea del constructor**.
4. Declara *setters* de paquete y sincroniza ambas ramas al enlazar y desenlazar.

Fundamento: [Clases asociativas](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#clases-asociativas).
:::

::: pregunta ¿Qué parámetros mínimos debe recibir el constructor de una Entidad?
Sus **atributos de identidad natural** (siempre, aunque se utilice identidad artificial `UUID`) y aquellos atributos obligatorios marcados para fijarse en construcción (`!` en los diagramas del temario). Los constructores parciales delegan en el constructor completo mediante `this(...)`.
:::

::: pregunta ¿Qué parámetros debe recibir el constructor de un ValueType?
**Todos sus atributos**, ya que al ser inmutable no dispone de *setters* para asignar valores después de la creación.
:::

::: pregunta ¿Para qué es útil redefinir el método `toString()` de las clases del modelo?
Para facilitar la **depuración, trazas y lectura de logs** mostrando una representación textual legible del estado de la entidad o tipo valor. **Regla crítica en entidades:** el `toString()` **no debe incluir referencias ni colecciones de otras entidades** para evitar bucles infinitos en asociaciones bidireccionales o disparos innecesarios de carga perezosa (*lazy*).
:::

## 2. Funcionamiento del mapeador {#funcionamiento-mapeador}

[Ver páginas 1–2 del PDF](ES.%20preguntas%20interesantes.pdf#page=1) · Fundamentos: [Desadaptación O/R](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional) y [Gestión de objetos persistentes](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes).

### Ciclo de vida y desadaptación objeto-relacional

::: pregunta Describe las diferencias entre los estados `Transient`, `Persistent` y `Detached`.
- **`Transient` (`New`):** el objeto solo existe en memoria JVM; no está vinculado a ningún `EntityManager` ni tiene correspondencia persistida en la BD.
- **`Persistent` (`Managed`):** está vinculado a un `EntityManager` abierto; el mapeador rastrea sus cambios (*dirty checking*), los sincroniza automáticamente con la BD al hacer `flush()`/`commit()`, y permite navegar asociaciones pendientes.
- **`Detached` (desvinculado):** estuvo persistido antes, pero ya no está asociado a un `EntityManager` (p. ej. tras `close()` o `clear()`); sus cambios **no** se sincronizan automáticamente salvo que se reintegren mediante `merge()` (reasignando el valor devuelto).

*(Además existe el estado `Removed`, marcado para borrado con `remove()`.)*

Fundamento: [Estados de persistencia](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes#ciclo-vida-estados).
:::

::: pregunta Un mapeador O/R debe resolver las diferencias entre los dos paradigmas: herencia, granularidad, identidad, MANY to MANY, navegación y concurrencia. ¿Cómo resuelve cada una un mapeador JPA?
- **Herencia (subtipado):** mediante tres estrategias de mapeo (`SINGLE_TABLE` por defecto con discriminador, `JOINED` recomendada y `TABLE_PER_CLASS` opcional).
- **Granularidad:** incrustando los tipos valor (`@Embeddable`) como columnas de la tabla de la entidad propietaria (con `@AttributeOverride` si se repite el mismo tipo valor).
- **Identidad:** mediante clave artificial (`@Id`, `UUID` o `@GeneratedValue`) + índice único en la clave natural, y garantizando identidad de objeto en memoria dentro de un mismo `EntityManager` (`a == b`).
- **Asociaciones `MANY to MANY`:** mediante una **tabla intermedia** (o transformándola en una entidad intermedia / clase asociativa si tiene atributos propios).
- **Navegación:** reconstruyendo el grafo en memoria mediante políticas **bajo demanda (`LAZY`)** o **anticipadas (`EAGER` / `JOIN FETCH`)**.
- **Concurrencia:** combinando una **caché de primer nivel por hilo** (`EntityManager`), dejando las transacciones a la base de datos y aplicando control optimista con **`@Version`** (`OptimisticLockException`).

Fundamento: [Desadaptación O/R](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#paradigmas-y-mapa) y [Mapeo de clases](?u=repositorios-informacion%2Fjpa-mapeo-de-clases#mapeo-herencia).
:::

::: pregunta En un programa concurrente, ¿cuántas copias parciales del grafo habrá en memoria?
**Una por cada hilo / contexto de persistencia (`EntityManager`) abierto** (cada uno mantiene su propia caché de primer nivel), de modo que dos `EntityManager` distintos cargando la misma fila obtienen instancias Java **diferentes** (`a != c`).
:::

### Carga, caché, actualización automática, API JPA y `LazyInitializationException`

::: pregunta ¿Qué estrategias usan los mapeadores O/R para recrear en memoria una zona del grafo?
- **Carga anticipada (*eager*):** trae las relaciones asociadas de golpe junto con la entidad raíz (riesgo de traer exceso de datos o provocar producto cartesiano).
- **Carga bajo demanda (*lazy*):** deja *proxies*/colecciones sin inicializar y ejecuta el `SELECT` cuando se accede a ellas con el contexto abierto (riesgo de exceso de `SELECT` y problema de las **`n+1` consultas**).
:::

::: pregunta Para acelerar el acceso al grafo los mapeadores implementan una caché. ¿Qué características tiene esa caché según la especificación JPA?
La caché obligatoria de primer nivel está ligada al **contexto de persistencia (`EntityManager`)**:
- Ámbito por **hilo / sesión** (un `EntityManager` no se comparte entre hilos).
- Garantiza **identidad de objeto** dentro del mismo contexto (`find()` repetido devuelve `a == b`).
- Permite **escritura diferida (*write-behind*)**, detección automática de cambios (*dirty checking*) y operaciones por lotes.
- *(Nota: también existen cachés de segundo nivel por aplicación y distribuidas, donde a mayor ámbito, mayor coste de coherencia.)*
:::

::: pregunta Se crea el mapeador, se abre transacción, se recupera un objeto con `find(...)` y se invocan métodos que lo modifican. ¿Qué hay que hacer después para actualizar la base de datos con los cambios?
**Solo confirmar la transacción (`commit()`).** No es necesario llamar a `persist()`, `merge()` ni a ningún método `update()`: el objeto devuelto por `find()` está en estado **`Persistent`**, por lo que el mapeador detecta automáticamente los cambios y ejecuta el `flush()` antes de confirmar la transacción.
:::

::: pregunta Describe brevemente las clases/interfaces principales que ofrece la API JPA y cómo se interrelacionan.
1. **`Persistence`:** clase de arranque que crea la factoría a partir del nombre de la unidad de persistencia en `persistence.xml`.
2. **`EntityManagerFactory`:** objeto pesado/compartido de la aplicación que crea instancias de `EntityManager`.
3. **`EntityManager`:** contexto de persistencia/sesión (caché de primer nivel y UoW); realiza `persist`, `remove`, `find`, `merge`, `flush` y crea consultas.
4. **`EntityTransaction`:** obtenida con `em.getTransaction()`; controla `begin()`, `commit()`, `rollback()` e `isActive()`.
5. **`Query` / `TypedQuery<T>`:** creadas desde `EntityManager` para ejecutar consultas JPQL/Criteria/nativas con interfaz fluida.
:::

::: pregunta ¿Se puede navegar por el grafo una vez cerrado el contexto de persistencia? Matiza la respuesta.
**Solo por la parte del grafo que ya haya sido cargada en memoria** antes de cerrar el `EntityManager`. Si se intenta acceder a una asociación o colección todavía no cargada (perezosa), el acceso fallará porque ya no existe contexto de persistencia abierto para lanzar la consulta SQL.
:::

::: pregunta ¿A qué puede ser debido que me salte una `LazyInitializationException`?
A intentar **navegar o inicializar una asociación o colección marcada como `LAZY`** cuando el objeto ya está en estado **`Detached`** (el `EntityManager` / transacción ya se ha cerrado, por ejemplo al recorrer `cliente.getVehicles()` desde la capa de presentación tras terminar el método de servicio).
:::

## 3. Mapeo {#mapeo}

[Ver página 2 del PDF](ES.%20preguntas%20interesantes.pdf#page=2) · Fundamento: [Mapeo de clases](?u=repositorios-informacion%2Fjpa-mapeo-de-clases).

### Estrategias de mapeo, bidireccionalidad y carga por defecto

::: pregunta ¿De qué formas se puede añadir información de mapeo en JPA?
1. **Anotaciones** Java directamente sobre las clases (`@Entity`, `@Table`, `@OneToMany`, etc.): cómodas y comprobadas al compilar.
2. **Descriptores XML (`META-INF/orm.xml`)** referenciados desde `persistence.xml`: **XML prevalece sobre las anotaciones**, mantiene limpio el dominio y permite cambiar mapeos en despliegue sin recompilar.
:::

::: pregunta Añadiendo anotaciones de mapeo, ¿cómo se vinculan los dos extremos de una asociación bidireccional?, ¿qué pasa si no se hace?
Se vinculan indicando **`mappedBy = "<nombreAtributoEnOtroExtremo>"`** en el **lado inverso** (siempre en `@OneToMany`, en el lado sin FK de `@OneToOne`, y en uno de los lados de `@ManyToMany`).

Si **no** se incluye `mappedBy`, JPA interpreta los dos extremos como **dos asociaciones unidireccionales independientes**, creando estructuras duplicadas (por ejemplo, una clave ajena **y además** una tabla intermedia innecesaria).
:::

::: pregunta En JPA, con configuración de mapeo por defecto, ¿los extremos MANY de una asociación se cargan de forma agresiva o bajo demanda?, ¿y los extremos ONE?
- Extremos **`MANY`** (`@OneToMany`, `@ManyToMany`): **bajo demanda (`LAZY`)** por defecto.
- Extremos **`ONE`** (`@ManyToOne`, `@OneToOne`): **de forma agresiva (`EAGER`)** por defecto.
:::

::: pregunta ¿De qué formas se puede cargar de forma agresiva la colección de un extremo MANY?
1. **En una consulta concreta (preferida):** usar **`JOIN FETCH`** en JPQL (recordando: sin alias, evitar varias colecciones en paralelo y usar `DISTINCT`).
2. **En el mapeo (global, usar con cautela):** cambiar la política a `fetch = FetchType.EAGER` en la anotación/XML (afecta a **todas** las cargas de esa entidad y arriesga exceso de datos).
3. **Programáticamente dentro de la transacción:** inicializar la colección tocándola antes de cerrar el `EntityManager` (p. ej. invocando `.size()` o recorriéndola).
:::

### Ejercicio práctico: relación Alumno–Asignatura–Nota

> **Enunciado original (p. 2):** *Un alumno se matricula en varias asignaturas. En una asignatura se matricularán muchos alumnos. Para cada asignatura matriculada se obtiene una nota final. Dibuja el modelo UML. Escribe el código Java mínimo para representar esa situación y las anotaciones de mapeo necesarias.*

::: solucion Solución modelo UML, código Java mínimo y anotaciones (Explicación didáctica basada en las unidades 03 y 05)
**Modelo UML (reificando la clase asociativa en dos asociaciones `1`–`0..*`):**

```text
+----------+ 1       0..* +-----------+ 0..*       1 +------------+
|  Alumno  |--------------| Matricula |--------------| Asignatura |
+----------+              +-----------+              +------------+
| - dni    |              | - nota    |              | - codigo   |
+----------+              +-----------+              +------------+
```

**Código Java mínimo con anotaciones JPA (también externalizable a `orm.xml`):**

```java title="Alumno.java, Asignatura.java y Matricula.java" origen="ejemplo didáctico"
@Entity
public class Alumno extends BaseEntity {
    @Column(unique = true)
    private String dni;

    @OneToMany(mappedBy = "alumno")
    private Set<Matricula> matriculas = new HashSet<>();

    protected Alumno() {}
    public Alumno(String dni) { this.dni = dni; }
    /*package*/ Set<Matricula> _getMatriculas() { return matriculas; }
    public Set<Matricula> getMatriculas() { return new HashSet<>(matriculas); }
}

@Entity
public class Asignatura extends BaseEntity {
    @Column(unique = true)
    private String codigo;

    @OneToMany(mappedBy = "asignatura")
    private Set<Matricula> matriculas = new HashSet<>();

    protected Asignatura() {}
    public Asignatura(String codigo) { this.codigo = codigo; }
    /*package*/ Set<Matricula> _getMatriculas() { return matriculas; }
    public Set<Matricula> getMatriculas() { return new HashSet<>(matriculas); }
}

@Entity
@Table(uniqueConstraints = @UniqueConstraint(columnNames = {"ALUMNO_ID", "ASIGNATURA_ID"}))
public class Matricula extends BaseEntity {
    @ManyToOne
    private Alumno alumno;

    @ManyToOne
    private Asignatura asignatura;

    private Double notaFinal; // null mientras no esté calificada

    protected Matricula() {}
    public Matricula(Alumno alumno, Asignatura asignatura) {
        this.alumno = alumno;
        this.asignatura = asignatura;
        Associations.Matricular.link(alumno, this, asignatura);
    }

    /*package*/ void _setAlumno(Alumno a) { this.alumno = a; }
    /*package*/ void _setAsignatura(Asignatura s) { this.asignatura = s; }
    public Alumno getAlumno() { return alumno; }
    public Asignatura getAsignatura() { return asignatura; }
    public Double getNotaFinal() { return notaFinal; }
    public void setNotaFinal(Double notaFinal) { this.notaFinal = notaFinal; }
}
```

*(Nota: si se usa `BaseEntity` con UUID, la identidad es estable desde la creación; como alternativa sin clave artificial puede usarse `@IdClass` compuesta por `(alumno, asignatura)`.)*
:::

### Relación JPA–Hibernate–EclipseLink y cambio de SGBD

::: pregunta JPA, Hibernate, EclipseLink: explica qué relación hay entre esos términos.
**JPA** (*Jakarta Persistence*) es la **especificación estándar** (el conjunto de interfaces y reglas, igual que JDBC). **Hibernate** y **EclipseLink** son **implementaciones/proveedores ORM concretos** de esa especificación.
:::

::: pregunta Tenemos una aplicación con Hibernate contra MySQL y hay que cambiar a Oracle. ¿Cómo lo resolvemos?
Cambiando únicamente la **configuración y dependencias de infraestructura** en **`persistence.xml`** (y añadiendo el driver JDBC de Oracle al *classpath*): driver JDBC, URL de conexión, usuario/contraseña y dialecto/plataforma de Oracle. **No** hace falta tocar el modelo de dominio, los servicios ni las consultas JPQL estándar (si no se usó SQL nativo específico de MySQL).
:::

## 4. Consultas JPQL {#consultas-jpql}

[Ver páginas 2–3 del PDF](ES.%20preguntas%20interesantes.pdf#page=2) · Fundamento: [Consultas con JPQL](?u=repositorios-informacion%2Fjpa-consultas-con-jpql).

### Parámetros, interfaz fluida y estado de los objetos devueltos

::: pregunta ¿De qué formas se pueden especificar y asignar los parámetros de una consulta?
1. **Por nombre:** `:nombre` en JPQL y `.setParameter("nombre", valor)`.
2. **Por posición:** `?1`, `?2`, ... (**empezando siempre en 1**, nunca en 0) y `.setParameter(1, valor)`.

*(Prohibido concatenar entradas externas en la cadena JPQL por riesgo de inyección SQL.)*
:::

::: pregunta ¿Cómo se llama ese estilo de configuración de una `Query` a base de llamar a métodos que siempre devuelven el mismo objeto?
**Interfaz fluida** (*fluent interface*), por ejemplo: `em.createQuery(jpql, WorkOrder.class).setParameter(1, id).getResultList()`.
:::

::: pregunta ¿En qué estado están los objetos devueltos por una consulta JPQL?, ¿y el que devuelve el método `find(...)`?
**Ambos devuelven entidades en estado `Persistent` (`Managed`)**, vinculadas al contexto de persistencia (`EntityManager`) actual (salvo cuando una consulta JPQL proyecta escalares, `Object[]` o un DTO con `select new`, que no son entidades gestionadas).
:::

### Diagnóstico de consultas JPQL sobre *CarWorkshop*

::: pregunta ¿Qué fallos encuentras en estas cuatro consultas JPQL sobre CarWorkshop?
1. **`select * from TMechanics m`** → **Incorrecta:** usa `*` (propio de SQL, no JPQL) y el nombre de la **tabla SQL** (`TMechanics`) en lugar de la entidad (`Mechanic`).
2. **`select m from Mechanic m`** → **Correcta:** proyecta el alias `m` de la entidad `Mechanic` con alias obligatorio.
3. **`select m from mechanics m`** → **Incorrecta:** el nombre de la entidad respeta mayúsculas/minúsculas (`Mechanic`, no `mechanics`).
4. **`select * from TMechanics`** → **Incorrecta:** triple fallo: usa `*`, usa el nombre de la tabla SQL (`TMechanics`) y **omite el alias** obligatorio.
:::

::: pregunta ¿Es correcta la consulta `select w.vehicle.client from WorkOrder w where w.invoice.date = ‘12/12/2014’`?
**A nivel de navegación, sí** (tanto `w.vehicle.client` como `w.invoice.date` son rutas de valor único `N:1`). **A nivel de literal de fecha y comillas, no conviene:** las comillas tipográficas (`‘ ’`) no son válidas en JPQL (deben ser comillas simples ASCII `' '`), y las constantes de fecha en el repertorio oficial usan formato ISO **`'2014-12-12'`** (o mejor aún, un **parámetro enlazado** `LocalDate`).
:::

::: pregunta ¿Es correcta la consulta `select i.workOrders.vehicle.client from Invoice i where i.date = ‘12/12/2014’`?
**No es correcta.** El fallo principal es de navegación: **`i.workOrders` es una colección (`1:N`)**, y en JPQL está **prohibido atravesar colecciones mediante join implícito (`.`)**. Además presenta el mismo problema de comillas tipográficas y formato de fecha `'12/12/2014'`.

**Corrección:**
```sql
select w.vehicle.client
from Invoice i join i.workOrders w
where i.date = ?1
```
:::

::: pregunta ¿Qué tipos de join se distinguen en una consulta JPQL?
1. **Explícito en `FROM`** (`join` / `left join`).
2. **Implícito con punto (`.`)** (solo rutas `N:1` o `1:1`).
3. **Estilo *theta* en `WHERE`** (para entidades sin asociación mapeada).
4. **`JOIN FETCH` en `FROM`** (precarga perezosa en una consulta concreta).
:::

::: pregunta ¿Qué es un `join fetch`?
Es una cláusula JPQL que **fuerza la carga anticipada (*eager*)** de una asociación o colección perezosa únicamente para **esa consulta concreta** (sin cambiar el mapeo global). Tiene tres reglas/limitaciones estrictas:
1. **No puede declarar alias** (no se permite `left join fetch c.vehicles v`).
2. **Evitar varias colecciones en paralelo** en la misma consulta (multiplica filas).
3. **Usar `DISTINCT`** en `SELECT` para eliminar referencias duplicadas a la entidad raíz.
:::

## 5. Arquitectura {#arquitectura}

[Ver páginas 3–4 del PDF](ES.%20preguntas%20interesantes.pdf#page=3) · Fundamento: [Arquitectura](?u=repositorios-informacion%2Fjpa-arquitectura).

### Arquitectura hexagonal, puertos, adaptadores y patrones

::: pregunta Describe a grandes rasgos la arquitectura hexagonal. ¿Quién la describió así? ¿Con qué otro nombre se la conoce?
Documentada por **Alistair Cockburn en 2005**, sitúa el **dominio (`DOMAIN`)** en el núcleo sin dependencias externas, rodeado por **aplicación (`APPLICATION`)** y, en el exterior, **infraestructura (`INFRASTRUCTURE`)**, donde residen los adaptadores de entrada/salida (UI, servicios web, BD). Produce sistemas independientes de frameworks, UI y BD, y fácilmente comprobables. También se conoce como ***Ports & Adapters* (Puertos y Adaptadores)**.
:::

::: pregunta ¿En qué hexágono (capa) estaría el mapeador?, ¿y un comando?, ¿y la interfaz de usuario?, ¿y la implementación de un repositorio?
- **Mapeador ORM:** infraestructura (adaptador/framework).
- **Comando (`*Command`):** aplicación (`uo.ri.cws.application.service.*.commands`).
- **Interfaz de usuario (UI):** infraestructura / presentación (borde exterior, adaptador de entrada).
- **Implementación de un repositorio (`*JpaRepository`):** infraestructura (`uo.ri.cws.infrastructure.persistence.jpa.repository`).
:::

::: pregunta Si bajo la arquitectura hexagonal, en una clase del modelo de dominio hay `import uo.ri.cws.application.repository.*;`, ¿qué significa?
Significa una **violación grave de la regla de dependencia**: el dominio (`domain`) debe ser el núcleo **sin ninguna dependencia** hacia `application` ni hacia `infrastructure`.
:::

::: pregunta Desde el punto de vista de la arquitectura hexagonal, ¿podemos añadir la información de mapeo al modelo de dominio con anotaciones?, ¿por qué?
**Conviene evitarlo** si se busca pureza estricta hexagonal, porque las anotaciones de `jakarta.persistence.*` acoplan las clases del dominio al framework/API de persistencia. La solución hexagonal adoptada en el temario es **externalizar los mapeos y listeners en `META-INF/orm.xml`** (aunque las anotaciones son válidas en JPA y están validadas al compilar).
:::

::: pregunta Enumera los patrones que aparecen en la realización de CarWorkshop con mapeador.
Según el mapa `CWS/JPA` (unidad 07, p. 8): **Hexagonal / Ports & Adapters**, **Service Layer**, **Domain Model**, **Facade**, **Command**, **CommandExecutor**, **DTO**, **Assembler**, **Abstract Factory**, **Registry**, **Entity**, **Value Object**, **Aggregate**, **Repository**, **Data Mapper / ORM** y **Builder** (en pruebas `test_extended`).
:::

::: pregunta ¿Qué es un repositorio? ¿En qué se diferencia de un TDG?
Un **repositorio** es un almacén de objetos del dominio con **interfaz de colección** (`add`, `remove`, `findById` + consultas, **sin `update()`**). Un **TDG (*Table Data Gateway*)** pertenece a un enfoque tabular (JDBC), encapsula sentencias SQL agrupadas por tabla y trabaja con registros persistentes/DTOs de fila, incluyendo operaciones `update` explícitas.
:::

::: pregunta Clasifica estos puertos entre entrada y salida: MechanicCrudService, InvoiceRepository, MechanicQueries, EmailSender, ReportGenerator, InvoicingService.
- **Puertos de entrada (*inbound* — exponen operaciones de aplicación hacia el exterior):** **`MechanicCrudService`**, **`InvoicingService`**.
- **Puertos de salida (*outbound* — contratos que la aplicación necesita de infraestructura):** **`InvoiceRepository`**, **`MechanicQueries`**, **`EmailSender`**, **`ReportGenerator`**.
:::

::: pregunta ¿Qué son los puertos y qué son los adaptadores en Ports & Adapters? ¿En qué capa están cada uno?
- **Puertos:** son las **interfaces** que definen los contratos de entrada o salida de la aplicación; residen en la capa de **aplicación**.
- **Adaptadores:** son las **implementaciones concretas** que conectan esos puertos con la tecnología externa (UI, consola, JPA/BD, correo...); residen en la capa de **infraestructura**.
:::

### Comandos, `CommandExecutor`, `Registry`, inversión de dependencias y errores

::: pregunta ¿Qué misión cumple el `CommandExecutor`?
**Centralizar la gestión de transacciones** (`createEntityManager()`, `begin()`, `commit()`, `rollback()`, `close()`) y servir de punto único para **aspectos transversales** como control de acceso, auditoría y registro (*logging*), eliminando código repetido de los comandos.
:::

::: pregunta ¿Dónde se inicia y cierra una transacción?
Exclusivamente dentro de **`JpaCommandExecutor.execute(Command<T>)`** (en `infrastructure.persistence.jpa.executor`), nunca dentro de los comandos ni de los repositorios.
:::

::: pregunta ¿Dónde se aplica el patrón Registry en nuestra arquitectura?
En **`Factories`** (que almacena y da acceso a las factorías configuradas) y en **`Jpa`** (que almacena el `EntityManager` actual asociado al hilo).
:::

::: pregunta ¿Dónde hemos hecho una inversión de dependencias con respecto a la versión JDBC?
Entre **`business` (`application`) y `persistence` (`infrastructure`)**: en JDBC era `business -> persistence`; en JPA se invierte a **`persistence -> business`**, y además todo converge hacia **`model` (`domain`)**.
:::

::: pregunta ¿Cómo se unen a la transacción las operaciones de persistencia de los repositorios?
Accediendo al `EntityManager` ya creado y asociado al hilo actual mediante **`Jpa.getManager()`**, en vez de crear uno nuevo.
:::

::: pregunta Si la mayor parte de la lógica de negocio debe estar en el dominio, ¿qué deben hacer los comandos?
**Coordinar** el caso de uso en pocas líneas: validar argumentos (`ArgumentChecks`), recuperar entidades vía repositorios, comprobar reglas de negocio (`BusinessChecks`), invocar métodos del dominio, añadir/quitar en repositorios y devolver DTOs mediante `DtoAssembler`.
:::

::: pregunta ¿Cuándo una validación fallida se considera error de programación (`IllegalArgumentException`) o de negocio (`BusinessException`)?
- **`IllegalArgumentException` (error de programación):** incumplimiento de precondiciones internas o argumentos inválidos (por ejemplo `null`, cadena en blanco donde no debería ser posible si el llamador cumplió el contrato), validados con `ArgumentChecks`.
- **`BusinessException` (error de lógica/negocio):** incumplimiento de reglas de negocio (facturar orden inexistente o no aprobada, insertar NIF duplicado, borrar vehículo con órdenes), validado con `BusinessChecks`.
:::

::: pregunta Estoy escribiendo un comando en el que me salen muchas líneas de código, ¿qué es muy probable que esté haciendo mal?
Es muy probable que estés **filtrando lógica de negocio al comando** (creando un modelo de dominio anémico, volviendo al estilo *Transaction Script* de JDBC) en lugar de delegarla en las **entidades y *value objects* del dominio**, o bien repitiendo código transversal que corresponde a `CommandExecutor`.
:::

::: pregunta ¿En qué clase añadirías una auditoría `<usuario, fecha, hora, método invocado>` con `ThreadLocal` para escribirla una sola vez?
En **`CommandExecutor` / `JpaCommandExecutor`**, porque todos los comandos de la capa de servicio pasan por su método `execute(Command<T> cmd)` (p. 25 de unidad 07). *(Explicación didáctica: si además se necesitara el nombre exacto del método de la interfaz de servicio en vez de la clase comando, podría combinarse con un proxy/decorador alrededor de la fachada; en la arquitectura del curso el punto único previsto es `CommandExecutor`.)*
:::

### Casos prácticos avanzados: `LazyInitializationException`, navegación y colaboración entre comandos

> **Código original del enunciado (p. 4):**

```java title="Fragmento de p. 4 (con errata original Cliente/Client)" origen="página 4"
// Capa de presentación
AdminService as = Factory.service.forAdminServices();
Cliente c = as.findClientById( 123 );
for (Vehicle v : c.getVehicles()) {
    Printer.print( v );
}

// Capa de servicio
class AdminServicesImpl implements AdminService {
    Client findClientById(Long id) {
        EntityManager em = getEntityManagerAndOpenTrx();
        try {
            return em.find(Cliente.class, id);
        } finally {
            closeTrxAndEntityManager();
        }
    }
}
```

::: solucion Diagnóstico completo: ¿funcionará el código anterior con mapeo por defecto?
**No funcionará.** Lanzará una **`LazyInitializationException`** al intentar iterar `c.getVehicles()` en la capa de presentación:
1. Con mapeo por defecto, `Client.vehicles` es un extremo **`MANY`**, por lo que su carga es **`LAZY`**.
2. `findClientById(123)` devuelve la entidad `Client`, pero **el bloque `finally` cierra el `EntityManager` y la transacción** antes de retornar a presentación.
3. Cuando presentación ejecuta `c.getVehicles()`, `c` está en estado **`Detached`** con la colección sin inicializar, y al no haber contexto abierto salta **`LazyInitializationException`**.
4. Además, **viola la arquitectura hexagonal** al devolver una entidad del dominio (`Client`) desde la capa de servicio en lugar de un DTO (`ClientDto` / `Optional<ClientDto>`). *(Errata tipográfica del PDF: mezcla `Cliente` y `Client`.)*
:::

::: pregunta En el código de un comando: tengo un objeto `Vehicle` obtenido con `find(...)` y necesito todas sus `WorkOrders`. ¿Cómo me hago con ellas? Señala la más sencilla.
1. **La más sencilla:** **navegar directamente el grafo** con **`vehicle.getWorkOrders()`**. Como estamos dentro de un comando, el `EntityManager` y la transacción están abiertos y `vehicle` está **`Persistent`**, así que JPA carga la colección bajo demanda de forma transparente.
2. **Alternativa:** llamar a una consulta del repositorio (p. ej. `workOrderRepo.findByVehicleId(vehicle.getId())`), útil solo si se requiere filtrado, ordenación o evitar problemas de rendimiento/`n+1`.
:::

::: pregunta En el código de una clase Action (presentación): tengo un objeto `VehicleDto` y necesito todas sus órdenes de trabajo. ¿Cómo me hago con ellas?
Un **`VehicleDto` es un simple contenedor de datos sin asociaciones navegables** (y el contexto de persistencia ya está cerrado). Por tanto, **hay que invocar una operación de la capa de servicio** (por ejemplo `findWorkOrdersByVehicleId(dto.id)` o `findWorkOrdersByPlateNumber(dto.plateNumber)`) a través de `Factories.service`, obteniendo una lista de DTOs.
:::

::: pregunta ¿Puede un comando invocar a otro comando? Matiza la respuesta.
**Matiz:**
- **Si lo invoca pasándolo por `CommandExecutor`:** **NO**, porque abriría un segundo `EntityManager` y otra transacción independiente, rompiendo la unidad transaccional atómica del caso de uso.
- **Si llama directamente a `otroCmd.execute()`:** técnicamente compartiría el mismo `EntityManager` y transacción del hilo, pero **acopla comandos de casos de uso entre sí** (y el otro comando podría no respetar las precondiciones/DTOs del primero). La mejor práctica es **extraer la lógica compartida a métodos del dominio** (o a una clase colaboradora) e invocarla desde ambos comandos.
:::

::: pregunta ¿Puede un comando llamar a la capa de servicio? Matiza la respuesta.
**En general NO debe hacerlo.** Llamar a una fachada de servicio desde un comando:
1. Reentra por `CommandExecutor`, abriendo una transacción y un `EntityManager` nuevos (rompiendo la atomicidad).
2. Mezcla niveles de abstracción y acopla casos de uso entre sí.
3. Un comando debe colaborar únicamente con el **modelo de dominio**, **repositorios**, **consultas**, **`Factories`** y **`DtoAssembler`**.
:::

## Síntesis y referencias {#sintesis}

::: examen Puntos más repetidos en las 5 bloques de preguntas
1. **Entidad vs `ValueType`:** identidad inmutable (`equals`/`hashCode` solo por identidad) frente a sin identidad e inmutable (`equals`/`hashCode` por todos los atributos).
2. **Estado `Persistent` y `dirty checking`:** tras `find(...)` + modificaciones, basta **`commit()`**; cerrar el EM convierte las entidades en `Detached` y origina **`LazyInitializationException`**.
3. **Mapeo:** `mappedBy` obligatorio en bidireccionales; `MANY = LAZY`, `ONE = EAGER`; `JOIN FETCH` precarga por consulta; cambiar SGBD solo requiere `persistence.xml` + driver JDBC.
4. **JPQL:** no `select *`, no tablas SQL, sí alias; no atravesar colecciones con `.`; parámetros `:p` o `?1` (empezando en 1); interfaz fluida.
5. **Hexagonal:** `domain` sin dependencias; puertos en `application` (entrada = servicios, salida = repositorios/consultas/externos), adaptadores en `infrastructure`; transacciones y auditoría en `CommandExecutor`; `Vehicle` en comando → navegar, `VehicleDto` en UI → llamar servicio.
:::

**Enlaces a las unidades del bloque JPA:**

- [01. Introducción](?u=repositorios-informacion%2Fjpa-introduccion) · [02. Desadaptación O/R](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional) · [03. Modelo de dominio a Java](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java) · [04. Gestión de objetos persistentes](?u=repositorios-informacion%2Fjpa-gestion-de-objetos-persistentes) · [05. Mapeo de clases](?u=repositorios-informacion%2Fjpa-mapeo-de-clases) · [06. Consultas con JPQL](?u=repositorios-informacion%2Fjpa-consultas-con-jpql) · [07. Arquitectura](?u=repositorios-informacion%2Fjpa-arquitectura) · [08. Ejemplos JPQL](?u=repositorios-informacion%2Fjpa-ejemplos-de-consultas-jpql).

**Enlaces al PDF original:**

- [Modelo en Java y mapeador](ES.%20preguntas%20interesantes.pdf#page=1) · [Mapeador, mapeo y JPQL](ES.%20preguntas%20interesantes.pdf#page=2) · [JPQL y arquitectura](ES.%20preguntas%20interesantes.pdf#page=3) · [Auditoría, código `AdminServicesImpl` y comandos](ES.%20preguntas%20interesantes.pdf#page=4).

### Cobertura y notas de revisión

- **Páginas analizadas:** 1–4 (100 % del PDF `ES. preguntas interesantes.pdf`).
- **Figuras extraídas:** 0 (la única imagen del PDF es el logotipo institucional de la Universidad de Oviedo en la página 1).
- **Origen de las respuestas:** el PDF original contiene exclusivamente preguntas; todas las respuestas se elaboran apoyándose en las unidades `01`–`07` de este repositorio (marcando explícitamente como **Explicación didáctica** el ejercicio de `Alumno`/`Asignatura`/`Matricula` y los matices de síntesis).
- **Erratas originales detectadas en el PDF:**
  1. `"se debe deben"` (p. 1).
  2. `"se matrícula"` con tilde en vez de `"se matricula"` (p. 2).
  3. `"¿A que puede ser debido"` sin tilde en `"qué"` (p. 2).
  4. Mezcla `"Cliente c"` / `"Cliente.class"` con `"Client findClientById"` en el código de p. 4, y comillas tipográficas `‘12/12/2014’` en las consultas de p. 3.
  5. En p. 3, bajo la pregunta `"¿Cuáles son los puertos y cuáles son los adaptadores?"`, se responde integrándola con la pregunta inmediatamente anterior sobre *Ports & Adapters*.
