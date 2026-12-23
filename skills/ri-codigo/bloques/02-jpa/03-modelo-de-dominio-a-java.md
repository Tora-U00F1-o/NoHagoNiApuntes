---
bloque: 02-jpa
unidad: 03-modelo-de-dominio-a-java
id_unidad: jpa-modelo-de-dominio-a-java
fuente_pdf: ES. Implementar modelos de dominio en Java.pdf
paginas_revisadas: 1-48
estado: Activa
cargar_cuando: crear o modificar entidades, tipos valor, agregados, clases asociativas, constructores, getters/setters, clase Associations, equals(), hashCode() o toString() en el modelo de dominio Java
---

# Reglas de código — Modelo de dominio a Java

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Imponer las reglas exactas de implementación en Java de entidades, tipos valor, agregados, asociaciones bidireccionales, identidad, clases asociativas y métodos de `Object` (`equals`, `hashCode`, `toString`) extraídas del temario.
- **Reglas críticas (máxima prioridad):**
  - `JPA-U03-MUST-02` y `JPA-U03-NO-01`: Preservar encapsulación real con tipos inmutables o **copias defensivas** (constructores, *getters* y *setters*) para `Date` y colecciones.
  - `JPA-U03-MUST-04` y `JPA-U03-MUST-05`: Validar siempre parámetros (`ArgumentChecks`) y delegar constructores parciales en el constructor completo con `this(...)`, **recibiendo siempre la identidad natural** (`JPA-U03-MUST-09`).
  - `JPA-U03-MUST-07` y `JPA-U03-NO-03`/`NO-04`: Mantener asociaciones bidireccionales coherentes mediante `Associations.<Rol>.link/unlink` (o métodos en la raíz para agregados) con el **orden obligatorio** (`set → add` en `link`; `remove → set(null)` en `unlink`).
  - `JPA-U03-MUST-10`: En clases asociativas (`Charge`), llamar a `Associations.<Clase>.link(...)` como **última línea del constructor**.
  - `JPA-U03-MUST-11`, `JPA-U03-MUST-12` y `JPA-U03-NO-10`: `equals`/`hashCode` en entidades **solo con identidad** (o artificial); en tipos valor con **todos los atributos**; `toString()` **sin referencias ni colecciones de otras entidades**.
