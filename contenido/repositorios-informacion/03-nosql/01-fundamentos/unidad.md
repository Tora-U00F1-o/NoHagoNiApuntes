---
asignatura: Repositorios de Información
titulo: Fundamentos de NoSQL
resumen: Motivación y persistencia políglota, modelos orientados a agregados (clave-valor, documental, columnas) y grafos, distribución (sharding y replicación), consistencia (CAP, PACELC, ACID vs BASE, quorums, marcas de versión) y patrón Map/Reduce.
fuente: Repositorios - NoSQL.pdf
---

# Fundamentos de NoSQL

Esta unidad presenta los fundamentos de las bases de datos **NoSQL** (*No SQL* / *Not only SQL*): por qué surgen frente a los SGBD relacionales, qué es la **persistencia políglota**, cómo se diseñan los **modelos orientados a agregados** (clave-valor, documental y columnas) y los **modelos en grafo**, cómo se **distribuyen** los datos en clústeres, cómo se gestionan la **consistencia** y la tolerancia a particiones (CAP, PACELC, ACID vs BASE, quorums y marcas de versión), y cómo se procesan grandes volúmenes con **Map/Reduce**.

[Abrir el documento original](Repositorios%20-%20NoSQL.pdf).

> **Referencia base de la unidad (p. 3):** *NoSQL Distilled: A Brief Guide to the Emerging World of Polyglot Persistence*, de Pramodkumar J. Sadalage y Martin Fowler (agosto de 2012). [Ver diapositiva 3](Repositorios%20-%20NoSQL.pdf#page=3).

![Nube de términos clave de NoSQL](figuras/pagina-002-nube-conceptos-nosql.png)

*Figura 1. Mapa visual de conceptos asociados a NoSQL (página real 2). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=2).*

::: cifras
68 | diapositivas originales
4 | modelos principales de datos NoSQL
3 | alternativas de distribución (servidor único, sharding, replicación)
5 | etapas del patrón Map/Reduce
:::

## Contenido {#contenido}

