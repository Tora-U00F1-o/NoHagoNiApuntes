---
bloque: 02-jpa
unidad: 02-desadaptacion-objeto-relacional
id_unidad: jpa-desadaptacion-objeto-relacional
fuente_pdf: ES. Desadaptacion objeto-relacional.pdf
paginas_revisadas: 1-27
estado: Activa
cargar_cuando: diseñar entidades y tipos valor para mapeo relacional, implementar equals/hashCode, configurar estrategias de carga eager/lazy, gestionar caché o revisar concurrencia y versión de JPA
---

# Reglas de código — Desadaptación objeto-relacional

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Evitar los errores de diseño, rendimiento y coherencia derivados de la desadaptación objeto-relacional (granularidad, subtipos, identidad, asociaciones, navegabilidad, caché y concurrencia) y fijar el estándar **Jakarta Persistence (JPA) 3.2**.
- **Reglas críticas (máxima prioridad):**
  - `JPA-U02-MUST-01` y `JPA-U02-NO-01`: Definir `equals()` y `hashCode()` de entidades **únicamente sobre atributos que nunca cambien** para evitar fallos en `Set`/`Map`.
  - `JPA-U02-MUST-03` y `JPA-U02-NO-02`: Aislar el contexto/caché de persistencia a **un `EntityManager` por hilo** y delegar las transacciones ACID a la BD.
  - `JPA-U02-MUST-04`: Utilizar la especificación estándar **Jakarta Persistence (JPA) 3.2**.
  - `JPA-U02-NO-03`: Evitar tanto cargas `eager` excesivas (producto cartesiano) como cargas `lazy` descontroladas (`n+1` consultas).
- **Dependencias con otras fichas:** Concreta el contexto de [01-introduccion.md](01-introduccion.md) y se implementa en detalle (clases Java, identidad, `equals`/`hashCode`, agregados) en [03-modelo-de-dominio-a-java.md](03-modelo-de-dominio-a-java.md).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JPA-U02-MUST-01` | Definir `equals()` y `hashCode()` en las entidades sobre **uno o varios atributos que nunca cambien** para alinear identidad Java, equivalencia lógica e identidad relacional. | Entidades del dominio | Verificar que ningún campo usado en `equals()`/`hashCode()` dispone de *setter* público o muta tras instanciar la entidad. | `PDF p. 10-12`, `unidad.md#identidad` |
| `JPA-U02-MUST-02` | Modelar los conceptos dependientes sin identidad propia como **tipos valor** compuestos dentro de la entidad propietaria (su ciclo de vida depende de ella), sin tratarlos como entidades independientes. | Modelo de dominio | Confirmar que los tipos valor carecen de identidad propia y viven como atributos de una entidad. | `PDF p. 6-7`, `unidad.md#granularidad` |
| `JPA-U02-MUST-03` | Mantener **una caché de contexto de persistencia (`EntityManager`) por hilo** y delegar en la **base de datos** la gestión de transacciones ACID. | Concurrencia y persistencia | Verificar que no se almacena ni reutiliza un mismo `EntityManager` compartido entre varios hilos. | `PDF p. 22-23`, `unidad.md#concurrencia` |
| `JPA-U02-MUST-04` | Trabajar contra la especificación estándar **JPA 3.2 (Jakarta Persistence, abril de 2024)** en lugar de acoplar el código de aplicación a APIs propietarias de una implementación concreta. | Configuración y dependencias | Comprobar el uso de la especificación Jakarta Persistence 3.2. | `PDF p. 27`, `unidad.md#orm-y-jpa` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JPA-U02-CONV-01` | Aceptar que la navegación OO se traduce en claves ajenas y `JOIN` SQL en el esquema relacional; no diseñar consultas SQL simulando navegación por referencias. | `TWorkOrders.INVOICE_ID REFERENCES TInvoices(ID)` con `JOIN` en la consulta | Consultas y esquema | `PDF p. 3, 14-15`, `unidad.md#asociaciones` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JPA-U02-NO-01` | Basar `equals()` y `hashCode()` de una entidad en atributos mutables (p. ej. `address` cuando puede cambiar). | Rompe la coherencia con `java.util.Set` y `java.util.Map` y produce resultados inconsistentes frente a la clave de la fila. | Usar exclusivamente uno o varios atributos que **nunca cambien**. | `PDF p. 11-12`, `unidad.md#identidad` |
| `JPA-U02-NO-02` | Compartir una misma caché de contexto de persistencia (`EntityManager`) entre múltiples hilos concurrentes. | Varios hilos trabajando sobre datos cacheados compartidos comprometen las propiedades ACID y disparan el coste de coherencia. | Usar una caché (`EntityManager`) por hilo y transacciones gestionadas por la BD. | `PDF p. 22-23`, `unidad.md#concurrencia` |
| `JPA-U02-NO-03` | Configurar carga anticipada (`eager`) indiscriminada sobre asociaciones grandes o múltiples, o provocar navegación `lazy` sin control dentro de bucles. | `eager` arriesga cargar demasiados datos y **producto cartesiano**; `lazy` descontrolada dispara demasiados `SELECT * FROM ...` (**problema de las `n+1` consultas**). | Ajustar deliberadamente la política de carga y las consultas según el caso de uso. | `PDF p. 19-20, 26`, `unidad.md#navegabilidad` |
| `JPA-U02-NO-04` | Asumir que el SGBD relacional soporta de forma estándar la herencia de clases y el polimorfismo de subtipos. | El modelo relacional no tiene equivalente directo y el soporte en algunos SGBD es poco común y no estándar. | Simular la herencia mediante estrategias de mapeo ORM. | `PDF p. 8-9`, `unidad.md#subtipos` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### `JPA-U02-NO-01` — `equals`/`hashCode` sobre atributos mutables frente a inmutables