- **Dependencias con otras fichas:** Concreta en Java los conceptos de [01-introduccion.md](01-introduccion.md) y [02-desadaptacion-objeto-relacional.md](02-desadaptacion-objeto-relacional.md).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JPA-U03-MUST-01` | Declarar todos los atributos de las clases del modelo de dominio como **`private`**, exponiendo *getters*/*setters* únicamente cuando sea necesario. | Todas las clases de dominio | Revisar que no haya atributos `public` ni *setters* innecesarios (especialmente en campos `*` de solo lectura). | `PDF p. 5, 30`, `unidad.md#uml-a-java` |
| `JPA-U03-MUST-02` | Preservar la encapsulación frente a atributos mutables (`java.util.Date`, colecciones `Set`/`List`/`Collection`): usar tipos inmutables o aplicar **copias defensivas** en constructores, *getters* y *setters* (`new Date(d.getTime())`, `new HashSet<>(...)`, `Collections.unmodifiableSet(...)`). | Constructores, *getters* y *setters* | Comprobar que ningún método público devuelve ni almacena directamente una referencia mutable externa/interna. | `PDF p. 6-8, 16, 20, 24`, `unidad.md#encapsulacion` |
| `JPA-U03-MUST-03` | Inicializar en la propia **declaración** los atributos cuyo valor inicial no dependa de los parámetros del constructor (p. ej. estado inicial, `new HashSet<>()`). | Atributos de clase | Verificar que los constructores no repiten inicializaciones constantes ni colecciones vacías. | `PDF p. 9`, `unidad.md#constructores` |
| `JPA-U03-MUST-04` | **Validar siempre los parámetros** de los constructores (p. ej. mediante `ArgumentChecks.isNotNull(...)` y `ArgumentChecks.isTrue(...)`). | Constructores | Comprobar que todo constructor completo valida nulos y precondiciones antes de asignar campos. | `PDF p. 10-11, 39`, `unidad.md#constructores` |
| `JPA-U03-MUST-05` | Cuando existan varios constructores, **evitar código repetido** invocando al **constructor completo** mediante `this(...)` con valores por defecto para los parámetros omitidos. | Clases con múltiples constructores | Verificar que los constructores parciales delegan con `this(...)` en uno completo. | `PDF p. 11, 39`, `unidad.md#constructores` |
| `JPA-U03-MUST-06` | Representar la multiplicidad **UNO** (`1`, `0..1` o sin indicar) con referencia simple y la multiplicidad **MUCHOS** (`0..*`, `1..*`) con colección inicializada (sin *setter* público). | Atributos de asociación | Confirmar ausencia de `setX(Set<...>)` público y presencia de inicialización en extremos MUCHOS. | `PDF p. 13, 16`, `unidad.md#implementacion-asociaciones` |
| `JPA-U03-MUST-07` | Mantener **coherentes las referencias cruzadas** en toda asociación bidireccional respetando el **orden obligatorio**: en `link`, primero asignar la referencia (`_set...`/`set...`) y luego añadir a la colección (`add`); en `unlink`, primero eliminar de la colección (`remove`) y luego asignar `null`. | `Associations.*` y métodos de mantenimiento | Inspeccionar línea a línea el orden en todos los métodos `link`/`unlink`/`add*`/`remove*`. | `PDF p. 17, 20, 22-23, 44`, `unidad.md#gestion-asociaciones` |
| `JPA-U03-MUST-08` | En los **agregados**, realizar todos los cambios y la creación/eliminación de miembros internos **exclusivamente a través de la raíz del agregado**, garantizando reglas de negocio, invariantes y persistencia/borrado como unidad. | Agregados (`WorkOrder`, `Invoice`, …) | Verificar que la raíz expone los métodos de gestión interna y controla invariantes. | `PDF p. 33-34`, `unidad.md#entidades-tipos-valor-agregados` |
| `JPA-U03-MUST-09` | **Recibir y fijar siempre la identidad natural en todo constructor**, incluso si la entidad utiliza identidad artificial (`UUID`). | Constructores de entidades | Comprobar que todos los constructores de cada entidad incluyen al menos los atributos `@` de identidad natural. | `PDF p. 37-39`, `unidad.md#representacion-identidad` |
| `JPA-U03-MUST-10` | En **clases asociativas** (`Charge`), transformar previamente el diagrama a dos asociaciones `1`–`0..*`, declarar ambos extremos como identidad y parámetros mínimos del constructor, **invocar `Associations.<Clase>.link(...)` como última línea del constructor** y sincronizar **ambas ramas** con *setters* de paquete. | Clases asociativas | Verificar diagrama transformado, parámetros mínimos, `link` en última línea y ambas ramas en `Associations`. | `PDF p. 40-45`, `unidad.md#clases-asociativas` |
| `JPA-U03-MUST-11` | Redefinir `equals()` y `hashCode()` en **entidades** usando **únicamente los atributos de identidad** (o el atributo artificial si se usa identidad artificial). | Clases `«entity»` | Revisar los campos referenciados en `equals()`/`hashCode()` de cada entidad. | `PDF p. 46`, `unidad.md#equals-hashcode-tostring` |
| `JPA-U03-MUST-12` | Redefinir `equals()` y `hashCode()` en **tipos valor** usando **todos los atributos**, manteniendo su inmutabilidad (sin *setters* ni exposición de estado mutable). | Clases `«value type»` | Comprobar que todos los campos participan en `equals()`/`hashCode()` y no existen mutadores. | `PDF p. 32, 47`, `unidad.md#equals-hashcode-tostring` |
| `JPA-U03-MUST-13` | Redefinir `toString()` (generado con el IDE) para depuración **excluyendo cualquier referencia o colección hacia otras entidades**. | Entidades (y tipos valor) | Revisar `toString()` de cada entidad y confirmar ausencia de otras entidades o colecciones. | `PDF p. 48`, `unidad.md#equals-hashcode-tostring` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JPA-U03-CONV-01` | Separar visualmente los atributos naturales de los derivados de asociaciones mediante comentarios. | `// ---- natural attributes ----` y `// ---- accidental attributes ----` | Clases de dominio | `PDF p. 5`, `unidad.md#uml-a-java` |
| `JPA-U03-CONV-02` | Usar `Set` (inicializado con `new HashSet<>()`) en colecciones de multiplicidad MUCHOS (99 % de los casos), salvo que se necesite orden/duplicados (`List` o `Collection`). | `private Set<WorkOrder> workOrders = new HashSet<>();` | Extremos MUCHOS | `PDF p. 13`, `unidad.md#implementacion-asociaciones` |
| `JPA-U03-CONV-03` | Implementar la alternativa recomendada de gestión de asociaciones bidireccionales mediante una clase `Associations` con clases internas estáticas por asociación y métodos estáticos `link` / `unlink`. | `Associations.Pay.link(c, pm)` y `Associations.Charges.link(i, this, pm)` | Paquete de dominio | `PDF p. 21-23, 44`, `unidad.md#gestion-asociaciones` |
| `JPA-U03-CONV-04` | Proveer **doble getter** en extremos MUCHOS y **setter de paquete** en extremos UNO para uso exclusivo de `Associations` en el mismo paquete. | `/*package*/ Set<PaymentMean> _getPaymentMeans()`, `public Set<PaymentMean> getPaymentMeans()`, `/*package*/ void _setClient(Client c)` | Extremos de asociaciones bidireccionales | `PDF p. 24-25, 42-43, 45`, `unidad.md#gestion-asociaciones` |
| `JPA-U03-CONV-05` | Interpretar correctamente los 4 símbolos no estándar de los diagramas de dominio de la asignatura. | `@` identidad · `>` extremo de asociación reificado · `*` solo lectura · `!` fijado en el constructor | Lectura UML → Java | `PDF p. 30`, `unidad.md#modelo-dominio-simbolos` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JPA-U03-NO-01` | Devolver referencias internas directas a `java.util.Date` o colecciones mutables (`return endDate;`, `return images;`) desde un *getter*. | Rompe la encapsulación: el cliente puede mutar la fecha o vaciar/alterar la colección sin pasar por la clase. | Devolver copia defensiva (`new Date(date.getTime())`, `new HashSet<>(...)`) o `Collections.unmodifiableSet(...)`, o usar tipos inmutables. | `PDF p. 6-8`, `unidad.md#encapsulacion` |
| `JPA-U03-NO-02` | Exponer *setter* público para colecciones de asociación (extremos MUCHOS). | Permite reemplazar la colección completa y romper las referencias cruzadas y la encapsulación. | Omitir el *setter* y gestionar enlaces con `Associations` o métodos de agregado (`add*`/`remove*`). | `PDF p. 16, 20, 24`, `unidad.md#implementacion-asociaciones` |
| `JPA-U03-NO-03` | Gestionar asociaciones bidireccionales manualmente desde el código cliente (`c.getPaymentMeans().add(pm); pm.setClient(c);`). | Desaconsejado expresamente: código repetitivo, propenso a errores y **rompe la encapsulación**. | Usar `Associations.<Rol>.link/unlink` (recomendado) o métodos en un extremo (agregados). | `PDF p. 17-18`, `unidad.md#gestion-asociaciones` |
| `JPA-U03-NO-04` | Invertir el orden en `link` (`add` antes de `set`) o en `unlink` (`set(null)` antes de `remove`). | El PDF recalca repetidamente que **el orden importa** para mantener las referencias cruzadas coherentes (y evita corrupción en colecciones *hash* si la identidad depende de la referencia). | En `link`: `set` → `add`. En `unlink`: `remove` → `set(null)`. | `PDF p. 20, 22-23, 44`, `unidad.md#gestion-asociaciones` |
| `JPA-U03-NO-05` | Repetir inicializaciones constantes dentro del constructor o duplicar validación/asignación entre constructores sobrecargados. | Genera código repetido y propenso a divergencias. | Inicializar constantes en la declaración y delegar constructores parciales en el completo con `this(...)`. | `PDF p. 9, 11`, `unidad.md#constructores` |
| `JPA-U03-NO-06` | Omitir los atributos de identidad natural en algún constructor (incluso si existe un campo `id` artificial). | Las entidades siempre tienen identidad natural y debe fijarse desde el momento de construcción. | Exigir al menos los atributos de identidad natural en todo constructor. | `PDF p. 37, 39`, `unidad.md#representacion-identidad` |
| `JPA-U03-NO-07` | Añadir *setters*, mutadores o tipos mutables (como `java.util.Date`) expuestos en un **tipo valor**. | Los tipos valor deben ser estrictamente inmutables y no exponer estado interno mutable. | Fijar todos los atributos en el constructor sin *setters* y evitar exponer estado mutable. | `PDF p. 7, 32`, `unidad.md#entidades-tipos-valor-agregados` |
| `JPA-U03-NO-08` | Crear, modificar o eliminar miembros internos de un agregado saltándose su raíz. | Viola el límite de consistencia y puede romper invariantes de negocio. | Invocar únicamente métodos de la raíz del agregado. | `PDF p. 33-34`, `unidad.md#entidades-tipos-valor-agregados` |
| `JPA-U03-NO-09` | Incluir atributos no identitarios en `equals()`/`hashCode()` de una entidad, u omitir algún atributo en `equals()`/`hashCode()` de un tipo valor. | Contradice la semántica de identidad de entidades frente a igualdad por valor. | Entidades: solo atributos de identidad (o artificial). Tipos valor: todos los atributos. | `PDF p. 46-47`, `unidad.md#equals-hashcode-tostring` |
| `JPA-U03-NO-10` | Incluir referencias o colecciones a otras entidades dentro de `toString()`. | Prohibido expresamente en la diapositiva 48 (ejemplo `Averia`: se excluyen `factura`, `mecanico`, `vehiculo`, `intervenciones`). | Generar `toString()` incluyendo únicamente los atributos propios no relacionales. | `PDF p. 48`, `unidad.md#equals-hashcode-tostring` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### 1. `JPA-U03-NO-01` — Encapsulación de mutables (`Date` y `Set`)

