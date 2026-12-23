---
asignatura: Repositorios de Información
titulo: Modelo de dominio a Java — resumen
resumen: Reglas esenciales para implementar modelos de dominio en Java: encapsulación, constructores, asociaciones con Associations, entidades/tipos valor/agregados, identidad, clases asociativas y equals/hashCode/toString.
fuente: ES. Implementar modelos de dominio en Java.pdf
---

# Modelo de dominio a Java: resumen

Esta unidad traduce modelos de dominio UML a código Java robusto y encapsulado, respetando los conceptos tácticos de DDD y manteniendo coherentes las asociaciones y la identidad de los objetos.

## Encapsulación y constructores

- Todos los atributos se declaran **`private`** (separando *natural attributes* y *accidental attributes*).
- **Atributos mutables (`Date`, colecciones):** nunca devolver referencias internas directas. Usar **tipos inmutables** (sin *setters*) o **copias defensivas** en constructores, *getters* y *setters* (`new Date(date.getTime())`, `new HashSet<>(...)` o `Collections.unmodifiableSet(...)`).
- **Constructores:** inicializar al declarar los valores que no dependen de parámetros; validar siempre con `ArgumentChecks`; no repetir código delegando los constructores parciales en el **constructor completo** mediante `this(...)`.

## Asociaciones y gestión coherente

- **Multiplicidad UNO** (`1`, `0..1` o sin indicar): referencia simple. **MUCHOS** (`0..*`, `1..*`): colección inicializada (`Set` el **99 %** de las veces; sin *setter* público).
- **Bidireccionales:** mantener siempre las referencias cruzadas coherentes.

| Estrategia | Valoración | Regla clave |
| --- | --- | --- |
| En el código cliente | **Desaconsejada** | Repetitiva, propensa a errores y rompe la encapsulación |
| Métodos en un extremo (`addX`/`removeX`) | **Adecuada para agregados** | Mismo orden obligatorio (`set` → `add`; `remove` → `set(null)`) |
| Clase `Associations.<Rol>.link/unlink` | **Recomendada** | Doble getter en extremo MUCHOS (`/*package*/ _getX()` y `public getX()` copia) + setter de paquete `/*package*/ _setX()` |

**¡El orden importa!** En `link`: primero `_set...` y después `add`. En `unlink`: primero `remove` y después `_set...(null)`.

## Símbolos y elementos del modelo de dominio

Símbolos no estándar usados en los diagramas: **`@`** identidad · **`>`** extremo de asociación reificado · **`*`** solo lectura · **`!`** fijado en el constructor.

| Elemento | Características |
| --- | --- |
| **Entidad** | Tiene identidad inmutable; sus propiedades cambian pero sigue siendo la misma entidad (`Client`, `WorkOrder`, `Invoice`). |
| **Tipo valor** | **Sin identidad** e **inmutable**; ciclo de vida dependiente del propietario (`Address`, `FullName`, `Money`, `Nif`). `Date` **no** es inmutable. |
| **Agregado** | Límite de consistencia con una **raíz**. Todo cambio y alta/baja de miembros internos pasa por la raíz; se persiste/elimina como unidad. |

## Identidad y clases asociativas

- **Identidad natural** (simple, compuesta, en clases derivadas o implícita): **toda entidad la tiene** y **todo constructor debe recibirla y fijarla**, aunque se use **identidad artificial** (`UUID`).
- **Clases asociativas** (p. ej. `Charge`): transformar previamente a dos asociaciones `1`–`0..*`. Identidad compuesta por los dos extremos, parámetros mínimos en el constructor, **`Associations.<Clase>.link(...)` como última línea del constructor**, *setters* de paquete y sincronización de ambas ramas.

## `equals()`, `hashCode()` y `toString()`

| Método | Entidades | Tipos valor |
| --- | --- | --- |
| **`equals()` / `hashCode()`** | **Solo** atributos de identidad (o artificial si se usa) | **Todos** los atributos |
| **`toString()`** | Generado por IDE; **sin referencias ni colecciones de otras entidades** | Generado por IDE |

## Enlaces de estudio

- Apuntes completos: [Modelo de dominio a Java](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java)
- Claves de examen: [Modelo de dominio a Java — claves de examen](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java&vista=examen)
- Cuestionarios de práctica: [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-modelo-de-dominio-a-java--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-modelo-de-dominio-a-java--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-modelo-de-dominio-a-java--dificil)
- Apartados clave: [Encapsulación](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#encapsulacion) · [Constructores](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#constructores) · [Gestión de asociaciones](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#gestion-asociaciones) · [Entidades, tipos valor y agregados](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#entidades-tipos-valor-agregados) · [Identidad](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#representacion-identidad) · [Clases asociativas](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#clases-asociativas) · [`equals`/`hashCode`/`toString`](?u=repositorios-informacion%2Fjpa-modelo-de-dominio-a-java#equals-hashcode-tostring)
- PDF original: [ES. Implementar modelos de dominio en Java.pdf](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf) ([p. 7](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=7) · [p. 11](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=11) · [p. 22](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=22) · [p. 28](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=28) · [p. 39](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=39) · [p. 43](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=43) · [p. 46](ES.%20Implementar%20modelos%20de%20dominio%20en%20Java.pdf#page=46))
