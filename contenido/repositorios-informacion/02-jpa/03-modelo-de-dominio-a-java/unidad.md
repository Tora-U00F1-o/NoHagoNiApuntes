---
asignatura: Repositorios de Información
titulo: Modelo de dominio a Java
resumen: Traducción sistemática de diagramas UML y modelos de dominio (entidades, tipos valor, agregados, identidad natural/artificial y clases asociativas) a clases Java encapsuladas con gestión coherente de asociaciones, equals, hashCode y toString.
fuente: ES. Implementar modelos de dominio en Java.pdf
---

# Modelo de dominio a Java

Esta unidad muestra cómo traducir de forma rigurosa un diagrama de clases UML y un **modelo de dominio** a código **Java** limpio, encapsulado y coherente. El recorrido avanza en dos fases (p. 2): primero **lo básico de clases UML a Java** (atributos, encapsulación, constructores y asociaciones) y después **los detalles de un modelo de dominio** (entidades, tipos valor, agregados, símbolos propios, identidad natural/artificial, clases asociativas y redefinición de `equals()`, `hashCode()` y `toString()`).

[Abrir el documento original](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf).

::: cifras
48 | diapositivas originales
2 | partes: de UML a Java y detalles del modelo de dominio
3 | alternativas para gestionar asociaciones bidireccionales
4 | símbolos especiales no estándar UML (`@`, `>`, `*`, `!`)
:::

## Contenido {#contenido}