**PROHIBIDO (MAL):**

```java
public Date getEndDate() { return endDate; }        // ¡Inseguro! Date es mutable
public Set<Image> getImages() { return images; }    // ¡Inseguro! El cliente puede hacer clear()
```

**OBLIGATORIO (BIEN):**

```java
public WorkOrder(Vehicle v, Date date) {
    this(v);
    this.date = new Date(date.getTime());           // copia defensiva
}
public Date getEndDate() {
    return new Date(this.endDate.getTime());        // copia defensiva
}
public Set<Image> getImages() {
    return new HashSet<>(images);                   // o Collections.unmodifiableSet(images)
}
```

#### 2. `JPA-U03-NO-03` y `JPA-U03-NO-04` — Gestión de asociaciones bidireccionales y orden

**PROHIBIDO (MAL):**

```java
// Desde el cliente (rompe encapsulación y es propenso a errores)
c.getPaymentMeans().add(pm);
pm.setClient(c);

// O con orden invertido en link/unlink:
c._getPaymentMeans().add(pm);   // MAL: add antes de _setClient
pm._setClient(c);
```

**OBLIGATORIO (BIEN):**

```java
// Alternativa recomendada: Associations.Pay (mismo paquete)
public static class Pay {
    public static void link(Client c, PaymentMean pm) {
        pm._setClient(c);                   // 1.º set
        c._getPaymentMeans().add(pm);       // 2.º add
    }
    public static void unlink(Client c, PaymentMean pm) {
        c._getPaymentMeans().remove(pm);    // 1.º remove
        pm._setClient(null);                // 2.º set a null
    }
}
```