- [1. Introducción: del SGBD relacional a la persistencia políglota y NoSQL](#introduccion)
- [2. Modelos de datos orientados a agregados](#modelos-agregados)
- [3. Modelos de datos en grafo](#modelos-grafo)
- [4. Mecanismos de distribución](#distribucion)
- [5. Mecanismos de gestión de consistencia](#consistencia)
- [6. Patrón Map / Reduce](#map-reduce)
- [Síntesis, cobertura y referencias](#sintesis)

## 1. Introducción: del SGBD relacional a la persistencia políglota y NoSQL {#introduccion}

Antes de adoptar un sistema NoSQL, las diapositivas (p. 4–10) parten de una premisa fundamental: el **modelo y SGBD relacional** sigue siendo un éxito tecnológico enorme y maduro. [Ver diapositivas 5–10](Repositorios%20-%20NoSQL.pdf#page=5).

### 1.1. Fortalezas y límites del modelo relacional

| Fortalezas del SGBD relacional (p. 5) | Cuándo no es la mejor solución (p. 6) |
| --- | --- |
| Persistencia fiable y **madura** | Necesidad de **esquema flexible** |
| Control de concurrencia y **transacciones de sistema de alto nivel** | **Muchos tipos de objeto** con pocos elementos de cada tipo |
| Control de **integridad y seguridad** | **Objetos complejos** (estructuras anidadas) |
| Productividad con **SQL** (consultas de alto nivel) | **Desadaptación de impedancias** con el paradigma OO |
| **Integración de aplicaciones** mediante BD común y SQL | Compromisos de diseño distintos (p. ej. escalabilidad horizontal masiva) |
| **Agnosticismo en consultas** (no ligado a un único proceso) | — |
| Estandarización, muy optimizado y muchos profesionales formados | — |

De ahí nace la idea de **persistencia políglota** (p. 6): utilizar el sistema de persistencia más adecuado para cada necesidad concreta dentro de una misma aplicación o ecosistema, en lugar de forzar un único SGBD para todo.

### 1.2. Qué impulsa la aparición de otros modelos y qué es NoSQL

La diapositiva 7 señala las tendencias que empujan hacia nuevos modelos:

- **Bases de datos de aplicación (no compartidas):** la integración entre sistemas se hace mediante **servicios**, no compartiendo tablas directamente.
- **Big Data:** procesamiento de cantidades ingentes de datos en sitios web masivos.
- **Rendimiento** para sitios web con tráfico muy elevado.
- **Escalabilidad horizontal:** clústeres a los que se añaden servidores.
- **Distribución** de datos entre varios nodos.

El término **NoSQL** (p. 8) es un término «paraguas» sin definición exacta: puede leerse como *No SQL*, *Not only SQL* o, en general, el resto de sistemas «no relacionales». Sus características generales habituales son:

- Modelo de datos no relacional, **basado en agregados** (salvo grafos, que tienen otra orientación).
- **Esquema flexible** (*schemaless*).
- Orientación a **clústeres**.
- Software **Open Source**.
- Orientación a los problemas de los grandes servicios web.

::: aviso No son la bala de plata (p. 9)
Las diapositivas advierten explícitamente de las carencias frente a un SGBDR:

- Son **menos maduras**.
- **Atomicidad elemental**, sin transacciones o con transacciones de bajo nivel.
- Funcionalidad típica de BD **limitada**: sin control de seguridad, sin control de integridad, consultas elementales y a menudo sin lenguaje especializado (solo API básica).
- **Orientadas a procesos** → no son agnósticas en consultas.
- Exigen **implementar en la aplicación** el resto de funcionalidad que un SGBDR ya resuelve.
:::

### 1.3. Principales modelos de datos NoSQL

| Modelo (p. 10) | Idea central | Ejemplos citados en el PDF |
| --- | --- | --- |
| **Clave-Valor** (*Key-Value Stores*) | Asociación clave → agregado opaco | Riak, BerkeleyDB, Redis… |
| **Documental** (*Document Databases*) | Clave → documento estructurado legible (p. ej. JSON) | MongoDB, CouchDB, RavenDB… |
| **Almacenamiento en columnas** (*Column-Family Stores*) | Agregados clave-valor en dos niveles (fila → columnas) | Cassandra, HBase, Hypertable… |
| **Grafo** (*Graph Databases*) | Nodos y arcos con propiedades; énfasis en relaciones | Neo4j, OrientDB, Infinite Graph… |

::: ejemplo Ejemplo didáctico · Persistencia políglota en un comercio electrónico
Una tienda online no tiene por qué guardar todos sus datos en el mismo repositorio. Aplicando **persistencia políglota** (p. 6):

| Subsistema de la tienda | Necesidad dominante | Tecnología adecuada |
| --- | --- | --- |
| **Sesiones y carrito de la compra** | Lectura/escritura muy rápida por `session_id`; sin consultas complejas por contenido | **Clave-Valor** (p. ej. Redis) |
| **Catálogo de productos** | Atributos muy variables según categoría (un portátil tiene RAM y CPU; una camiseta tiene talla y color) | **Documental** (p. ej. MongoDB) |
| **Facturación y contabilidad** | Transacciones ACID entre cuentas, asientos e integridad referencial estricta | **Relacional** (SGBDR) |
| **Recomendaciones («clientes que compraron X también…»)** | Recorridos profundos sobre relaciones usuario–producto–categoría | **Grafo** (p. ej. Neo4j) |
| **Registro histórico de clics/eventos** | Escritura masiva distribuida por lotes y escalabilidad horizontal en clúster | **Columnas** (p. ej. Cassandra) |

La integración entre los módulos se realiza mediante **servicios** (p. 7), no mediante `JOIN` entre bases de datos distintas.
:::

::: ejemplo Ejemplo didáctico · Consulta agnóstica (SQL) vs orientada a proceso (NoSQL)
En un **SGBDR** las tablas están normalizadas sin pensar en una única pantalla. Puedes lanzar hoy una consulta y mañana otra completamente distinta (**agnosticismo en consultas**, p. 5):

```sql title="Consultas agnósticas sobre tablas normalizadas" origen="ejemplo didáctico"
-- Proceso A: pedidos de un cliente
SELECT p.id_ped, p.nped FROM Pedido p WHERE p.id_cli = 1;

-- Proceso B (nuevo, meses después): qué clientes compraron "Tuerca"
SELECT DISTINCT c.ncli
FROM Cliente c
JOIN Pedido p ON p.id_cli = c.id_cli
JOIN LineaPed l ON l.id_ped = p.id_ped
JOIN Producto pr ON pr.id_prod = l.id_prod
WHERE pr.nprod = 'Tuerca';
```

En una BD NoSQL orientada a **agregados**, el diseñador decide **de antemano** cómo agrupar los datos según el proceso principal (p. ej., `Pedido` con sus líneas dentro). El Proceso A o recuperar un pedido completo es rapidísimo; el Proceso B, en cambio, no encaja con la estructura y obligará a recorrer colecciones, mantener **vistas materializadas** o cambiar el diseño (p. 9, 12 y 29).
:::

## 2. Modelos de datos orientados a agregados {#modelos-agregados}

Un **agregado** (p. 12) es un **conjunto de objetos relacionados tratado como una unidad**. Por ejemplo, un pedido junto con las líneas/productos incluidos en él. [Ver diapositivas 11–30](Repositorios%20-%20NoSQL.pdf#page=11).

El agregado cumple tres papeles simultáneos:

1. **Unidad de persistencia (almacenamiento):** se organiza según la orientación del proceso de la aplicación (no agnóstico → si el proceso evoluciona, puede cambiar el esquema).
2. **Unidad de consistencia / atomicidad (transacciones):** la manipulación (lectura/escritura) sobre **un** agregado es atómica; **no hay transacciones ACID entre varios agregados**.
3. **Unidad de distribución:** los datos asociados al agregado quedan **enteramente contenidos en el mismo nodo**.

Además, la **denormalización** (repetir datos para evitar cruzar agregados) es habitual.

### 2.1. Del modelo relacional al modelo agregado (p. 13–20)

Las diapositivas comparan un mismo dominio (`Cliente`, `Dirección`, `Pedido`, `Línea-Ped`, `Producto`) en tres representaciones:

#### A) Modelo e instancia relacional sin agregar (p. 13–14)

![Modelo relacional sin agregar: Cliente, Dirección, Pedido, Línea-Ped y Producto](figuras/pagina-013-modelo-relacional-sin-agregar.png)

*Figura 2. Diagrama del modelo relacional normalizado (página real 13). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=13).*

![Instancia relacional en tablas manuscritas](figuras/pagina-014-instancia-relacional.png)

*Figura 3. Instancia relacional en cinco tablas separadas (página real 14). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=14).*

::: aviso Errata detectada en el PDF original (p. 14)
En la tabla manuscrita `línea-ped` de la [página 14](Repositorios%20-%20NoSQL.pdf#page=14), la columna de clave externa `idped` muestra el valor `1` en las dos filas (`100` y `101`). Sin embargo, en la tabla `Pedido` el identificador del pedido `Ped-66` es `id-ped = 66` (`1` es el `id-cli` de `Paco`). El valor coherente de `idped` debería ser `66`.
:::

#### B) Modelo e instancia agregada 1: dos agregados (`Clientes` y `Pedidos`) (p. 15–17)

Aquí se forman dos agregados independientes: **`Cliente` con sus `Direcciones`**, y **`Pedido` con sus `líneas-pedido` (denormalizando el nombre de producto `nprod`)**, enlazados únicamente por la referencia `id-cli`.

![Modelo agregado 1 con dos agregados separados](figuras/pagina-015-modelo-agregado.png)

*Figura 4. Primer diseño agregado: `Cliente–Dirección` y `Pedido–Línea-pedido–Producto` (página real 15). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=15).*

![Instancia agregada 1](figuras/pagina-016-instancia-agregada.png)

*Figura 5. Instancia del primer diseño agregado (página real 16). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=16).*

```json title="Instancia agregada 1 en JSON (transcripción literal)" origen="diapositiva 17"
// Clientes
{
"id-cli":1,
"ncli": "Paco",
"Direcciones": [
{
"calle":"Uría",
"ciudad", "Oviedo"
}
]
},
...
// Pedidos
{
"id-ped": 66,
"nped": "Ped-66",
"id-cli":1,
"líneas-Pedido": [
{
"id-lin": 100,
"nud": 2,
"precio": 10,
"nprod": "Tuerca"
},
{
"id-lin": 101,
"nud": 1,
"precio": 7,
"nprod": "Llave"
}
]
},
...
```

#### C) Modelo e instancia agregada alternativa: un único agregado `Clientes` (p. 18–20)

En el diseño alternativo, el rombo negro sobre `Cliente–Pedido` indica que **`Pedidos` pasa a embeberse dentro del propio agregado `Cliente`**.

![Modelo agregado alternativo englobando Pedidos dentro de Cliente](figuras/pagina-018-modelo-agregado-alternativo.png)

*Figura 6. Diseño agregado alternativo: `Cliente` contiene tanto `Direcciones` como `Pedidos` (página real 18). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=18).*

![Instancia agregada alternativa](figuras/pagina-019-instancia-agregada-alternativa.png)

*Figura 7. Instancia del diseño agregado alternativo (página real 19). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=19).*

```json title="Instancia agregada 2 en JSON (transcripción literal)" origen="diapositiva 20"
// Clientes
{
"id-cli":1,
"ncli": "Paco",
"Direcciones": [ {"calle":"Uría", "ciudad", "Oviedo"} ]
"Pedidos": [
{
"id-ped": 66,
"nped": "Ped-66",
"id-cli":1,
"líneas-Pedido": [
{
"id-lin": 100, "nud": 2,
"precio": 10, "nprod": "Tuerca"
},
{
"id-lin": 101, "nud": 1,
"precio": 7, "nprod": "Llave"
}
]
},
...
```

::: aviso Erratas sintácticas en los JSON originales (p. 17 y p. 20)
- Tanto en la [página 17](Repositorios%20-%20NoSQL.pdf#page=17) como en la [página 20](Repositorios%20-%20NoSQL.pdf#page=20) aparece `"ciudad", "Oviedo"` con **coma** en lugar de **dos puntos** (`"ciudad": "Oviedo"`).
- En la [página 20](Repositorios%20-%20NoSQL.pdf#page=20) falta la **coma** tras el cierre de `"Direcciones": [...]` antes de `"Pedidos": [...]` y faltan las llaves de cierre finales (indicado por `...`).
- En la figura manuscrita de la [página 16](Repositorios%20-%20NoSQL.pdf#page=16), la línea `id-lin: 100` muestra `precio: 100` corregido/tachado a `10` (o viceversa) y `id-lin: 101` aparece corregido sobre un `2`; en el JSON de p. 17 los valores claros son `id-lin: 100, precio: 10` e `id-lin: 101, precio: 7`.
:::

### 2.2. Comparativa de los tres modelos orientados a agregados (p. 21–26)

#### Almacenes Clave-Valor (*Key-Value Stores*, p. 21–22)

- Asociación simple **clave → valor**.
- Recuperación únicamente **buscando por clave**.
- El valor es un **agregado opaco** para la base de datos: sin semántica interna (tipo `void`). Es la **aplicación** la que interpreta su contenido.
- El valor completo es la unidad de consistencia/atomicidad.

![Esquema de almacén clave-valor con valor opaco](figuras/pagina-022-clave-valor-opaco.png)

*Figura 8. En un almacén clave-valor, los campos del valor (`vistas`, `tamaño`, `versión`, `editor`) aparecen tachados porque son opacos para el motor (página real 22). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=22).*

#### Bases de datos documentales (*Document Databases*, p. 23–24)

- Parten de una estructura clave-valor, pero el valor **no es opaco**: es un **documento agregado con estructura** visible (p. ej. JSON).
- Permiten **consulta por clave** y también **consulta por contenido del documento** (p. ej., buscar páginas con `vistas > 4000` o `editor = "Antonio"`).

![Esquema de base de datos documental con estructura visible](figuras/pagina-024-documental-visible.png)

*Figura 9. En una base de datos documental, la estructura interna del valor es visible y consultable (página real 24). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=24).*

#### Almacenes en columnas (*Column-Family Stores*, p. 25–26)

- Estructura de agregados clave-valor en **dos niveles**:
  - **Primer nivel:** clave de fila (*row identifier*) → agregado asociado (mapa de valores de segundo nivel).
  - **Segundo nivel (columnas):** clave de columna → valor de la columna, agrupables en **familias de columnas** (*column families*).

![Esquema de almacén en columnas con familias estadísticas y vistas usuarios](figuras/pagina-026-almacen-en-columnas.png)

*Figura 10. Clave de fila `home` asociada a las familias `estadísticas` (`vistas`, `tamaño`, `versión`, `editor`) y `vistas usuarios` (`antonio`, `juan`, `javier`, `paco`, `carmen`) (página real 26). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=26).*

| Característica | Clave-Valor | Documental | Almacén en columnas |
| --- | --- | --- | --- |
| **Unidad principal** | Par `(clave, valor)` | Documento (p. ej. JSON) | Fila identificada por clave con familias de columnas |
| **¿El motor ve la estructura interna?** | **No** (valor opaco) | **Sí** | **Sí** (mapa de columnas en 2.º nivel) |
| **Consultas** | Solo por clave | Por clave y **por contenido** | Por clave de fila, familia y clave de columna |
| **Uso de esquema** | Ninguno en BD | Flexible (*schemaless*) | Flexible por fila (distintas columnas en cada fila) |

::: ejemplo Ejemplo didáctico · Un mismo dominio (`home` y `Prods`) en los tres modelos
Observa cómo se representa la información de las figuras 8, 9 y 10 en cada familia:

```text title="1. Clave-Valor (valor opaco serializado + metadato opcional)" origen="ejemplo didáctico"
PUT key="home"   value=<blob binario opaco: 5527|72KB|2.0|Antonio>  meta={id: "home", tipo: "pagina"}
PUT key="Prods"  value=<blob binario opaco: 3200|300KB>
GET key="home"   -> devuelve el bloque completo; la aplicación debe deserializarlo.
// NO puedes pedir: "dame las claves con editor = Antonio" sin leer todo.
```

```json title="2. Documental (JSON estructurado, consultable por contenido y esquema flexible)" origen="ejemplo didáctico"
{
  "_id": "home",
  "vistas": 5527,
  "tamano_kb": 72,
  "version": "2.0",
  "editor": "Antonio"
}
{
  "_id": "Prods",
  "vistas": 3200,
  "tamano_kb": 300
}
// Aquí SÍ puedes consultar por contenido: buscar documentos donde editor == "Antonio" o vistas > 4000.
```

```text title="3. Almacén en columnas (clave de fila -> familias de columnas -> pares clave:valor)" origen="ejemplo didáctico"
fila "home":
  familia "estadísticas":    { vistas: 5527, tamaño: "72KB", versión: "2.0", editor: "Antonio" }
  familia "vistas_usuarios": { antonio: "72 vistas", juan: 12, javier: 952, paco: "...", carmen: "..." }

fila "Prods":
  familia "estadísticas":    { vistas: 3200, tamaño: "300KB" }
  // Puede no tener familia "vistas_usuarios" ni columnas "versión"/"editor".
```
:::

### 2.3. Relaciones, esquema flexible, vistas materializadas y modelado (p. 27–30)

- **Representación de relaciones (p. 27):**
  - **Intra-agregado:** resuelta directamente por la **estructura anidada** (p. ej. un pedido junto con sus líneas).
  - **Entre agregados:** **sin soporte directo** ni transacciones inter-agregado. Se añaden claves externas que interpreta la aplicación, apoyadas ocasionalmente por mecanismos limitados del motor (índices y consultas por contenido en documentales; metadato `id` en clave-valor).
- **Esquema flexible / *schemaless* (p. 28):** permite evolucionar datos sin migrar toda la base y manejar objetos no uniformes (estilo XML). El **esquema sigue existiendo, pero implícito en el código de la aplicación**, que debe saber tratar tanto registros antiguos como nuevos.
- **Vistas materializadas (p. 29):** consultas **precalculadas y almacenadas** para responder con alto rendimiento a accesos que no encajan con el agregado elegido. Se pueden crear de forma **manual** (ejecutar y guardar en BD) o por el sistema, con tres estrategias de actualización:
  - **Ansiosa (*eager*):** se actualiza en el mismo momento en que cambian los datos base (más coste en escritura, lectura siempre fresca).
  - **Perezosa (*lazy*):** se recalcula/actualiza cuando alguien la consulta y se detecta obsoleta.
  - **Por lotes (*batch*):** se regenera periódicamente (p. ej., cada hora o cada noche).
- **Orientación del modelado y denormalización (p. 30):** el modelado en agregados está **orientado al proceso** (la «direccionalidad» de los accesos principales). Hay que decidir si embeber (`Cliente` con sus `Pedidos`) o separar con referencias (`Cliente` y `Pedidos`), y cuándo **denormalizar** para:
  - **Análisis en tiempo real** (p. ej., añadir en `Producto` la lista de pedidos que lo incluyen).
  - **Rendimiento en general** (p. ej., copiar `nprod` dentro de cada línea de pedido para no consultar `Producto`).

::: ejemplo Ejemplo didáctico · Decisión de modelado: diseño agregado 1 vs diseño agregado 2
Supón que tienes que elegir entre las figuras 4 y 6 (p. 15–20):

| Consulta o mutación | Diseño 1 (`Clientes` y `Pedidos` separados) | Diseño 2 (`Pedidos` embebidos en `Clientes`) |
| --- | --- | --- |
| Mostrar ficha de cliente y sus direcciones | Lee 1 agregado pequeño (`Cliente`) | Lee 1 agregado **enorme** (arrastra todo su historial de pedidos) |
| Listar todos los pedidos de un cliente | Busca por `id-cli` en `Pedidos` (índice secundario o vista) | **Instantáneo**: 1 sola lectura por `id-cli` |
| Actualizar un pedido concreto concurrentemente | Bloqueo/atomicidad solo sobre ese `Pedido` | Compite con otros cambios en el mismo `Cliente` |
| Cambiar el nombre de `"Tuerca"` a `"Tuerca M8"` | **Costo alto por denormalización**: hay que actualizar las líneas afectadas (o aceptar nombre histórico en pedidos ya emitidos) | Igual de costoso, y además dentro de documentos de clientes |
| Consultar todos los pedidos que incluyen `"Tuerca"` | No encaja con el agregado → usar **vista materializada** `pedidos_por_producto` | Tampoco encaja → vista materializada o recorrido completo |

**Estrategia de actualización de la vista `ventas_por_producto` (p. 29):**
- **Ansiosa (*eager*):** al insertar `Ped-66` (2 tuercas, 1 llave), la aplicación actualiza al instante el contador de `Tuerca` y `Llave`.
- **Perezosa (*lazy*):** `Ped-66` se guarda rápido; cuando un panel solicita ventas de `Tuerca`, se recalcula si hay pedidos posteriores a la última marca.
- **Por lotes (*batch*):** un proceso nocturno ejecuta un *Map/Reduce* sobre todos los pedidos y regenera la tabla de resumen.
:::

::: ejemplo Ejemplo didáctico · Esquema implícito en el código de aplicación
Con datos *schemaless* (p. 28) pueden convivir documentos de distintas épocas en la misma colección:

```json title="Dos documentos con distinta estructura" origen="ejemplo didáctico"
// Documento antiguo (sin teléfono ni email)
{ "id-cli": 1, "ncli": "Paco", "Direcciones": [{ "calle": "Uría", "ciudad": "Oviedo" }] }

// Documento nuevo (añade email y teléfono como lista)
{ "id-cli": 2, "ncli": "Ana", "email": "ana@ejemplo.es", "telefonos": ["600111222"] }
```

Como el esquema es **implícito en la aplicación**, el código lector debe tolerar campos ausentes:

```javascript title="Lectura defensiva frente a esquema flexible" origen="ejemplo didáctico"
function resumenContacto(cliente) {
  const email = cliente.email ?? "(sin email)";
  const direccion = cliente.Direcciones?.[0]?.ciudad ?? "(sin ciudad)";
  const primerTel = cliente.telefonos?.[0] ?? "(sin teléfono)";
  return `${cliente.ncli} — ${direccion} — ${email} — ${primerTel}`;
}
```
:::

## 3. Modelos de datos en grafo {#modelos-grafo}

Aunque las bases de datos de grafo se incluyen dentro del paraguas **NoSQL**, las diapositivas (p. 31–34) remarcan que tienen una **orientación muy distinta** al resto de modelos orientados a agregados. [Ver diapositivas 31–34](Repositorios%20-%20NoSQL.pdf#page=31).

### 3.1. Estructura y diferencias frente al resto de NoSQL

- **Motivación (p. 32):** muchos registros pequeños con **relaciones complejas entre ellos**.
- **Estructura (p. 32):**
  - **Nodos** con propiedades (clave-valor).
  - **Relaciones (arcos)** entre nodos: pueden ser unidireccionales o bidireccionales, y también tienen **propiedades**.
- **En qué se diferencian del resto de NoSQL (p. 34):**
  - **Énfasis en relaciones:** optimizan el **recorrido del grafo** frente a los productos naturales (`JOIN`) costosos del modelo relacional.
  - **Poco orientadas a distribución** (partir un grafo densamente conectado suele penalizar los recorridos entre nodos).
  - **Transacciones ACID** involucrando varios nodos y relaciones.
  - Permiten **consultas complejas**, habitualmente partiendo de un **nodo inicial**.

![Grafo de ejemplo con Real Oviedo, alumnos, asignaturas y profesores](figuras/pagina-033-ejemplo-grafo-oviedo.png)

*Figura 11. Grafo de ejemplo con nodos (`Real Oviedo`, `Paco`, `Javier`, `Antonio`, `Sara`, `BB.DD.`, `SS.OO.`, `2º curso`, `Belén`, `Darío`, `Albizu`) y relaciones (`accionista`, `amigo`, `matriculado`, `curso`, `profesor`) (página real 33). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=33).*

::: ejemplo Ejemplo didáctico · Resolución de consultas sobre el grafo de la p. 33
**1. Consulta planteada en el PDF (p. 34):** *«¿Quiénes son los amigos de los accionistas del Real Oviedo?»*

Partiendo del nodo inicial `Real Oviedo`:
1. Seguimos las relaciones entrantes `accionista` ← obtenemos **`{Paco, Javier}`**.
2. Desde cada uno seguimos las relaciones `amigo` (en el dibujo, `Paco ↔ Javier`, `Javier ↔ Antonio`, `Antonio → Sara`):
   - Amigos de `Paco`: `{Javier}`.
   - Amigos de `Javier`: `{Paco, Antonio}`.
3. **Resultado (unión):** `{Javier, Paco, Antonio}` — o `{Antonio}` si queremos solo amigos que no sean ya accionistas. Fíjate en que `Sara` **no** entra porque es amiga de `Antonio`, que es amigo a distancia 2 (no accionista).

**2. Segunda consulta práctica sobre el mismo grafo:** *«¿Qué profesores imparten asignaturas de `2º curso` en las que está matriculado algún amigo de `Antonio`?»*

1. Nodo de partida: `Antonio`.
2. Seguimos `amigo` hacia `Javier` (y si la arista `Antonio → Sara` se incluye, `Sara` no tiene matrículas).
3. Desde `Javier`, seguimos `matriculado` → **`{BB.DD., SS.OO.}`**.
4. Filtramos las que tienen relación `curso` → `2º curso` → ambas cumplen (`BB.DD.` y `SS.OO.`).
5. Seguimos `profesor` → **`{Belén, Darío, Albizu}`**.

En un modelo relacional esta consulta encadenaría al menos 5 tablas y varios `JOIN`; en un grafo se resuelve siguiendo referencias directas en memoria/disco desde el nodo de partida.
:::

## 4. Mecanismos de distribución {#distribucion}

Para escalar una base de datos existen dos vías (p. 36): **escalabilidad vertical** (aumentar capacidad de un servidor) y **escalabilidad horizontal** (añadir más servidores formando un **clúster**). Distribuir datos aporta mayor **rendimiento** y **disponibilidad**, a cambio de mayor **complejidad**. [Ver diapositivas 35–41](Repositorios%20-%20NoSQL.pdf#page=35).

### 4.1. Alternativas de distribución

| Estrategia | Cómo funciona | Ventajas | Riesgos / limitaciones |
| --- | --- | --- | --- |
| **Servidor único** (p. 37) | No distribuir los datos | Opción **más sencilla**; mejor opción **si se puede** (también en NoSQL por modelo de datos) | Límite de escalabilidad vertical y punto único de fallo |
| **Fragmentación (*sharding*)** (p. 38) | Repartir fragmentos de datos entre servidores; cada servidor gestiona lectura y escritura de su fragmento | **Equilibrio de carga**; ideal para **agregados** (todo el agregado en el mismo nodo); también se hacía «a mano» (`clienteEspaña`, `clienteExtranjero`) | **No mejora la robustez (*resilience*)**: si cae un servidor, se pierde acceso a su fragmento |
| **Replicación Maestro-Esclavo** (p. 39) | Un **maestro** autoritativo gestiona las actualizaciones y las retransmite a los **esclavos** que repiten los datos | **Escalabilidad y robustez en lecturas** | Escrituras concentradas en el maestro; **inconsistencias** por actualizaciones pendientes |
| **Replicación entre iguales (*peer-to-peer*)** (p. 40) | Sin maestro; **todas las réplicas son equivalentes** y aceptan escrituras, coordinándose para sincronizar | **Mayor robustez** (no hay maestro único) | **Escrituras conflictivas** al mismo dato en distintos nodos (esperar sincronización o resolver en la aplicación) |

### 4.2. Combinación: fragmentación + replicación (p. 41)

En la práctica se combinan ambas técnicas introduciendo el **factor de replicación** (número de nodos en los que está repetido cada fragmento).

- **Ejemplo original del PDF (p. 41):** fragmentación con replicación maestro-esclavo con **7 fragmentos** y **factor de replicación 3**:
  - Total de nodos servidores: \(7 \times 3 = 21\) nodos.
  - Cada fragmento tiene un maestro → **7 nodos maestros** (y 14 esclavos).
- Los almacenes en columnas suelen usar **fragmentación + replicación entre iguales (P2P)**.

::: aviso Errata menor en el PDF (p. 41)
En la [página 41](Repositorios%20-%20NoSQL.pdf#page=41) se lee `7 nodos maesto` (falta la `r` en *maestros*).
:::

::: ejemplo Ejemplo didáctico · Dimensionamiento y simulación de fallo de 1 nodo
Supón una tienda europea con **4 fragmentos** (por región: Norte, Sur, Este, Oeste) y **factor de replicación 3**:

- **Total de nodos:** \(4 \times 3 = 12\) nodos.
- **Comparativa ante la caída del servidor `S1` (que guarda el fragmento `Norte`):**

| Topología | ¿Qué pasa con las lecturas de `Norte`? | ¿Qué pasa con las escrituras de `Norte`? |
| --- | --- | --- |
| **Solo *sharding*** (4 nodos, sin réplicas) | **Caídas** hasta recuperar `S1` | **Caídas** hasta recuperar `S1` |
| ***Sharding* + Maestro-Esclavo** (12 nodos; 4 maestros) | **Siguen funcionando** (2 esclavos de `Norte` vivos) | Si `S1` era esclavo, siguen; si era **maestro**, hay que esperar a promover uno nuevo (manual o automático) |
| ***Sharding* + *Peer-to-Peer*** (12 nodos; sin maestro) | **Siguen funcionando** en los otros 2 nodos de `Norte` | **Siguen funcionando** en los otros 2 nodos (vigilando posibles conflictos si se reconecta con datos pendientes) |
:::

## 5. Mecanismos de gestión de consistencia {#consistencia}

Distribuir y replicar obliga a elegir qué garantías ofrecer cuando varios usuarios leen o escriben a la vez o cuando hay retrasos o fallos de red. [Ver diapositivas 42–61](Repositorios%20-%20NoSQL.pdf#page=42).

### 5.1. Consistencia fuerte vs eventual y conflictos básicos (p. 43–49)

- **Consistencia fuerte (p. 43):** los datos son siempre correctos. Típica de sistemas relacionales; más sencilla y segura, pero genera problemas de rendimiento y coordinación en clúster.
- **Consistencia eventual (p. 43, 47):** se permite una **ventana de inconsistencia** durante la cual se puede leer un **dato desactualizado (*stale data*)**, pero pasado un tiempo todos los nodos convergen al mismo valor.
- **Conflicto escritura-escritura (*write-write*, p. 44):** dos profesores actualizan la nota de un alumno con valores distintos. Sin control de concurrencia gana uno (**actualización perdida** / escritura inconsistente). El resultado correcto equivale a una ejecución en serie. El problema se agrava con la replicación.
- **Control de consistencia (p. 45):**
  - **Técnicas pesimistas:** evitan el conflicto antes de que ocurra (p. ej. **bloqueos / *locks***).
  - **Técnicas optimistas:** permiten ejecutar, **detectan** el conflicto (actualización condicional, versionado) y **recuperan/reconcilian** versiones (a veces manualmente según el dominio).
  - Compromiso fundamental: **seguridad (*safety*, datos correctos) vs viveza (*liveness*, tiempo de respuesta)**.
- **Conflicto lectura-escritura (*read-write*, p. 46):** un profesor calcula la nota a partir de los trabajos mientras otro sigue añadiendo trabajos, y el alumno lee su nota entre medias (**lectura inconsistente**). En SGBDR lo cubren las transacciones; en BD de agregados hay atomicidad dentro de un agregado, pero puede haber lecturas inconsistentes al actualizar **varios agregados distintos** durante la ventana de inconsistencia (red/latencia).
- **Gestión dependiente del dominio (p. 48):** un *tweet* que tarda unos minutos en aparecer en todos los nodos suele ser aceptable; una doble reserva bancaria no. Conceptos clave:
  - **Leer tus escrituras (*read-your-writes*):** garantiza que un usuario ve lo que él mismo acaba de escribir. Lo contrario es una **escritura fantasma (*phantom write*)**.
  - **Consistencia de sesión:** *read-your-writes* garantizada durante la sesión del usuario, p. ej. con **sesión pegajosa (*sticky session*)** al mismo servidor. *(Matiz crítico del PDF: ¿y si las escrituras van al maestro y la sesión lee de un esclavo?)*
  - **Marcas de versión (*version stamps*):** detectan conflictos y versiones obsoletas.
- **Relajación de la consistencia (p. 49):** a menudo se intercambia consistencia fuerte por rendimiento, usando niveles de aislamiento más relajados o evitando transacciones «largas» que involucren elementos remotos.

::: aviso Errata menor en el PDF (p. 47)
En la [página 47](Repositorios%20-%20NoSQL.pdf#page=47) aparece escrito `odas las réplicas` en lugar de *todas las réplicas*.
:::

::: ejemplo Ejemplo didáctico · Conflicto *write-write* con bloqueo pesimista vs marca de versión (optimista)
Partimos del alumno `Ana` con `{nota: 6.0, version: 4}` (p. 44, 45 y 61). Dos profesores (`P1` y `P2`) la editan simultáneamente:

**1. Sin control (actualización perdida):**
- `t1`: `P1` lee `nota=6.0`; `P2` lee `nota=6.0`.
- `t2`: `P1` suma `+1.0` y escribe `nota=7.0`.
- `t3`: `P2` suma `+0.5` y escribe `nota=6.5` → **se pierde** el `+1.0` de `P1`.

**2. Control pesimista (bloqueo / *lock*):**
- `t1`: `P1` adquiere un *lock* exclusivo sobre `Ana`, lee `6.0`, escribe `7.0` y libera.
- `t2`: `P2` espera bloqueado, lee `7.0`, escribe `7.5` y libera. (**Seguridad** garantizada; menor **viveza**.)

**3. Control optimista con marca de versión (*version stamp*, p. 61):**
- `t1`: `P1` lee `{nota: 6.0, version: 4}` y `P2` lee `{nota: 6.0, version: 4}`.
- `t2`: `P1` ejecuta actualización condicional: `SI version == 4 ENTONCES guardar(nota=7.0, version=5)`. **Éxito** (`version` pasa a `5`).
- `t3`: `P2` intenta: `SI version == 4 ENTONCES guardar(nota=6.5, version=5)`. **Falla: conflicto detectado** (la versión actual es `5 ≠ 4`).
- `t4`: La aplicación relee `{nota: 7.0, version: 5}`, reaplica `+0.5` (o pide reconciliación manual) y guarda `{nota: 7.5, version: 6}`.
:::

::: ejemplo Ejemplo didáctico · *Sticky session* y el problema de las escrituras al maestro (p. 48)
Imagina un usuario editando su perfil en una arquitectura **Maestro-Esclavo**:

1. La sesión del usuario está pegada (*sticky session*) al esclavo `E1` para todas sus lecturas.
2. El usuario cambia su ciudad a `"Oviedo"` → la **escritura va al Maestro `M`**, que confirma `OK`.
3. Medio segundo después, el navegador recarga el perfil → la **lectura va a `E1`**, que todavía no ha recibido la replicación → el usuario ve `"Gijón"` (**escritura fantasma / *phantom write***).

**Dos soluciones habituales:**
- **Enrutar temporalmente** las lecturas de ese usuario al maestro `M` tras una escritura (hasta que pase la ventana de replicación).
- **Usar marca de versión:** `M` devuelve `version = 12` al confirmar; si `E1` solo tiene `version = 11`, la lectura espera a que `E1` alcance `>= 12` o consulta directamente a `M`.
:::

### 5.2. Teorema CAP, ACID vs BASE y PACELC (p. 50–58)

El **Teorema CAP** (Eric Brewer, 2000; demostrado bajo ciertas condiciones, p. 50) establece que un sistema distribuido solo puede garantizar **dos** de estas tres propiedades a la vez:

- **C — Consistencia:** respuestas «correctas» (actualizadas) a los clientes.
- **A — DisponibilidAd:** si el cliente accede al nodo, este contesta a lecturas/escrituras.
- **P — Tolerancia a Partición:** aunque un fallo de red divida el clúster, sigue respondiendo a los clientes.

![Partición de red P1 y P2 en un clúster de 5 nodos](figuras/pagina-051-particion-red-cluster.png)

*Figura 12. Clúster dividido por un fallo de red en dos particiones: `P1` (`N1`, `N2`, `N3`) y `P2` (`N4`, `N5`) (página real 51). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=51).*

![Triángulo CAP con ejemplos de motores](figuras/pagina-052-triangulo-cap.png)

*Figura 13. Espacio de compromiso CAP: `CA` (RDBMS típico), `CP` (MongoDB, HBase) y `AP` (Cassandra, Riak) (página real 52). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=52).*

#### Recorrido de alternativas arquitectónicas CAP (ejemplo del hotel, p. 53–55)

Un servidor único es **CA** (no puede particionarse). En un clúster donde puede ocurrir una partición entre dos nodos replicados `N1` y `N2` que gestionan reservas de un hotel:

1. **Escoger C sobre A (CP):** una reserva en `N1` debe comunicarse a `N2` antes de confirmarla (serialización de escrituras). Si se corta la red, **no hay disponibilidad** (ninguno confirma).
2. **Mejorar A con maestro por hotel:** `N1` es el maestro para ese hotel y recibe las escrituras. Si hay partición, los clientes conectados a **`N1` sí reservan**, pero los conectados a **`N2` no pueden** (fallo parcial de disponibilidad).
3. **Escoger A sobre C (AP):** permitir reservas en ambas particiones durante el corte y **gestionar escrituras inconsistentes** después (p. ej., **resolución «manual» de *overbooking*** si ambos nodos vendieron la misma habitación).

::: aviso Errata y diapositiva duplicada en el PDF (p. 52–54)
- En el centro del triángulo manuscrito de la [página 52](Repositorios%20-%20NoSQL.pdf#page=52) aparece `escoje` en lugar de *escoge*.
- Las diapositivas **[página 53](Repositorios%20-%20NoSQL.pdf#page=53) y [página 54](Repositorios%20-%20NoSQL.pdf#page=54) son exactamente idénticas** (contenido duplicado al exportar).
:::

#### ACID vs BASE y de CAP a PACELC (p. 56–57)

| ACID tradicional (SGBDR) | BASE (NoSQL) |
| --- | --- |
| **A**tomicidad | **B**asically **A**vailable (básicamente disponible) |
| **C**onsistencia | **S**oft state (estado blando / cambiante) |
| **I**slamiento (*aIslamiento*) | **E**ventual Consistency (consistencia eventual) |
| **D**urabilidad | *No es una disyuntiva binaria: se elige un punto en un **espectro*** |

En 2012, **Daniel Abadi** propone **PACELC** como una formulación mejor que CAP (p. 57): la disponibilidad en realidad es la **latencia máxima** que toleramos antes de declarar un dato no disponible, y la consistencia exige comunicar nodos (lo que **aumenta la latencia**).

> **PACELC:** Si hay una **(P)**artición, ¿cuál es el compromiso entre disponibilid**(A)**d y **(C)**onsistencia? **(E)**n otro caso (funcionamiento normal sin partición), ¿cuál es el compromiso entre **(L)**atencia y **(C)**onsistencia?

#### Relajación de la durabilidad (p. 58)

A veces también se intercambia **durabilidad** por rendimiento, aceptando pérdida de modificaciones recientes ante caídas:

- **BD en memoria** que se vuelcan periódicamente a disco.
- **Sesiones de usuario** guardadas solo en memoria.
- **Replicación asíncrona:** escritura confirmada en el maestro antes de propagarla a los esclavos (si el maestro cae antes de propagar, se pierde). Mejorarla esperando a varios esclavos aumenta la **latencia**.

::: ejemplo Ejemplo didáctico · Clasificación PACELC de 3 casos reales
| Sistema | En caso de partición (`P`) | En operación normal (`E`) | Clasificación |
| --- | --- | --- | --- |
| **Transferencias bancarias** | Se bloquea para impedir doble gasto (**C**) | Espera confirmación síncrona de réplicas (**C**) | **PC/EC** |
| **Carrito de la compra / red social** | Acepta cambios locales y reconcilia luego (**A**) | Responde rápido sin esperar a todas las réplicas (**L**) | **PA/EL** |
| **Stock de tienda con reservas** | Rechaza ventas si no coordina con maestro (**C**) | Lectura/escritura rápida relajando propagación a esclavos (**L**) | **PC/EL** |
:::

### 5.3. Quorums y marcas de versión (p. 59–61)

En sistemas replicados (especialmente replicación **P2P**), el nivel de consistencia se ajusta con **quorums** (p. 59–60), donde:

- \(N\): factor de replicación (número total de copias del dato).
- \(W\): número de nodos que participan en la escritura (*write quorum*).
- \(R\): número de nodos contactados en la lectura (*read quorum*).

Para garantizar que gana la escritura que alcanza la mayoría (**quorum de escritura**) se exige:

\(W > \frac{N}{2}\)

Para garantizar una **lectura consistente fuerte** (asegurarse de leer al menos una copia que participó en la última escritura) se exige:

\(R + W > N\)

> **Matiz clave del PDF (p. 60):** se puede lograr **lectura consistente fuerte** (\(R + W > N\)) incluso sin quorum de escritura. Por ejemplo, con \(N = 3\) y \(W = 1\), basta leer con \(R = 3\) (preguntar a todos los nodos, porque puede detectarse un conflicto de escritura). Además, en replicación P2P, `R`, `W` y `N` son **configurables por operación**.

Las **marcas de versión (*version stamps*, p. 61)** añaden un sello actualizado en cada modificación (contador, GUID, hash, marca de tiempo o combinaciones) para detectar conflictos de concurrencia al actualizar.

::: ejemplo Ejemplo didáctico · Ejercicios prácticos de configuración de Quorums
| Factor \(N\) | Objetivo operativo | Elección \((W, R)\) | ¿\(W > N/2\)? | ¿\(R + W > N\)? | Interpretación |
| --- | --- | --- | --- | --- | --- |
| **3** *(PDF p. 60)* | Equilibrado con escritura y lectura fuertes | \(W = 2, R = 2\) | Sí (\(2 > 1{,}5\)) | Sí (\(4 > 3\)) | Tolera caída de 1 nodo en L y E |
| **3** *(PDF p. 60)* | Escritura ultra rápida, lectura fuerte | \(W = 1, R = 3\) | No (\(1 \le 1{,}5\)) | Sí (\(4 > 3\)) | Hay que leer los 3 nodos; detecta conflictos |
| **5** | Lectura muy rápida, escritura fuerte | \(W = 5, R = 1\) | Sí (\(5 > 2{,}5\)) | Sí (\(6 > 5\)) | Escribir falla si cae 1 nodo |
| **5** | Equilibrado tolerando caída de 2 nodos | \(W = 3, R = 3\) | Sí (\(3 > 2{,}5\)) | Sí (\(6 > 5\)) | Máxima resiliencia con consistencia fuerte |
| **7** | Priorizar disponibilidad / baja latencia (eventual) | \(W = 2, R = 2\) | No | No (\(4 \le 7\)) | Posible **dato desactualizado (*stale data*)** |
:::

## 6. Patrón Map / Reduce {#map-reduce}

**Map/Reduce** (p. 62–68) es un patrón de **paralelización de computación en clúster** pensado para procesar grandes volúmenes de agregados distribuidos. [Ver diapositivas 62–68](Repositorios%20-%20NoSQL.pdf#page=62).

::: proceso
Lectura datos (agregados) → Map (extraer clave-valor, paralelizable) → Repartir y ordenar (shuffle & sort) → Reduce (agregar/resumir por clave, paralelizable) → Recolectar resultados
:::

- **Tareas `Map` (p. 63):** leen datos de un agregado y generan listas de pares `(clave, valor)`. Se ejecutan **en paralelo en el propio nodo donde reside el agregado** (llevando el cálculo a los datos).
- **Tareas `Reduce` (p. 63):** toman todos los valores pertenecientes a la **misma clave** y los reducen a un único valor. Son **paralizables por valor de clave**.
- Los trabajos Map/Reduce son **combinables en cadenas** (la salida de un Map/Reduce alimenta al siguiente).

### 6.1. Ejemplo 1 del PDF: gasto y unidades acumuladas por producto (p. 64–65)

Objetivo: calcular el **gasto** y el **número de unidades total acumulado** para cada producto a través de todos los pedidos.

![Ejemplo de tarea Map sobre el pedido 66](figuras/pagina-064-ejemplo-map.png)

*Figura 14. Tarea `Map` aplicada a un pedido: emite `(tuerca, {precio: 20, nud: 2})` y `(llave, {precio: 7, nud: 1})` (página real 64). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=64).*

![Ejemplo de tarea Reduce agrupando la clave tuerca](figuras/pagina-065-ejemplo-reduce.png)

*Figura 15. Tarea `Reduce` agrupando los valores emitidos para la clave `tuerca` (página real 65). [Ver figura en el PDF](Repositorios%20-%20NoSQL.pdf#page=65).*

::: aviso Errata aritmética detectada en el PDF original (p. 65)
En el diagrama manuscrito de la [página 65](Repositorios%20-%20NoSQL.pdf#page=65), los tres valores de entrada para `tuerca` son `{precio: 20, nud: 2}`, `{precio: 18, nud: 2}` y `{precio: 33, nud: 3}`. La suma de unidades es correcta (`2 + 2 + 3 = 7`), pero la suma real de importes es **`20 + 18 + 33 = 71`**, mientras que en la imagen figura escrito `precio: 51`.
:::

### 6.2. Ejemplo 2 del PDF: clásico *WordCount* (p. 67–68)

Cuenta el número de apariciones de cada palabra en un conjunto de textos:

```text title="Pseudocódigo WordCount (transcripción literal)" origen="diapositiva 68"
Map(in: texto) {
  for each palabra in texto
    emitResult(palabra, "1");
}

Reduce(in: palabraClave, Iterator contadorPalabra) {
  int frecuencia := 0;
  for each contador in contadorPalabra
    frecuencia := frecuencia + contadorPalabra;
  return frecuencia;
}
```

::: aviso Errata detectada en el pseudocódigo original (p. 68)
En la función `Reduce` de la [página 68](Repositorios%20-%20NoSQL.pdf#page=68), la línea `frecuencia := frecuencia + contadorPalabra;` suma por error el **iterador** (`contadorPalabra`) en lugar del elemento actual del bucle (`contador`). Además, `Map` emite `"1"` como cadena de texto en vez de un entero `1`.
:::

::: ejemplo Ejemplo didáctico · Traza completa de pedidos + *WordCount* corregido
**1. Traza paso a paso de pedidos (con el importe corregido de p. 65):**

- **Entrada (3 nodos):**
  - `Nodo A` (`Ped-66`): `tuerca (2 × 10 = 20)`, `llave (1 × 7 = 7)`.
  - `Nodo B` (`Ped-67`): `tuerca (2 × 9 = 18)`, `clavo (5 × 1 = 5)`.
  - `Nodo C` (`Ped-68`): `tuerca (3 × 11 = 33)`, `llave (2 × 7 = 14)`.
- **Salida de `Map` (en paralelo en cada nodo):**
  - `A`: `("tuerca", {precio: 20, nud: 2})`, `("llave", {precio: 7, nud: 1})`
  - `B`: `("tuerca", {precio: 18, nud: 2})`, `("clavo", {precio: 5, nud: 5})`
  - `C`: `("tuerca", {precio: 33, nud: 3})`, `("llave", {precio: 14, nud: 2})`
- **Reparto y ordenación (*shuffle & sort*):**
  - `"clavo"` → `[{precio: 5, nud: 5}]`
  - `"llave"` → `[{precio: 7, nud: 1}, {precio: 14, nud: 2}]`
  - `"tuerca"` → `[{precio: 20, nud: 2}, {precio: 18, nud: 2}, {precio: 33, nud: 3}]`
- **Salida de `Reduce` (en paralelo por clave):**
  - `"clavo"` → `{precio: 5, nud: 5}`
  - `"llave"` → `{precio: 21, nud: 3}`
  - `"tuerca"` → `{precio: 71, nud: 7}` *(corregido respecto al `51` de la figura original)*

**2. Pseudocódigo corregido de *WordCount* y traza rápida:**

```text title="WordCount corregido" origen="ejemplo didáctico"
Map(in: texto) {
  for each palabra in texto
    emitResult(palabra, 1);
}

Reduce(in: palabraClave, Iterator contadorPalabra) {
  int frecuencia := 0;
  for each contador in contadorPalabra
    frecuencia := frecuencia + contador;
  return (palabraClave, frecuencia);
}
```

Con dos documentos (`D1 = "hola nosql"`, `D2 = "nosql escala hola"`):
1. `Map(D1)` emite `("hola", 1), ("nosql", 1)`; `Map(D2)` emite `("nosql", 1), ("escala", 1), ("hola", 1)`.
2. *Shuffle & sort* agrupa: `"escala": [1]`, `"hola": [1, 1]`, `"nosql": [1, 1]`.
3. `Reduce` devuelve: `("escala", 1)`, `("hola", 2)`, `("nosql", 2)`.
:::

::: ejemplo Ejemplo didáctico · Encadenamiento de dos etapas Map/Reduce (p. 63)
Los trabajos Map/Reduce se pueden encadenar para análisis en varios pasos. Supón que queremos saber **cuántos clientes hay en cada tramo de gasto** (`"bajo" < 50`, `"medio" 50–199`, `"alto" >= 200`):

- **Etapa 1 (gasto total por cliente):**
  - `Map1(pedido)` → emite `(id-cli, totalPedido)`.
  - `Reduce1(id-cli, totales)` → devuelve `(id-cli, suma(totales))`.
- **Etapa 2 (conteo de clientes por tramo):**
  - `Map2(id-cli, gastoTotal)` → clasifica y emite `(tramo, 1)`.
  - `Reduce2(tramo, unos)` → devuelve `(tramo, suma(unos))`.

La salida final podría ser `("bajo", 120), ("medio", 45), ("alto", 9)`.
:::

## Síntesis, cobertura y referencias {#sintesis}

| Tema | Claves para recordar |
| --- | --- |
| **Motivación y NoSQL** | Persistencia políglota; NoSQL ≠ bala de plata; orientación a procesos y clústeres |
| **Agregados** | Unidad de persistencia, atomicidad y distribución; denormalización; vistas materializadas (*eager*, *lazy*, *batch*) |
| **4 modelos** | Clave-valor (opaco), Documental (visible, JSON), Columnas (2 niveles/familias), Grafo (ACID, relaciones complejas) |
| **Distribución** | Servidor único (si se puede), *sharding* (no da resiliencia), maestro-esclavo, *peer-to-peer*, factor de replicación |
| **Consistencia** | Fuerte vs eventual; *write-write*, *read-write*; pesimista vs optimista (*safety* vs *liveness*); *read-your-writes*; marcas de versión |
| **CAP / PACELC / Quorums** | CAP (2 de 3); ACID vs BASE (espectro); PACELC (P→A/C, E→L/C); \(W > N/2\) y \(R + W > N\) |
| **Map/Reduce** | `Map` local al agregado → *shuffle & sort* → `Reduce` por clave; encadenable |

### Comprobación de cobertura

- **Páginas analizadas:** 1–68 de [Repositorios - NoSQL.pdf](Repositorios%20-%20NoSQL.pdf).
- **Apartados cubiertos:** introducción y persistencia políglota (p. 1–10), agregados y 3 modelos (p. 11–30), grafos (p. 31–34), distribución (p. 35–41), consistencia, CAP, PACELC, quorums y marcas de versión (p. 42–61), Map/Reduce (p. 62–68).
- **Figuras extraídas (`figuras/`):** 15 imágenes originales (p. 2, 13, 14, 15, 16, 18, 19, 22, 24, 26, 33, 51, 52, 64, 65).
- **Ejemplos:** transcripción de JSON y pseudocódigo originales + ejemplos didácticos completos de persistencia políglota, SQL vs NoSQL, comparación de los 3 modelos agregados, decisiones de modelado, esquema implícito, consultas sobre grafo, dimensionamiento de clúster, *write-write* con *version stamps*, *sticky session*, PACELC, quorums y trazas Map/Reduce.
- **Erratas y duplicaciones del PDF registradas:** p. 14 (`idped = 1` en vez de `66`), p. 17 y p. 20 (sintaxis JSON `"ciudad", "Oviedo"` y coma ausente), p. 41 (`maesto`), p. 47 (`odas`), p. 52 (`escoje`), p. 53–54 (diapositiva duplicada), p. 65 (`precio: 51` en lugar de `71`), p. 68 (suma del iterador `contadorPalabra` en `Reduce`).

### Referencias del documento

- PDF original: [Repositorios - NoSQL.pdf](Repositorios%20-%20NoSQL.pdf) ([p. 5](Repositorios%20-%20NoSQL.pdf#page=5) · [p. 12](Repositorios%20-%20NoSQL.pdf#page=12) · [p. 21](Repositorios%20-%20NoSQL.pdf#page=21) · [p. 32](Repositorios%20-%20NoSQL.pdf#page=32) · [p. 36](Repositorios%20-%20NoSQL.pdf#page=36) · [p. 50](Repositorios%20-%20NoSQL.pdf#page=50) · [p. 57](Repositorios%20-%20NoSQL.pdf#page=57) · [p. 60](Repositorios%20-%20NoSQL.pdf#page=60) · [p. 63](Repositorios%20-%20NoSQL.pdf#page=63)).
- Bibliografía citada en p. 3: Sadalage, P. J. & Fowler, M. (2012). *NoSQL Distilled: A Brief Guide to the Emerging World of Polyglot Persistence*.
- Siguiente unidad del bloque: [Neo4j y Cypher](?u=repositorios-informacion%2Fnosql-neo4j).