**PROHIBIDO (MAL):**

```java
// Incluye atributos que pueden cambiar (p. ej. address)
@Override
public boolean equals(Object o) {
    // compara firstName, lastName y address (mutable)
    // Si address cambia, userA y userB dejan de coincidir y se rompe HashSet/HashMap
}
```

**OBLIGATORIO (BIEN):**

```java
// Usa solo atributos de identidad que nunca cambian (p. ej. clave/identidad estable)
@Override
public boolean equals(Object o) {
    if (this == o) return true;
    if (!(o instanceof User other)) return false;
    return Objects.equals(this.username, other.username); // atributo inmutable
}

@Override
public int hashCode() {
    return Objects.hash(username);
}
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JPA-U02-IF-01` | Un caso de uso necesita navegar por una asociación junto con la entidad raíz. | Evaluar **carga anticipada (*eager*)** frente a **diferida (*lazy*)** vigilando los dos riesgos opuestos: exceso de datos / producto cartesiano (`eager`) frente a `n+1` consultas (`lazy`). | `PDF p. 19-20`, `unidad.md#navegabilidad` |
| `JPA-U02-IF-02` | Se plantea ampliar el ámbito de caché más allá del contexto de persistencia (`EntityManager`) a segundo nivel (aplicación) o distribuida (clúster). | Ponderar el **aumento del coste de mantener coherente** el estado en caché antes de habilitar un ámbito más amplio. | `PDF p. 21-22`, `unidad.md#cache` |

## 6. Contratos técnicos exactos

- **Ámbitos de caché (p. 22):** contexto de persistencia (`EntityManager`) → segundo nivel (aplicación) → distribuida (entre nodos).
- **Optimizaciones que aporta la caché (p. 21):** escritura diferida, recuperación por lotes y actualizaciones por lotes.
- **Aspectos de un ORM (p. 25):** API CRUD, portabilidad entre BD, lenguaje/API de consultas, metadatos de mapeo y políticas configurables (caché, carga anticipada/diferida, transacciones).
- **Estándar y proveedores citados (p. 27):** Jakarta Persistence **3.2** (abril de 2024). Implementaciones ORM: Hibernate, EclipseLink, TopLink, CocoBase, OpenJPA, Kodo, DataNucleus, Amber, …; BD OO puras: ObjectDB, Versant ODB, Intersystems C, ….
- **Identidad (`equals`/`hashCode`), relaciones y colecciones:** las reglas detalladas de implementación Java se encuentran en [03-modelo-de-dominio-a-java.md](03-modelo-de-dominio-a-java.md).