#### 3. `JPA-U03-NO-05` y `JPA-U03-NO-06` — Constructores e identidad natural

**PROHIBIDO (MAL):**

```java
// Repite inicializaciones/validaciones o no exige la identidad natural
public Client() {
    this.paymentMeans = new HashSet<>(); // ya se inicializa en la declaración
}
```

**OBLIGATORIO (BIEN):**

```java
private Set<PaymentMean> paymentMeans = new HashSet<>();

public Client(Nif nif) {
    this(nif, new FullName("No name", "No surname"),
         new Email("default@example.com"), new PhoneNumber("+34600000000"), null);
}

public Client(Nif nif, FullName fullName, Email email, PhoneNumber phone, Address address) {
    ArgumentChecks.isNotNull(nif);
    ArgumentChecks.isNotNull(fullName);
    ArgumentChecks.isNotNull(email);
    ArgumentChecks.isNotNull(phone);
    this.nif = nif;
    this.fullName = fullName;
    this.email = email;
    this.phone = phone;
    this.address = address;
}
```

#### 4. `JPA-U03-MUST-10` — Clase asociativa (`Charge`)

**PROHIBIDO (MAL):**

```java
public Charge(Invoice i, PaymentMean pm, Money amount) {
    Associations.Charges.link(i, this, pm); // MAL: no está como última línea
    this.amount = amount;
}
```