- [1. De clases UML a Java: atributos y lectura del diagrama](#uml-a-java)
- [2. Preservar la encapsulación frente a atributos mutables](#encapsulacion)
- [3. Reglas de diseño de constructores](#constructores)
- [4. Implementación de asociaciones: multiplicidad y navegabilidad](#implementacion-asociaciones)
- [5. Gestión coherente de asociaciones bidireccionales](#gestion-asociaciones)
- [6. Modelos de dominio CWS y símbolos especiales](#modelo-dominio-simbolos)
- [7. Entidades, tipos valor y agregados](#entidades-tipos-valor-agregados)
- [8. Representación de la identidad](#representacion-identidad)
- [9. Clases asociativas](#clases-asociativas)
- [10. Redefinición de `equals()`, `hashCode()` y `toString()`](#equals-hashcode-tostring)
- [Síntesis y referencias](#sintesis)

## 1. De clases UML a Java: atributos y lectura del diagrama {#uml-a-java}

Antes de escribir Java es imprescindible leer correctamente las convenciones UML del profesor (p. 3–4).

[Ver diapositivas 2–5](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=2).

![Convenciones UML de visibilidad, propiedades implícitas, estáticos y propiedades derivadas](figuras/pagina-003-clases-uml-propiedades.png)

*Figura 1. Lectura de clases UML: visibilidad, propiedades implícitas en extremos de asociación, miembros estáticos y propiedades derivadas (página real 3). [Ver figura en el PDF](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=3).*

- **Visibilidad:** `+` público, `-` privado, `~` paquete, `#` protegido.
- **Propiedad implícita:** los extremos de una asociación también son propiedades de la clase. Así, `Client` tiene sus atributos explícitos (`nif`, `fullName`, `email`, `phone`, `address`) **más** `vehicles` y `paymentMeans`.
- **Miembros estáticos:** aparecen subrayados (p. ej. `Money.of(...)`, `Money.calc(...)`).
- **Propiedad derivada:** se precede de `/` (p. ej. `+/amount : Money` en `Substitution`).

![Elementos de una asociación UML: multiplicidades, nombre, sentido de lectura, composición y navegabilidad](figuras/pagina-004-clases-asociaciones-uml.png)

*Figura 2. Elementos clave de las asociaciones UML en el modelo CWS (página real 4). [Ver figura en el PDF](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=4).*

En la página 5 se muestra la traducción básica a Java: los atributos se declaran **`private`** y se proporciona acceso de lectura/escritura mediante *getters* y *setters* **solo según sea necesario**, separando visualmente los atributos naturales (*natural attributes*) de los derivados de asociaciones (*accidental attributes*):

```java title="Traducción básica de Client de UML a Java" origen="diapositiva 5"
public class Client {

    // ---- natural attributes ----
    private Nif nif;
    private FullName fullName;
    private Email email;
    private PhoneNumber phone;
    private Address address;

    // ---- accidental attributes ----
    private Set<PaymentMean> paymentMeans = new HashSet<>();
    private Set<Vehicle> vehicles = new HashSet<>();
}
```

## 2. Preservar la encapsulación frente a atributos mutables {#encapsulacion}

Declarar los campos como `private` no basta si el *getter* devuelve directamente la referencia a un objeto **mutable** (`java.util.Date`, `Set<...>`, etc.).

[Ver diapositivas 6–8](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=6).

```java title="Getters inseguros frente a getter seguro" origen="diapositiva 6"
public class Item {
    private String name;
    ...
    private Date endDate;
    ...
    private Set<Image> images = new HashSet<Image>();

    public Date getEndDate() {        // ¡Inseguro! java.util.Date es mutable
        return endDate;
    }
    public String getName() {         // Seguro, String es inmutable
        return name;
    }
    public Set<Image> getImages() {   // ¡Inseguro! El cliente puede añadir/quitar elementos
        return images;
    }
}
```

En la página 7 se demuestra cómo el código cliente rompe el estado interno sin pasar por ningún *setter*:

```java title="Ruptura de la encapsulación desde el cliente" origen="diapositiva 7"
Item i = ...
print( i.getEndDate() ); // shows 12/12/2012

Date date = i.getEndDate();
date.setDay(25);
print( i.getEndDate() ); // shows 25/12/2012, changed!

Client c = ...
print( c.getVehicles().size() ); // shows 3

Set<Vehicles> vehicles = c.getVehicles()
vehicles.clear();

print( c.getVehicles().size() ); // shows 0, changed externally!
```

Las dos opciones que establece la diapositiva 7 para proteger la encapsulación son:

1. **Crear tipos inmutables:** sin *setters* y con todos los valores fijados en el constructor.
2. **Devolver copias** (y realizar **copias defensivas en constructores, *getters* y *setters***, p. 8):

```java title="Copias defensivas y vistas no modificables" origen="diapositivas 7–8"
// Para colecciones: copia o vista no modificable
public Set<Image> getImages() {
    return new HashSet<>( images );
}
public Set<Image> getImages() {
    return Collections.unmodifiableSet(images);
}

// Para tipos mutables como Date: copia defensiva en constructor, getter y setter
public class WorkOrder {
    private Date date;
    ...
    public WorkOrder(Vehicle v) {
        ...
        this.date = new Date();
    }
    public WorkOrder(Vehicle v, Date date) {
        this( v );
        this.date = new Date( date.getTime() ); // defensive copy
    }
    public Date getFecha() {
        return new Date( this.date.getTime() ); // defensive copy
    }
}
```

::: aviso Erratas detectadas en las diapositivas 7–8
- En la página 7 aparecen `Set<Vehicles> vehicles = c.getVehicles()` (plural `Vehicles` y sin punto y coma `;`) y `return new Date( this.fecha.getTime() );` dentro de `getEndDate()` (mezcla `fecha` con el atributo `endDate` de p. 6).
- En la página 8 el método se llama `getFecha()` sobre el campo `private Date date;`. En los bloques anteriores se han mantenido fieles al PDF.
:::

## 3. Reglas de diseño de constructores {#constructores}

Las páginas 9–11 fijan tres reglas estrictas al implementar constructores:

[Ver diapositivas 9–11](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=9).

### 3.1 Inicializar en la declaración cuando sea posible (p. 9)

Los atributos cuyo valor inicial **no depende de los parámetros del constructor** (estados iniciales, colecciones vacías) deben inicializarse en la propia declaración, no repetidos dentro del constructor.

```java title="Declaración + inicialización directa en Invoice" origen="diapositiva 9"
public class Invoice {
    private Long number;
    private LocalDate date;
    private double amount;
    private double vat;

    private InvoiceState state = InvoiceState.NOT_YET_PAID;
    private Set<WorkOrder> workOrders = new HashSet<>();
    private Set<Charge> charges = new HashSet<>();

    public Invoice(Long number) {
        // NO repetir aquí:
        // this.state = InvoiceState.NOT_YET_PAID;
        // this.workOrders = new HashSet<>();
        // this.charges = new HashSet<>();
        ...
    }
}
```

### 3.2 Validar siempre los parámetros (p. 10)

```java title="Validación de parámetros con ArgumentChecks" origen="diapositiva 10"
public Invoice(Long number, LocalDate date, List<WorkOrder> workOrders) {
    ArgumentChecks.isNotNull( number );
    ArgumentChecks.isNotNull( workOrders );
    ArgumentChecks.isNotNull( date );
    ArgumentChecks.isTrue( number >= 0 );

    this.number = number;
    this.date = date;
    for (WorkOrder a : workOrders) {
        addWorkOrder(a);
    }
}
```

### 3.3 Reutilizar el constructor completo desde los parciales (p. 11)

Con varios constructores, **no se debe repetir código**. Los constructores parciales delegan mediante `this(...)` en el **constructor completo**, pasando valores por defecto para los parámetros omitidos:

```java title="Delegación al constructor completo en Invoice" origen="diapositiva 11"
public Invoice(Long number) {
    this(number, LocalDate.now(), List.of());
}

public Invoice(Long number, LocalDate date) {
    this(number, date, List.of());
}

public Invoice(Long number, List<WorkOrder> workOrders) {
    this(number, LocalDate.now(), workOrders);
}

public Invoice(Long number, LocalDate date, List<WorkOrder> workOrders) {
    ArgumentChecks.isNotNull( number );
    ArgumentChecks.isNotNull( workOrders );
    ArgumentChecks.isNotNull( date );
    ArgumentChecks.isTrue( number >= 0 );

    this.number = number;
    this.date = date;
    for (WorkOrder a : workOrders) {
        addWorkOrder(a);
    }
}
```

## 4. Implementación de asociaciones: multiplicidad y navegabilidad {#implementacion-asociaciones}

Las páginas 12–16 muestran cómo traducir multiplicidades y navegabilidad a atributos y accesores Java.

[Ver diapositivas 12–16](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=12).

![Correspondencia UML a Java de la asociación Client-Vehicle](figuras/pagina-012-asociacion-uml-a-java.png)

*Figura 3. Traducción de los extremos de multiplicidad `1` y `0..*` entre `Client` y `Vehicle` a referencia simple y `Set` (página real 12). [Ver figura en el PDF](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=12).*

### Multiplicidad (p. 13)

| Multiplicidad UML | Implementación en Java | Notas del PDF |
| --- | --- | --- |
| **UNO** (`1`, `0..1`, o sin indicar) | Referencia simple (`private Factura factura;`) | Si no se indica multiplicidad en el diagrama, suele interpretarse como **UNO** |
| **MUCHOS** (`0..*`, `1..*`) | Colección inicializada (`private Set<WorkOrder> workOrders = new HashSet<>();`) | **`Set` → el 99 % de las veces**; también `List` o `Collection` según el caso |

### Navegabilidad (p. 14–15)

- **Bidireccional** (sin flecha restringiendo un extremo, p. 14): **referencias cruzadas** en ambas clases (`Client` tiene `Set<PaymentMean> paymentMeans` y `PaymentMean` tiene `Client client`).
- **Unidireccional** (con flecha hacia el destino, p. 15): solo existe referencia en el origen (`Client` tiene `Set<PaymentMean> paymentMeans`; `PaymentMean` **no** tiene referencia a `Client`). *(Nota: en el pie de la diapositiva 15 aparece un pequeño error de animación/maquetación con los textos «Unidireccional» y «Bidireccional» superpuestos.)*

### Getters y setters iniciales por extremo (p. 16)

```java title="Extremos de multiplicidad UNO y MUCHOS en asociación bidireccional" origen="diapositiva 16"
// Extremo de multiplicidad UNO
public abstract class PaymentMean {
    ...
    private Client client;
    ...
    public void setClient(Client c) {
        this.client = c;
    }
    public Client getClient() {
        return client;
    }
    ...
}

// Extremo de multiplicidad MUCHOS
public class Client {
    ...
    private Set<PaymentMean> paymentMeans = new HashSet<>();
    ...
    public Set<PaymentMean> getPaymentMeans() {
        // a copy of the collection
        return new HashSet<>( paymentMeans );
    }

    // no setter for paymentMeans
}
```

## 5. Gestión coherente de asociaciones bidireccionales {#gestion-asociaciones}

En asociaciones **unidireccionales** la gestión es sencilla. En asociaciones **bidireccionales** es **esencial mantener las referencias cruzadas coherentes** (p. 17). El PDF evalúa **tres alternativas** (p. 17–25):

[Ver diapositivas 17–25](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=17).

| Alternativa | Páginas | Valoración del PDF | Cuándo usarla |
| --- | --- | --- | --- |
| **1. Desde el código cliente** (`c.getPaymentMeans().add(pm); pm.setClient(c);`) | p. 17–18 | **Desaconsejada** | Nunca: código repetitivo, propenso a errores y **rompe la encapsulación** (obliga a devolver la colección real) |
| **2. Métodos de mantenimiento en un extremo** (`c.addPaymentMean(pm)` / `c.removePaymentMean(pm)`) | p. 19–20 | **Algo mejor** | **Adecuada para agregados** |
| **3. Clase específica con métodos estáticos** (`Associations.Pay.link(c, pm)` / `unlink(c, pm)`) | p. 21–25 | **Recomendada** | Solución general para mantener referencias cruzadas encapsuladas y coherentes |

### Alternativa 2 — Métodos en un extremo (p. 20)

```java title="Mantenimiento desde el extremo Client" origen="diapositiva 20"
public class Client {
    ...
    private Set<PaymentMean> paymentMeans = new HashSet<>();
    ...
    public void addPaymentMean(PaymentMean pm) {
        pm.setClient( this );       // ¡El orden importa! (1.º set)
        paymentMeans.add( pm );     // (2.º add)
    }

    public void removePaymentMean(PaymentMean pm) {
        paymentMeans.remove( pm );  // ¡El orden importa! (1.º remove)
        pm.setClient( null );       // (2.º set a null)
    }

    public Set<PaymentMean> getPaymentMeans() {
        // a copy of the collection
        return new HashSet<>( paymentMeans );
    }
    ...
}
```

### Alternativa 3 (recomendada) — Clase `Associations` (p. 21–25)

```java title="Clase específica Associations con métodos estáticos link/unlink" origen="diapositivas 22–23"
public class Associations {
    ...
    public static class Pay {
        public static void link(Client c, PaymentMean pm) {
            pm._setClient(c);                 // ¡El orden importa!
            c._getPaymentMeans().add( pm );
        }

        public static void unlink(Client c, PaymentMean pm) {
            c._getPaymentMeans().remove( pm ); // ¡El orden importa!
            pm._setClient(null);
        }
    }
    ...
}
```

Uso desde el cliente (p. 21):

```java title="Enlace y desenlace desde el código cliente" origen="diapositiva 21"
Client c = ...
PaymentMean pm = ...

// link
Associations.Pay.link( c, pm );

// unlink
Associations.Pay.unlink( c, pm );
```

Para no romper la encapsulación, los métodos internos tienen **visibilidad de paquete** y prefijo `_` (p. 24–25):

```java title="Doble getter en Client y setter de paquete en PaymentMean" origen="diapositivas 24–25"
public class Client {
    ...
    private Set<PaymentMean> paymentMeans = new HashSet<>();
    ...
    /*package*/ Set<PaymentMean> _getPaymentMeans() {
        return paymentMeans;                 // acceso de paquete: colección real
    }
    public Set<PaymentMean> getPaymentMeans() {
        // a copy of the collection
        return new HashSet<>( paymentMeans ); // acceso público: copia defensiva
    }
    ...
}

public abstract class PaymentMean {
    ...
    private Client client;
    ...
    /*package*/ void _setClient(Client c) {
        this.client = c;                     // setter de paquete
    }
    public Client getClient() {
        return client;
    }
    ...
}
```

::: aviso ¿Por qué importa el orden en `link` y `unlink`? (Explicación didáctica)
Si `equals()` y `hashCode()` de la entidad dependen de una referencia asociada (por ejemplo, en `Cash`, cuya identidad es `client`, o en `Charge`, cuya identidad es `(invoice, paymentMean)`), cambiar esa referencia **después** de insertar el objeto en un `HashSet` o **antes** de borrarlo altera su `hashCode()` y rompe la búsqueda/eliminación en el `Set`. Por eso siempre se enlaza primero la referencia (`_setClient(c)` → `add(pm)`) y se desenlaza en orden inverso (`remove(pm)` → `_setClient(null)`).
:::

## 6. Modelos de dominio CWS y símbolos especiales {#modelo-dominio-simbolos}

La segunda parte del tema (p. 26–48) pasa de las clases UML generales al **modelo de dominio** (mapa conceptual con entidades, tipos valor y agregados).

[Ver diapositivas 26–30](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=26).

![Modelo de dominio preliminar de CWS con entidades y agregados](figuras/pagina-028-modelo-dominio-cws-entidades.png)

*Figura 4. Diseño preliminar del modelo de dominio de CWS (`V 2026.09`): entidades, herencias y agregados `Invoice` y `WorkOrder` (página real 28). [Ver figura en el PDF](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=28).*

![Tipos valor del modelo de dominio de CWS](figuras/pagina-029-modelo-dominio-cws-tipos-valor.png)

*Figura 5. Tipos valor (`«value type»`) del modelo de dominio de CWS (`V 2026.09`) (página real 29). [Ver figura en el PDF](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=29).*

Los diagramas de la asignatura utilizan cuatro símbolos propios (**no forman parte del estándar UML**, p. 30):

![Símbolos especiales de los diagramas de dominio de la asignatura](figuras/pagina-030-simbolos-especiales-uml.png)

*Figura 6. Significado de `@`, `>`, `*` y `!` en los diagramas de dominio de la asignatura (página real 30). [Ver figura en el PDF](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=30).*

| Símbolo | Significado (p. 30) | Implicación en Java |
| --- | --- | --- |
| **`@`** | **Identidad** | Participa en la identidad de la entidad (y en `equals`/`hashCode` si es natural) |
| **`>`** | **Extremo de asociación reificado** | El atributo representa un extremo de asociación (aparece como referencia al otro extremo) |
| **`*`** | **Solo lectura** | Sin *setter* público |
| **`!`** | **Fijado en el constructor** | Se recibe/establece al construir el objeto |

## 7. Entidades, tipos valor y agregados {#entidades-tipos-valor-agregados}

Las páginas 31–35 definen los tres bloques fundamentales del modelo de dominio.

[Ver diapositivas 31–35](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=31).

| Concepto | Definición y reglas clave | Ejemplos en el PDF |
| --- | --- | --- |
| **Entidad** (p. 31) | Representa algo de interés en el dominio y **tiene identidad**. Sus propiedades pueden cambiar durante su vida, pero **su identidad nunca cambia**. Puede asociarse con otras entidades. | `WorkOrder`, `Invoice`, `Vehicle`, `Client` |
| **Tipo valor** (p. 32) | Concepto del dominio que **representa un valor y no tiene identidad** (como una moneda de 2 €: solo importa su valor). Actúa como atributo de una entidad o colección; su ciclo de vida depende del propietario. Es **inmutable**: no permite modificaciones ni expone estado interno mutable. | `Address`, `FullName`, `Email`, `PhoneNumber`, `Nif`, `LicensePlate`, `CreditCardNumber`, `VoucherCode`, `Percentage`, `Money`, `Integer`, `Double`, `String` (*pero `Date` no :( *) |
| **Agregado** (p. 33–34) | Grupo de entidades y tipos valor relacionados que forma un **único límite de consistencia**. Una entidad actúa como **raíz del agregado**. Todos los cambios y la creación/eliminación de miembros internos se realizan **a través de la raíz**, que garantiza reglas de negocio e invariantes. El ciclo de vida de los miembros internos depende de la raíz (composición). El agregado **se persiste y elimina como una unidad**. | `WorkOrder` (raíz) con `Intervention` y `Substitution`; `Invoice` (raíz) con `Charge` |

![Límite del agregado WorkOrder, raíz, composición y métodos de gestión interna](figuras/pagina-034-agregado-workorder.png)

*Figura 7. Agregado `WorkOrder`: límite de consistencia, composición con `Intervention` y `Substitution` y métodos en la raíz (página real 34). [Ver figura en el PDF](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=34).*

**Ejemplo didáctico:** un tipo valor inmutable sin *setters*, con validación en el constructor y `equals`/`hashCode` sobre todos sus atributos (adelantando la regla de la sección 10):

```java title="Tipo valor inmutable FullName" origen="ejemplo didáctico"
public class FullName {
    private String name;
    private String surname;

    public FullName(String name, String surname) {
        ArgumentChecks.isNotNull(name);
        ArgumentChecks.isNotNull(surname);
        this.name = name;
        this.surname = surname;
    }

    public String getName() { return name; }
    public String getSurname() { return surname; }
    // Sin setters: tipo valor inmutable (p. 32)
}
```

## 8. Representación de la identidad {#representacion-identidad}

La identidad permite distinguir una instancia de otra mediante uno o varios atributos que, en principio, son **inmutables** (p. 36). Existen dos formas de representarla (p. 37):

[Ver diapositivas 36–39](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=36).

- **Identidad natural:** basada en atributos naturales del dominio (uno o una combinación). **Las entidades siempre tienen identidad natural.**
- **Identidad artificial:** basada en un atributo adicional (ajeno al dominio) con un valor único generado:

```java title="Ejemplo de identidad artificial con UUID" origen="diapositiva 37"
public class Client {
    private String id = UUID.randomUUID().toString();
    private String dni;
    ...
}
```

![Variantes de identidad natural: simple, compuesta, en clases derivadas e implícita](figuras/pagina-038-identidad-natural-variantes.png)

*Figura 8. Identidad natural simple (`Client`, `Vehicle`), compuesta (`WorkOrder`), definida en clases derivadas (`PaymentMean` → `CreditCard`/`Cash`) e implícita (`Charge`) (página real 38). [Ver figura en el PDF](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=38).*

::: examen Regla de oro sobre constructores e identidad natural (p. 39)
**La identidad natural siempre se fija en el constructor, aunque se use identidad artificial.** Todo constructor debe recibir, al menos, los atributos que definen la identidad natural y reutilizar el constructor completo.
:::

```java title="Constructores de Client recibiendo siempre la identidad natural nif" origen="diapositiva 39"
public Client(Nif nif) {
    this(nif,
            new FullName("No name", "No surname"),
            new Email("default@example.com"),
            new PhoneNumber("+34600000000"),
            null
        );
}

public Client(Nif nif, FullName fullName) {
    this(
            nif,
            fullName,
            new Email("default@example.com"),
            new PhoneNumber("+34600000000"),
            null
        );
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

## 9. Clases asociativas {#clases-asociativas}

Una **clase asociativa** (p. 40) representa a la vez una clase y una asociación, permitiendo añadir atributos y funcionalidad al vínculo. En Java se implementa como una **clase** donde cada instancia representa un enlace entre dos objetos y su **identidad está compuesta por los extremos** (→ un solo enlace por par de objetos).

[Ver diapositivas 40–45](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=40).

Antes de programar, el diagrama se **transforma** sustituyendo la clase asociativa por dos asociaciones `1`–`0..*` (invirtiendo los extremos originales):

![Transformación previa de la clase asociativa Charge a dos asociaciones 1 a 0..*](figuras/pagina-041-transformacion-clase-asociativa.png)

*Figura 9. Transformación de la clase asociativa `Charge` entre `PaymentMean` e `Invoice` previa a su implementación Java (página real 41). [Ver figura en el PDF](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=41).*

### Implementación Java completa (p. 42–45)

1. **Clase asociativa `Charge` (p. 42–43):**
   - Los atributos `invoice` y `paymentMean` forman su **identidad** y son los **parámetros mínimos del constructor**.
   - La llamada a `Associations.Charges.link(i, this, pm);` va como **última línea del constructor**.
   - Los *setters* `_setInvoice` y `_setPaymentMean` tienen **acceso de paquete restringido**.

```java title="Clase Charge" origen="diapositivas 42–43"
public class Charge {
    private Invoice invoice;
    private PaymentMean paymentMean;
    ...

    public Charge(Invoice i, PaymentMean pm, ...) {
        ...
        Associations.Charges.link(i, this, pm); // última línea del constructor
    }

    /*package*/ void _setInvoice(Invoice i {
        this.invoice = i;
    }

    /*package*/ void _setPaymentMean(PaymentMean pm) {
        this.paymentMean = pm;
    }
}
```

2. **Clase `Associations.Charges` (p. 44):** sincroniza ambas ramas manteniendo el orden obligatorio:

```java title="Sincronización de ambas ramas en Associations.Charges" origen="diapositiva 44"
public class Associations {
    ...
    public static class Charges {
        public static void link(Invoice i, Charge c, PaymentMean pm) {
            c._setInvoice(i);
            c._setPaymentMean(pm);

            i._getCharges().add( c );
            pm._getCharges().add( c );
        }

        public static void unlink(Charge c) {
            i._getCharges().remove( c );
            pm._getCharges().remove( c );

            c._setInvoice(null);
            c._setPaymentMean(null);
        }
    }
    ...
}
```

3. **Doble getter en `Invoice` y `PaymentMean` (p. 45):**

```java title="Doble getter en Invoice y PaymentMean" origen="diapositiva 45"
public class Invoice {
    ...
    private Set<Charge> charges = new HashSet<>();
    /*package*/ Set<Charge> _getCharges() {
        return charges;
    }
    public Set<Charge> getCharges() {
        return new HashSet<>( charges );
    }
    ...
}

public abstract class PaymentMean {
    ...
    private Set<Charge> charges = new HashSet<>();
    /*package*/ Set<Charge> _getCharges() {
        return charges;
    }
    public Set<Charge> getCharges() {
        return new HashSet<>( charges );
    }
    ...
}
```

::: aviso Erratas en el código de las diapositivas 42–44
1. En las páginas 42 y 43 falta el paréntesis de cierre en `/*package*/ void _setInvoice(Invoice i {` (debe ser `(Invoice i)`).
2. En `unlink(Charge c)` de la página 44 se utilizan `i` y `pm` sin haberlos declarado ni obtenido de `c`. **Explicación didáctica:** en código compilable habría que recuperar ambos extremos antes de eliminar `c` de sus colecciones (`Invoice i = c.getInvoice(); PaymentMean pm = c.getPaymentMean();` o equivalente `c._getInvoice()`/`c._getPaymentMean()`).
:::

## 10. Redefinición de `equals()`, `hashCode()` y `toString()` {#equals-hashcode-tostring}

Las tres últimas diapositivas (p. 46–48) fijan el contrato exacto de los métodos heredados de `Object`:

[Ver diapositivas 46–48](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=46).

| Método | Entidades | Tipos valor |
| --- | --- | --- |
| **`equals()` y `hashCode()`** | **Solo los atributos de identidad** (p. 46: p. ej. solo `dni` en `Client`). **Si se usa identidad artificial, se usa ese atributo.** | **Todos los atributos** (p. 47: p. ej. `city`, `street` y `zipcode` en `Address`). |
| **`toString()`** | Útil para depurar; generarlo con el IDE. **No incluir referencias ni colecciones de otras entidades** (p. 48: en `Averia` se excluyen `factura`, `mecanico`, `vehiculo` e `intervenciones`). | Útil para depurar; generarlo con el IDE. |

*(Detalle observado en la captura de la página 47: `Address` aparece declarada como `public class Address implements Serializable` y con un constructor sin argumentos `public Address() {}` comentado como «No-arg constructor for ...» — se verá al introducir los requisitos de JPA.)*

## Síntesis y referencias {#sintesis}

- **Encapsulación real:** atributos `private`, tipos valor inmutables y copias defensivas en constructores, *getters* y *setters* para objetos mutables (`Date`) y colecciones (`new HashSet<>(...)` o `Collections.unmodifiableSet(...)`).
- **Constructores limpios:** inicializar en declaración lo que no depende de parámetros, validar siempre con `ArgumentChecks`, recibir siempre la **identidad natural** y delegar constructores parciales en el constructor completo con `this(...)`.
- **Asociaciones bidireccionales:** usar **`Associations.<Nombre>.link/unlink`** (recomendada) o métodos en la raíz (adecuada para agregados), con visibilidad de paquete `_setX()` / `_getX()` y **orden obligatorio** (`set → add` en `link`; `remove → set(null)` en `unlink`).
- **Modelo de dominio:** distinguir **entidades** (con identidad), **tipos valor** (inmutables, sin identidad) y **agregados** (límite de consistencia gestionado desde su raíz).
- **Clases asociativas:** transformar a dos `1`–`0..*`, identidad compuesta por los extremos, `link(...)` como **última línea del constructor** y sincronización de ambas ramas.
- **`Object`:** en entidades `equals`/`hashCode` solo con identidad (o artificial); en tipos valor con **todos** los atributos; `toString()` sin referencias a otras entidades.

::: pregunta ¿Qué diferencia hay entre `_getPaymentMeans()` y `getPaymentMeans()` en `Client`?
`_getPaymentMeans()` tiene visibilidad de paquete y devuelve la colección real interna para que `Associations.Pay.link/unlink` (dentro del mismo paquete) pueda modificarla. `getPaymentMeans()` es `public` y devuelve una **copia** (`new HashSet<>(paymentMeans)`) para preservar la encapsulación frente a clientes externos.
:::

::: pregunta ¿Por qué en `Charge` la llamada a `Associations.Charges.link(i, this, pm)` debe ser la última línea del constructor?
Porque así el objeto `Charge` ya tiene todos sus atributos validados e inicializados antes de hacerse visible en las colecciones de `Invoice` y `PaymentMean` (y antes de que se calcule su `hashCode()`/`equals()` al insertarlo en los `HashSet`).
:::

::: examen Claves rápidas de esta unidad
1. Las dos formas de evitar romper la encapsulación con atributos mutables: tipos inmutables o copias defensivas (p. 7–8).
2. El orden exacto de `link` (`set` antes de `add`) y `unlink` (`remove` antes de `set(null)`) (p. 20, 22–23, 44).
3. El significado de los cuatro símbolos no estándar `@`, `>`, `*` y `!` (p. 30).
4. La regla obligatoria: todo constructor recibe y fija la **identidad natural**, aunque se use identidad artificial (p. 39).
5. Reglas de `equals()`, `hashCode()` y `toString()` para entidades frente a tipos valor (p. 46–48).
:::

**Enlaces al PDF original:**

- [UML a Java](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=3) · [Encapsulación](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=6) · [Constructores](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=9) · [Asociaciones y `Associations`](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=17) · [Modelo CWS y tipos valor](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=28) · [Símbolos `@ > * !`](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=30) · [Agregados](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=33) · [Identidad](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=36) · [Clases asociativas](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=40) · [`equals`/`hashCode`/`toString`](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=46).

### Cobertura y notas de revisión

- **Páginas analizadas:** 1–48 (100 % del PDF `ES. Implementar modelos de dominio en Java.pdf`).
- **Figuras extraídas en `figuras/`:** 9 (`pagina-003-clases-uml-propiedades.png`, `pagina-004-clases-asociaciones-uml.png`, `pagina-012-asociacion-uml-a-java.png`, `pagina-028-modelo-dominio-cws-entidades.png`, `pagina-029-modelo-dominio-cws-tipos-valor.png`, `pagina-030-simbolos-especiales-uml.png`, `pagina-034-agregado-workorder.png`, `pagina-038-identidad-natural-variantes.png`, `pagina-041-transformacion-clase-asociativa.png`).
- **Ejemplos originales conservados:** `Client`, `Item`, `WorkOrder`, `Invoice`, `PaymentMean`, `Associations.Pay`, `Charge`, `Associations.Charges`, `Address` y `Averia`.
- **Ejemplos didácticos añadidos:** 1 ejemplo de tipo valor inmutable (`FullName`) en la sección 7, y 2 explicaciones didácticas (orden en `HashSet` en sección 5 y corrección de `unlink(Charge c)` en sección 9).
- **Erratas y límites detectados:** `Set<Vehicles>` sin `;` y `this.fecha` en `getEndDate()` (p. 7), `getFecha()` sobre `date` (p. 8), textos superpuestos en p. 15, falta `)` en `_setInvoice(Invoice i {` (p. 42–43) y variables `i`/`pm` no declaradas en `unlink(Charge c)` (p. 44).
