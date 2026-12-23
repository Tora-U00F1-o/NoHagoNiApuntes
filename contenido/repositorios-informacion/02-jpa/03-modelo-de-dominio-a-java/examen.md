---
asignatura: Repositorios de Información
titulo: Modelo de dominio a Java — claves de examen
resumen: Qué dominar, distinguir, aplicar y evitar en Modelo de dominio a Java, con reglas clave, errores frecuentes y enlaces a los apuntes y test.
fuente: ES. Implementar modelos de dominio en Java.pdf
---

# Modelo de dominio a Java — claves de examen

Esta guía complementa al [resumen](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java&vista=resumen) centrándose en **qué debes saber, qué distinguir, qué regla aplicar y cómo detectar fallos** en código Java y diagramas UML del modelo de dominio CWS. No sustituye el estudio de los [apuntes completos](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java) ni afirma qué preguntas concretas aparecerán en un examen.

## 1. Lectura de UML y traducción de atributos

Referencia: [1. De clases UML a Java](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#uml-a-java).

- **Qué saber:** las cuatro visibilidades UML (`+` público, `-` privado, `~` paquete, `#` protegido), que los **miembros estáticos** van subrayados (`Money.of(...)`, `Money.calc(...)`), que las **propiedades derivadas** llevan `/` delante (`+/amount : Money` en `Substitution`) y que los extremos de una asociación son **propiedades implícitas** de la clase.
- **Qué distinguir:** en Java, **todos** los atributos se declaran `private` aunque en el diagrama UML figuren con `+`, y conviene separarlos en **atributos naturales** (*natural attributes*, propios de la clase como `nif`, `fullName`, `email`, `phone`, `address`) y **atributos accidentales** (*accidental attributes*, procedentes de extremos de asociación como `paymentMeans` y `vehicles`).
- **Qué regla aplicar:** no generes *getters* y *setters* por inercia para cada campo; proporciona acceso de lectura o escritura **solo según sea necesario**. Si te piden enumerar las propiedades de `Client`, incluye tanto sus cinco atributos explícitos como `vehicles` y `paymentMeans`.
- **Error frecuente y motivo:** olvidar los extremos de asociación al contar propiedades o declarar campos `public` copiando el `+` del diagrama. El `+` indica propiedad observable/conceptual, no exposición directa del campo en Java.

## 2. Encapsulación real frente a atributos mutables

Referencia: [2. Preservar la encapsulación](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#encapsulacion).

- **Qué saber:** hacer un atributo `private` **no garantiza encapsulación** si el *getter* devuelve la referencia directa a un objeto mutable (`java.util.Date`, `Set<...>`). Un cliente puede hacer `date.setDay(25)` o `c.getVehicles().clear()` y alterar el estado interno sin invocar ningún *setter*.
- **Qué distinguir:**
  - `String` (y los tipos valor inmutables bien diseñados): devolver la referencia es seguro porque no pueden mutarse.
  - `java.util.Date` y colecciones (`Set`): devolver la referencia directa rompe la encapsulación.
  - **Dos salidas válidas (p. 7–8):** crear **tipos inmutables** (sin *setters*, valores fijados en constructor) o usar **copias defensivas** en **constructores, *getters* y *setters*** (`new Date(date.getTime())`, `new HashSet<>(images)` o `Collections.unmodifiableSet(images)`).
- **Cómo interpretar el código:** en `WorkOrder(Vehicle v, Date date)` de la p. 8, copiar `new Date(date.getTime())` evita que el llamante modifique la fecha después de construir la orden; repetir la copia en el *getter* evita que la modifique al leerla. Si solo haces la copia en el *getter* pero no en el constructor (o en el *setter*), la referencia externa original aún puede corromper la entidad.
- **Diferencia práctica:** `new HashSet<>(images)` devuelve una copia independiente (el cliente puede modificar su copia sin afectar al objeto interno); `Collections.unmodifiableSet(images)` devuelve una vista de solo lectura (impide modificar a través de ella).

::: examen Regla de comprobación rápida en getters
Ante cualquier fragmento de *getter* o constructor, pregunta dos cosas: (1) ¿el tipo devuelto o recibido es mutable (`Date`, `Set`, `List`)? y (2) ¿se protege tanto la **entrada** (constructor/*setter*) como la **salida** (*getter*)? Si falta una de las dos y el tipo es mutable, la encapsulación queda abierta.
:::

## 3. Diseño de constructores y validación

Referencia: [3. Reglas de diseño de constructores](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#constructores) ([3.1](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#3-1-inicializar-en-la-declaracion-cuando-sea-posible-p-9) · [3.2](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#3-2-validar-siempre-los-parametros-p-10) · [3.3](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#3-3-reutilizar-el-constructor-completo-desde-los-parciales-p-11)).

- **Qué saber y qué regla aplicar:**
  1. **Inicializar en la declaración** lo que no depende de parámetros del constructor (por ejemplo `state = InvoiceState.NOT_YET_PAID`, `workOrders = new HashSet<>()`, `charges = new HashSet<>()`). No repitas esas asignaciones dentro del constructor.
  2. **Validar siempre los parámetros** con `ArgumentChecks` (`isNotNull(...)` para referencias obligatorias, `isTrue(number >= 0)` para restricciones de dominio) antes de asignarlos.
  3. **Reutilizar el constructor completo** desde todos los constructores parciales usando `this(...)` y pasando valores por defecto (`LocalDate.now()`, `List.of()`) para los parámetros omitidos.
- **Cómo interpretar el ejemplo de `Invoice` (p. 10–11):** el constructor completo recibe `(Long number, LocalDate date, List<WorkOrder> workOrders)`, valida los cuatro requisitos y recorre `workOrders` llamando a `addWorkOrder(a)` en lugar de volcar la lista directamente al `Set` sin mantener la asociación.
- **Error frecuente y motivo:** validar solo en un constructor parcial o copiar el bloque de validaciones en cada sobrecarga. Al delegar con `this(...)`, toda comprobación vive en un único punto (el constructor completo) y no se duplica lógica ni se saltan invariantes.

## 4. Asociaciones: multiplicidad, navegabilidad y sincronización

Referencias: [4. Implementación de asociaciones](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#implementacion-asociaciones) ([multiplicidad](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#multiplicidad-p-13) · [navegabilidad](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#navegabilidad-p-14-15) · [getters/setters](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#getters-y-setters-iniciales-por-extremo-p-16)) y [5. Gestión coherente](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#gestion-asociaciones) ([alternativa 2](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#alternativa-2-metodos-en-un-extremo-p-20) · [alternativa 3](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#alternativa-3-recomendada-clase-associations-p-21-25)).

- **Qué distinguir en multiplicidad:**
  - **UNO** (`1`, `0..1`, o **sin indicar** en el diagrama): referencia simple (`private Client client;`).
  - **MUCHOS** (`0..*`, `1..*`): colección inicializada (`private Set<WorkOrder> workOrders = new HashSet<>();`). El PDF subraya usar **`Set` el 99 % de las veces** (también `List` o `Collection` según el caso) y **no** ofrecer *setter* público para la colección.
- **Qué distinguir en navegabilidad:**
  - **Bidireccional** (sin flecha que restrinja un sentido): referencias cruzadas en ambas clases.
  - **Unidireccional** (con flecha hacia el destino): referencia **solo** en la clase origen; la clase destino no conoce al origen (ejemplo de la p. 15: `Client` tiene `paymentMeans`, `PaymentMean` no tiene `client`).
- **Comparación de las tres alternativas para bidireccionales:**

| Alternativa | Valoración | Por qué elegirla o descartarla |
| --- | --- | --- |
| 1. En el código cliente (`c.getPaymentMeans().add(pm); pm.setClient(c);`) | **Desaconsejada** | Repetitiva, propensa a incoherencias y obliga a devolver la colección real, rompiendo la encapsulación. |
| 2. Métodos en un extremo (`addPaymentMean`/`removePaymentMean`) | **Algo mejor** | Adecuada para **agregados** (la raíz controla sus miembros internos). |
| 3. Clase estática `Associations.<Rol>.link/unlink` | **Recomendada** | Solución general: centraliza la sincronización y preserva la encapsulación mediante visibilidad de paquete (`_getX()` / `_setX()`). |

- **Regla del doble *getter* y visibilidad de paquete:**
  - `/*package*/ Set<PaymentMean> _getPaymentMeans()` devuelve la colección **real** interna para `Associations`.
  - `public Set<PaymentMean> getPaymentMeans()` devuelve una **copia** (`new HashSet<>(paymentMeans)`) para el código externo.
  - `/*package*/ void _setClient(Client c)` restringe la modificación directa al mismo paquete.

::: examen Orden obligatorio en `link` y `unlink`
- Al **enlazar** (`link` / `addX`): **1.º** fijar la referencia (`_setClient(c)` o `setClient(this)`) → **2.º** añadir al `Set` (`add(pm)`).
- Al **desenlazar** (`unlink` / `removeX`): **1.º** quitar del `Set` (`remove(pm)`) → **2.º** poner la referencia a `null` (`_setClient(null)` o `setClient(null)`).
- **Por qué (explicación didáctica):** si `equals()`/`hashCode()` dependen de una referencia asociada (como `client` en `Cash` o `(invoice, paymentMean)` en `Charge`), modificarla **después** de `add` o **antes** de `remove` cambia el `hashCode()` mientras el objeto está en el `HashSet` y rompe la búsqueda o el borrado.
:::

## 5. Modelo de dominio: símbolos propios, entidades, tipos valor y agregados

Referencias: [6. Símbolos especiales](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#modelo-dominio-simbolos) y [7. Entidades, tipos valor y agregados](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#entidades-tipos-valor-agregados).

- **Qué saber (cuatro símbolos no estándar UML de la asignatura, p. 30):**
  - `@` = **identidad** (participa en la identidad de la entidad).
  - `>` = **extremo de asociación reificado** (el atributo representa un extremo hacia otra clase).
  - `*` = **solo lectura** (sin *setter* público).
  - `!` = **fijado en el constructor** (se recibe/establece al construir el objeto).
  - *No confundir con los estándar UML:* `+`, `-`, `~`, `#` (visibilidad), `/` (propiedad derivada) y subrayado (estático).
- **Qué distinguir entre los tres bloques tácticos:**
  - **Entidad:** tiene **identidad** propia e inmutable; aunque cambien otros atributos sigue siendo la misma entidad (`WorkOrder`, `Invoice`, `Vehicle`, `Client`).
  - **Tipo valor:** **sin identidad**, **inmutable**, su ciclo de vida depende del propietario (`Address`, `FullName`, `Email`, `PhoneNumber`, `Nif`, `LicensePlate`, `CreditCardNumber`, `VoucherCode`, `Percentage`, `Money`, `Integer`, `Double`, `String`). **`java.util.Date` NO es un tipo valor inmutable.**
  - **Agregado:** límite de consistencia con una **raíz** (`WorkOrder` con `Intervention` y `Substitution`; `Invoice` con `Charge`). Todos los cambios y altas/bajas internas se realizan **a través de la raíz** para garantizar invariantes; existe dependencia de ciclo de vida (**composición**) y el agregado se persiste y elimina **como una unidad**.
- **Error frecuente y motivo:** exponer métodos públicos en un miembro interno (como `Intervention` o `Substitution`) para saltarse la raíz (`WorkOrder`) o añadir *setters* a un tipo valor (`FullName`, `Address`). Ambas prácticas rompen la invariante de consistencia o la inmutabilidad.

## 6. Identidad natural/artificial y clases asociativas

Referencias: [8. Representación de la identidad](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#representacion-identidad) y [9. Clases asociativas](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#clases-asociativas) ([implementación completa](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#implementacion-java-completa-p-42-45)).

- **Qué saber sobre identidad:**
  - **Toda entidad tiene identidad natural**, que puede ser **simple** (`Client` → `nif`, `Vehicle` → `licensePlate`), **compuesta** (`WorkOrder` → `vehicle` + `date`), **definida en clases derivadas** (`PaymentMean` abstracta → `CreditCard` usa `number`, `Cash` usa `client` con `{Just one per client}`) o **implícita** (`Charge` → par de extremos).
  - La **identidad artificial** añade un atributo ajeno al dominio con valor único generado (por ejemplo `private String id = UUID.randomUUID().toString();`).
- **Regla de oro de constructores (p. 39):** **la identidad natural siempre se fija en el constructor, aunque se utilice identidad artificial**. Todo constructor debe recibir al menos los atributos de identidad natural y delegar en el constructor completo.
- **Cómo transformar una clase asociativa antes de programar (p. 40–41):**
  - Sustituir la clase asociativa (ej. `Charge` entre `PaymentMean` `0..*` e `Invoice` `0..*`) por **dos asociaciones `1`–`0..*`**, **invirtiendo los extremos originales**: el `0..*` junto a `PaymentMean` pasa al extremo de `Charge` frente a `Invoice`, y el `0..*` junto a `Invoice` pasa al extremo de `Charge` frente a `PaymentMean`; en `PaymentMean` y en `Invoice` la multiplicidad pasa a `1`.
  - La identidad de `Charge` es **compuesta por los dos extremos** (`invoice`, `paymentMean`), lo que implica un único enlace por par de objetos según la definición conceptual de la p. 40.
- **Qué regla aplicar al implementar `Charge` (p. 42–45):**
  1. `invoice` y `paymentMean` son los **parámetros mínimos** de su constructor.
  2. `Associations.Charges.link(i, this, pm);` debe ser la **última línea del constructor** (así `Charge` queda validado e inicializado antes de ser visible y antes de calcularse su `hashCode()` al entrar en los `HashSet`).
  3. `_setInvoice` y `_setPaymentMean` tienen visibilidad de paquete; `Invoice` y `PaymentMean` implementan el doble *getter* (`_getCharges()` real de paquete y `getCharges()` copia pública).
  4. En `Associations.Charges.link`: `_setInvoice` y `_setPaymentMean` primero, luego `i._getCharges().add(c)` y `pm._getCharges().add(c)`. En `unlink`: primero ambos `remove(c)` y después ambos `_set...(null)`.

## 7. Contrato de `equals()`, `hashCode()` y `toString()`

Referencia: [10. Redefinición de `equals()`, `hashCode()` y `toString()`](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#equals-hashcode-tostring).

- **Qué distinguir:**

| Método | En una **entidad** | En un **tipo valor** |
| --- | --- | --- |
| `equals()` y `hashCode()` | **Solo** los atributos de identidad (p. ej. `dni` en `Client`). **Si se usa identidad artificial, se usa ese atributo.** | **Todos** los atributos (p. ej. `city`, `street` y `zipcode` en `Address`). |
| `toString()` | Generado con el IDE; **no incluir referencias ni colecciones de otras entidades** (p. ej. en `Averia` se excluyen `factura`, `mecanico`, `vehiculo` e `intervenciones`). | Útil para depurar; generarlo con el IDE. |

- **Error frecuente y motivo:**
  1. Incluir todos los campos mutables en `equals()`/`hashCode()` de una entidad: dos objetos con la misma identidad dejarían de coincidir al cambiar atributos no identificativos (y rompería `HashSet`).
  2. Incluir solo un campo en `equals()`/`hashCode()` de un tipo valor: dos `Address` en distinta calle o código postal se considerarían iguales aunque los tipos valor se definen exclusivamente por el conjunto completo de su valor.
  3. Incluir referencias a otras entidades o colecciones en `toString()`: provoca recorridos innecesarios o ciclos infinitos en asociaciones bidireccionales al imprimir/depurar.

## Errores frecuentes y distinciones críticas

- **Confundir `private` con inmutabilidad/encapsulación:** un campo `private Date` o `private Set` expuesto con `return campo;` sigue siendo mutable desde fuera.
- **Olvidar el orden en asociaciones bidireccionales:** invertir `add`/`_set` o `remove`/`_set(null)` rompe la consistencia en estructuras basadas en `hashCode()`.
- **Confundir `>`, `*`, `!`, `@` con símbolos UML estándar:** son convenciones propias de la asignatura (p. 30); no son notación estándar UML.
- **Suponer que un `0..*`–`0..*` con clase asociativa mantiene los extremos sin invertir al descomponerla:** las multiplicidades originales se cruzan y los extremos de las entidades originales pasan a `1`.
- **Omitir la identidad natural del constructor por tener `UUID`:** aunque exista identidad artificial, todo constructor recibe y fija la identidad natural.
- **Mezclar reglas de `equals`/`hashCode` entre entidad y tipo valor:** identidad (o artificial) frente a todos los atributos.
- **Confundir «sin multiplicidad indicada» con «muchos»:** el PDF establece que sin indicar suele interpretarse como **UNO** (p. 13).

## Límites, matices y erratas del material

::: aviso Erratas y detalles de contexto documentados en `unidad.md`
No memorices ni apliques como sintaxis válida las siguientes erratas presentes literalmente en las diapositivas originales:
1. **Diapositiva 7:** aparece `Set<Vehicles> vehicles = c.getVehicles()` (plural `Vehicles` y sin `;`) y `return new Date( this.fecha.getTime() );` dentro de `getEndDate()` (mezcla `fecha` con `endDate` de la p. 6).
2. **Diapositiva 8:** el método se llama `getFecha()` sobre el campo `private Date date;`.
3. **Diapositiva 15:** en el pie aparecen superpuestos los textos «Unidireccional» y «Bidireccional» por un fallo de maquetación/animación.
4. **Diapositivas 42–43:** falta el paréntesis de cierre en `/*package*/ void _setInvoice(Invoice i {` (debe ser `(Invoice i)`).
5. **Diapositiva 44:** en `unlink(Charge c)` se usan `i` y `pm` sin declararlos ni obtenerlos previamente de `c` (en código compilable hay que obtener ambos extremos antes de eliminar `c` de sus colecciones).
6. **Diapositiva 47 (captura):** `Address` aparece con `implements Serializable` y un constructor vacío `public Address() {}` comentado como requisito que se estudiará al introducir JPA; en esta unidad se menciona solo como detalle observado en la captura.
7. **Nota sobre la multiplicidad en `Charge`:** la p. 40 indica que su identidad compuesta por los extremos implica un único enlace por par de objetos; no se añaden reglas de implementación adicionales (como restricciones `@UniqueConstraint` o de base de datos) que no estén en esta unidad.
:::

## Cómo abordar preguntas con afirmaciones combinadas (I, II, III, IV)

En el nivel difícil hay preguntas con varias afirmaciones numeradas (`I`, `II`, `III` y opcionalmente `IV`). Para resolverlas sin caer en trampas:

1. **Evalúa cada afirmación por separado** y anota si es verdadera (V) o falsa (F), localizando la regla concreta de `unidad.md` (por ejemplo, si mezcla `Date` con tipos inmutables, si invierte el orden de `link`/`unlink` o si confunde símbolos `@`, `>`, `*`, `!`).
2. **No trates estas expresiones como equivalentes:**
   - «Todas son correctas» exige que **cada** afirmación sea V.
   - «Todas son falsas» exige que **ninguna** sea V.
   - «Alguna es incorrecta» se cumple con **una o más** F (no necesariamente solo una).
   - «Exactamente una es incorrecta» exige que **todas las demás** sean V.
3. **Comprueba la opción exacta frente al vector V/F obtenido:** una sola afirmación mal evaluada (por ejemplo, dar por buena `equals()` con todos los atributos en una entidad o aceptar `Date` como inmutable) cambia la combinación elegida.

## Enlaces de estudio y práctica

- **Apuntes completos:** [Modelo de dominio a Java](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java)
- **Resumen:** [Modelo de dominio a Java — resumen](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java&vista=resumen)
- **Cuestionarios de práctica:** [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-modelo-de-dominio-a-java--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-modelo-de-dominio-a-java--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-modelo-de-dominio-a-java--dificil)
- **PDF original:** [ES. Implementar modelos de dominio en Java.pdf](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf)