**OBLIGATORIO (BIEN):**

```java
public Charge(Invoice i, PaymentMean pm, Money amount) {
    // validaciones y asignación de resto de atributos
    this.amount = amount;
    Associations.Charges.link(i, this, pm); // última línea del constructor
}
```

#### 5. `JPA-U03-NO-09` y `JPA-U03-NO-10` — `equals`/`hashCode`/`toString`

**PROHIBIDO (MAL):**

```java
// En una entidad: incluir campos no identitarios en equals/hashCode
// En toString(): incluir factura, mecanico, vehiculo, intervenciones
```

**OBLIGATORIO (BIEN):**

```java
// Entidad: equals() y hashCode() SOLO con atributos de identidad (o artificial)
// Tipo valor: equals() y hashCode() con TODOS los atributos (city, street, zipcode)
// toString(): generado por IDE excluyendo referencias y colecciones a otras entidades
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JPA-U03-IF-01` | La asociación es **bidireccional** y forma parte de un **agregado** (propiedad interna controlada por la raíz). | Se admite la alternativa de métodos de mantenimiento en la raíz (`addX`/`removeX`) manteniendo el orden obligatorio (`set` → `add`; `remove` → `set(null)`). | `PDF p. 19-20, 33-34`, `unidad.md#gestion-asociaciones` |
| `JPA-U03-IF-02` | La asociación es **bidireccional** en el caso general. | Usar la alternativa recomendada: clase `Associations` con clases internas estáticas `link`/`unlink`, doble getter (`_getX`/`getX`) y setter de paquete (`_setX`). | `PDF p. 21-25`, `unidad.md#gestion-asociaciones` |
| `JPA-U03-IF-03` | La entidad utiliza **identidad artificial** (p. ej. `UUID`). | Usar el atributo de identidad artificial en `equals()`/`hashCode()`, **pero seguir recibiendo y fijando la identidad natural en todos los constructores**. | `PDF p. 37, 39, 46`, `unidad.md#equals-hashcode-tostring` |
| `JPA-U03-IF-04` | La asociación es **unidireccional** (con flecha en el diagrama UML). | Declarar la referencia o colección **solo** en la clase origen; la clase destino no mantiene referencia inversa. | `PDF p. 15`, `unidad.md#implementacion-asociaciones` |

## 6. Contratos técnicos exactos