## 7. Excepciones, transacciones y ciclo de vida

- **Delimitación de transacciones:** dejar que la **base de datos** gestione las transacciones para garantizar propiedades ACID junto con una caché por hilo (`PDF p. 23`).
- **Ciclo de vida:** los tipos valor tienen un ciclo de vida dependiente de la entidad que los contiene (`PDF p. 7`). La reconstrucción del grafo desde filas y claves ajenas se produce antes o durante la navegación según la estrategia `eager`/`lazy` (`PDF p. 18-19`).

## 8. Límites, erratas y ambigüedades de la fuente

- **Erratas en PDF:**
  - `p. 6`: `User` en UML muestra `firstName` y `lastName`, en Java solo `firstName`, y en SQL `NAME`; el orden de atributos de `Address` varía entre UML (`street, zipcode, city`) y Java/SQL (`street, city, zipcode`).
  - `p. 14`: `for (WorkOrder w; i.getWorkOrders())` (`;` en lugar de `:`) y `double invoicedTotal = w.getInvoice().getAmount();` (inconsistente con el tipo `Money`).
  - `p. 15`: sentencia SQL `select` sin lista de columnas proyectadas.
  - `p. 4` vs `p. 8-12`: en el índice p. 4 aparece *Identidad* antes que *Subtipado*, pero en el desarrollo va *Subtipos* (p. 8–9) antes que *Identidad* (p. 10–12).
  - `p. 27`: nombre cortado `Intersystems C, ...`.
- **Sin detalles de anotaciones ni configuración XML en esta unidad:** el PDF no fija anotaciones concretas ni XML de mapeo/caché/fetch (se verán en unidades posteriores del bloque JPA).

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JPA-U02-MUST-01`: ¿`equals()` y `hashCode()` de cada entidad usan solo atributos que nunca cambian?
- [ ] `PASS / FAIL` — `JPA-U02-MUST-02`: ¿Los tipos valor sin identidad propia se modelan como atributos dependientes de su entidad propietaria?
- [ ] `PASS / FAIL` — `JPA-U02-MUST-03`: ¿La caché de contexto de persistencia (`EntityManager`) se aísla por hilo y las transacciones ACID las gestiona la BD?
- [ ] `PASS / FAIL` — `JPA-U02-MUST-04`: ¿El código se apoya en la especificación estándar Jakarta Persistence (JPA) 3.2?
- [ ] `PASS / FAIL` — `JPA-U02-CONV-01`: ¿Las consultas relacionales usan claves ajenas y `JOIN` en lugar de suponer navegación por referencias?
- [ ] `PASS / FAIL` — `JPA-U02-NO-01`: ¿Ausencia de atributos mutables en `equals()` y `hashCode()` de entidades?
- [ ] `PASS / FAIL` — `JPA-U02-NO-02`: ¿Ausencia de un mismo `EntityManager` compartido concurrentemente entre varios hilos?
- [ ] `PASS / FAIL` — `JPA-U02-NO-03`: ¿Ausencia de cargas `eager` indiscriminadas (producto cartesiano) y bucles con navegación `lazy` (`n+1`)?
- [ ] `PASS / FAIL` — `JPA-U02-NO-04`: ¿Ausencia de supuestos de herencia nativa estándar en el SGBD relacional?
- [ ] `PASS / FAIL` — `JPA-U02-IF-01`: (O `N/A`) Cuando se navegan asociaciones, ¿se ha elegido `eager`/`lazy` controlando producto cartesiano y `n+1`?
- [ ] `PASS / FAIL` — `JPA-U02-IF-02`: (O `N/A`) Si se amplía la caché más allá de `EntityManager`, ¿se ha evaluado el coste de coherencia?