- **Firmas, constructores, visibilidad y tipos:**
  - Atributos: `private`.
  - Métodos internos para `Associations` (mismo paquete): `/*package*/ Set<T> _getX()` (devuelve colección real), `/*package*/ void _setX(T x)`.
  - Getters públicos de colecciones: `public Set<T> getX()` devolviendo `new HashSet<>(x)` o `Collections.unmodifiableSet(x)`.
  - Clases asociativas: constructor mínimo recibe ambos extremos (`(Invoice i, PaymentMean pm, ...)`), `Associations.Charges.link(i, this, pm)` como última línea; `Associations.Charges.link` asigna `_setInvoice` y `_setPaymentMean` antes de añadir `c` a `i._getCharges()` y `pm._getCharges()`.
- **Símbolos del diagrama de dominio CWS (p. 28–30):** `@` identidad, `>` extremo de asociación reificado, `*` solo lectura, `!` fijado en el constructor.
- **Identidad natural en jerarquías (p. 38):** puede definirse en las clases derivadas (p. ej. `PaymentMean` abstracta; `CreditCard` con `@number`, `Cash` con `@client`).
- **Tipos valor de CWS (p. 29):** `Address`, `FullName`, `Email`, `PhoneNumber`, `Nif`, `LicensePlate`, `CreditCardNumber`, `VoucherCode`, `Percentage`, `Money`.
- **Nota sobre `Address` (p. 47):** la captura muestra `implements Serializable` y un constructor vacío `public Address() {}` comentado como «No-arg constructor for ...». Su propósito JPA se concretará en la unidad de mapeo.

## 7. Excepciones, transacciones y ciclo de vida

- **Validación de argumentos:** usar `ArgumentChecks` en los constructores para validar nulos e invariantes de entrada (`PDF p. 10-11, 39`).
- **Ciclo de vida de tipos valor y miembros de agregados:** los tipos valor dependen de su entidad propietaria (`PDF p. 32`); los miembros internos de un agregado dependen de su raíz, que persiste y elimina el agregado como una unidad (`PDF p. 33-34`).
- **Transacciones:** no se tratan en esta unidad (modelo de dominio puro).

## 8. Límites, erratas y ambigüedades de la fuente

- **Erratas en PDF:**
  - `p. 7`: `Set<Vehicles> vehicles = c.getVehicles()` (plural y falta `;`) y `this.fecha.getTime()` dentro de `getEndDate()` (campo `endDate` en p. 6).
  - `p. 8`: `getFecha()` sobre el campo `private Date date;`.
  - `p. 15`: textos «Unidireccional» y «Bidireccional» superpuestos en el pie.
  - `p. 42-43`: falta `)` en `/*package*/ void _setInvoice(Invoice i {`.
  - `p. 44`: en `unlink(Charge c)` se usan `i` y `pm` sin haberlos obtenido previamente de `c` (en Java compilable hay que recuperar ambos extremos antes de `remove`).
- **No especificado en esta unidad:** anotaciones/XML JPA, `EntityManager`, constructor sin argumentos obligatorio de JPA para entidades (solo se insinúa en la captura de `Address` en p. 47).

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JPA-U03-MUST-01`: ¿Todos los atributos son `private` y solo existen *getters*/*setters* necesarios (sin *setters* en `*`)?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-02`: ¿Los tipos mutables (`Date`, colecciones) se protegen con inmutabilidad o copias defensivas en constructores, *getters* y *setters*?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-03`: ¿Los atributos que no dependen de parámetros se inicializan en la declaración?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-04`: ¿Todo constructor completo valida sus parámetros (`ArgumentChecks`)?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-05`: ¿Los constructores parciales delegan en el constructor completo con `this(...)`?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-06`: ¿Multiplicidad UNO = referencia simple y MUCHOS = colección inicializada sin *setter* público?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-07`: ¿Todas las asociaciones bidireccionales respetan `set → add` en `link` y `remove → set(null)` en `unlink`?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-08`: ¿Cambios y altas/bajas de miembros internos de agregados pasan siempre por la raíz?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-09`: ¿Todos los constructores de cada entidad reciben y fijan su identidad natural?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-10`: ¿Las clases asociativas transforman a dos `1`–`0..*`, reciben ambos extremos, llaman a `link(...)` como última línea del constructor y sincronizan ambas ramas?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-11`: ¿`equals()` y `hashCode()` en entidades usan solo atributos de identidad (o artificial)?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-12`: ¿`equals()` y `hashCode()` en tipos valor usan todos sus atributos y la clase es inmutable?
- [ ] `PASS / FAIL` — `JPA-U03-MUST-13`: ¿`toString()` está redefinido sin referencias ni colecciones a otras entidades?
- [ ] `PASS / FAIL` — `JPA-U03-CONV-01`: ¿Se separan `natural attributes` y `accidental attributes` con comentarios?
- [ ] `PASS / FAIL` — `JPA-U03-CONV-02`: ¿Se usa `Set`/`new HashSet<>()` en extremos MUCHOS salvo necesidad justificada de `List`/`Collection`?
- [ ] `PASS / FAIL` — `JPA-U03-CONV-03`: ¿Se usa la clase `Associations` con clases internas estáticas `link`/`unlink`?
- [ ] `PASS / FAIL` — `JPA-U03-CONV-04`: ¿Existen `_getX()`/`getX()` (doble getter) y `_setX()` de paquete donde corresponde?
- [ ] `PASS / FAIL` — `JPA-U03-CONV-05`: ¿Se respetan en código los símbolos `@`, `>`, `*` y `!` del diagrama?
- [ ] `PASS / FAIL` — `JPA-U03-NO-01`: ¿Ausencia de `return` directo de `Date` o colecciones mutables?
- [ ] `PASS / FAIL` — `JPA-U03-NO-02`: ¿Ausencia de *setters* públicos para colecciones de asociación?
- [ ] `PASS / FAIL` — `JPA-U03-NO-03`: ¿Ausencia de gestión manual de asociaciones bidireccionales en el cliente?
- [ ] `PASS / FAIL` — `JPA-U03-NO-04`: ¿Ausencia de orden invertido en `link`/`unlink`?
- [ ] `PASS / FAIL` — `JPA-U03-NO-05`: ¿Ausencia de inicializaciones constantes o lógica duplicada entre constructores?
- [ ] `PASS / FAIL` — `JPA-U03-NO-06`: ¿Ausencia de constructores de entidad sin los atributos de identidad natural?
- [ ] `PASS / FAIL` — `JPA-U03-NO-07`: ¿Ausencia de *setters* o estado mutable expuesto en tipos valor?
- [ ] `PASS / FAIL` — `JPA-U03-NO-08`: ¿Ausencia de modificaciones directas a miembros internos de un agregado fuera de su raíz?
- [ ] `PASS / FAIL` — `JPA-U03-NO-09`: ¿Ausencia de campos no identitarios en `equals`/`hashCode` de entidades o campos omitidos en tipos valor?
- [ ] `PASS / FAIL` — `JPA-U03-NO-10`: ¿Ausencia de referencias o colecciones a otras entidades en `toString()`?
- [ ] `PASS / FAIL` — `JPA-U03-IF-01`: (O `N/A`) Si la asociación pertenece a un agregado y usa `addX`/`removeX`, ¿mantiene el orden obligatorio?
- [ ] `PASS / FAIL` — `JPA-U03-IF-02`: (O `N/A`) Para asociaciones bidireccionales generales, ¿se usa `Associations`?
- [ ] `PASS / FAIL` — `JPA-U03-IF-03`: (O `N/A`) Si usa identidad artificial, ¿`equals`/`hashCode` usan ese atributo y el constructor sigue fijando la identidad natural?
- [ ] `PASS / FAIL` — `JPA-U03-IF-04`: (O `N/A`) Si es unidireccional, ¿solo el origen mantiene la referencia?
