---
asignatura: Repositorios de Información
titulo: Seminarios de Recuperación de información
resumen: Colección de 6 ejercicios prácticos de RI (normalización y vocabulario, matriz documento-término booleana, operaciones algebraicas sobre la matriz, pesos tf/idf e índice invertido, similitud del coseno + Okapi BM25 opcional, y métricas P@k/R@k con curva precisión-exhaustividad).
fuente: Repositorios - Seminarios 2022_23 - Español.pdf
---

# Seminarios de Recuperación de información

Esta unidad reúne los **6 ejercicios de seminario** propuestos por Daniel Gayo Avello sobre la colección de 5 descripciones de pizzas (`d1`–`d5`) y un ejercicio de evaluación con métricas `P@k` y `R@k`. Cada apartado transcribe el **enunciado original** del PDF y ofrece debajo una **resolución didáctica paso a paso** plegable, verificada numéricamente.

[Abrir el documento original](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf).

::: cifras
7 | diapositivas originales
6 | ejercicios propuestos (+1 opcional de Okapi BM25)
5 | documentos en la colección de pizzas (d1–d5)
1 | figura original extraída (p. 6)
:::

## Contenido {#contenido}

- [Colección de referencia (p. 2)](#coleccion)
- [Ejercicio 1 · Normalización y vocabulario (p. 2)](#ejercicio-1)
- [Ejercicio 2 · Matriz documento-término booleana (p. 3)](#ejercicio-2)
- [Ejercicio 3 · Operaciones sobre la matriz booleana (p. 4)](#ejercicio-3)
- [Ejercicio 4 · Pesos tf, idf e índice invertido (p. 5)](#ejercicio-4)
- [Ejercicio 5 · Similitud del coseno y Okapi BM25 opcional (p. 6)](#ejercicio-5)
- [Ejercicio 6 · Precisión, exhaustividad y curva P-R (p. 7)](#ejercicio-6)
- [Síntesis, cobertura y referencias](#sintesis)

## Colección de referencia (p. 2) {#coleccion}

Todos los ejercicios 1–5 trabajan sobre esta misma colección de \(N = 5\) documentos ([ver diapositiva 2](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=2)):

```text title="Colección original de seminarios (p. 2)"
d1 = "La pizza caprichosa es una pizza preparada con tomates,
      mozzarella, champiñones, aceitunas y corazones de alcachofa."
d2 = "La pizza marinera es una pizza preparada con tomate, ajo,
      orégano y aceite de oliva virgen extra."
d3 = "La pizza cuatro quesos es una pizza preparada con tomates,
      y los quesos mozzarella, gorgonzola, stracchino y fontina."
d4 = "La pizza romana es una pizza preparada con tomates,
      mozzarella, anchoas y orégano."
d5 = "La pizza vienesa es una pizza preparada con tomates,
      salchicha alemana, mozzarella, orégano y aceite de oliva
      virgen extra."
```

::: aviso Convención didáctica explícita para reproducir los cálculos
El PDF no fija un *stemmer* concreto ni la base del logaritmo para `idf`. En las resoluciones didácticas siguientes se aplica: (1) paso a minúsculas y eliminación de puntuación, (2) eliminación de palabras vacías españolas evidentes (`la`, `es`, `una`, `con`, `y`, `de`, `los`), (3) estematización transparente (p. ej. `tomate/tomates → tomat`, `aceitunas → aceitun`, `orégano → oregan`), y (4) **`log` en base 10** (`log₁₀`) para `idf` en el Ejercicio 4–5 y **frecuencia bruta `tf`** (número de ocurrencias en el documento). *Explicación didáctica:* cualquier otro *stemmer* o base logarítmica cambia los valores absolutos, pero mantiene idéntico el razonamiento y, en el caso de la base del logaritmo en `tf·idf`, el mismo ranking relativo.
:::

## Ejercicio 1 · Normalización y vocabulario (p. 2) {#ejercicio-1}

> Normalizar los documentos (paso a minúsculas y estematización) y generar el vocabulario para esa colección. ([Ver diapositiva 2](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=2).)

::: solucion Resolución didáctica paso a paso — Ejercicio 1
**Explicación didáctica:** tras pasar a minúsculas, eliminar puntuación y palabras vacías (`la`, `es`, `una`, `con`, `y`, `de`, `los`), y aplicar una estematización consistente:

| Doc | Tokens normalizados (en orden de aparición) | Longitud (`dl`) |
| --- | --- | --- |
| **`d1`** | `pizz`, `caprichos`, `pizz`, `prepar`, `tomat`, `mozzarell`, `champiñon`, `aceitun`, `corazon`, `alcachof` | **10** |
| **`d2`** | `pizz`, `mariner`, `pizz`, `prepar`, `tomat`, `ajo`, `oregan`, `aceit`, `oliv`, `virg`, `extr` | **11** |
| **`d3`** | `pizz`, `cuatr`, `ques`, `pizz`, `prepar`, `tomat`, `ques`, `mozzarell`, `gorgonzol`, `stracchin`, `fontin` | **11** |
| **`d4`** | `pizz`, `roman`, `pizz`, `prepar`, `tomat`, `mozzarell`, `ancho`, `oregan` | **8** |
| **`d5`** | `pizz`, `vienes`, `pizz`, `prepar`, `tomat`, `salchich`, `aleman`, `mozzarell`, `oregan`, `aceit`, `oliv`, `virg`, `extr` | **13** |

*(Obsérvese que `tomate` en `d2` y `tomates` en `d1, d3, d4, d5` colapsan al mismo término `tomat`, y en `d3` aparece `ques` dos veces.)*

**Vocabulario ordenado alfabéticamente (26 términos distintos):**

`aceit`, `aceitun`, `ajo`, `alcachof`, `aleman`, `ancho`, `caprichos`, `champiñon`, `corazon`, `cuatr`, `extr`, `fontin`, `gorgonzol`, `mariner`, `mozzarell`, `oliv`, `oregan`, `pizz`, `prepar`, `ques`, `roman`, `salchich`, `stracchin`, `tomat`, `vienes`, `virg`.

*(Si no se eliminaran palabras vacías, se añadirían `con`, `de`, `es`, `la`, `los`, `una`, `y` — 33 términos en total.)*
:::

## Ejercicio 2 · Matriz documento-término booleana (p. 3) {#ejercicio-2}

> Dada la colección de documentos del Ejercicio 1, construir la matriz documento-término (no el índice invertido) para un modelo booleano (es decir, sin ponderación de términos). ([Ver diapositiva 3](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=3).)

::: solucion Resolución didáctica paso a paso — Ejercicio 2
**Explicación didáctica:** en el modelo booleano cada celda vale **`1`** si el término aparece en el documento (sin importar cuántas veces: por eso `pizz` y `ques` valen `1`, no `2`) y **`0`** en caso contrario.

| Término | `d1` | `d2` | `d3` | `d4` | `d5` |
| --- | :---: | :---: | :---: | :---: | :---: |
| `aceit` | 0 | 1 | 0 | 0 | 1 |
| `aceitun` | 1 | 0 | 0 | 0 | 0 |
| `ajo` | 0 | 1 | 0 | 0 | 0 |
| `alcachof` | 1 | 0 | 0 | 0 | 0 |
| `aleman` | 0 | 0 | 0 | 0 | 1 |
| `ancho` | 0 | 0 | 0 | 1 | 0 |
| `caprichos` | 1 | 0 | 0 | 0 | 0 |
| `champiñon` | 1 | 0 | 0 | 0 | 0 |
| `corazon` | 1 | 0 | 0 | 0 | 0 |
| `cuatr` | 0 | 0 | 1 | 0 | 0 |
| `extr` | 0 | 1 | 0 | 0 | 1 |
| `fontin` | 0 | 0 | 1 | 0 | 0 |
| `gorgonzol` | 0 | 0 | 1 | 0 | 0 |
| `mariner` | 0 | 1 | 0 | 0 | 0 |
| `mozzarell` | 1 | 0 | 1 | 1 | 1 |
| `oliv` | 0 | 1 | 0 | 0 | 1 |
| `oregan` | 0 | 1 | 0 | 1 | 1 |
| `pizz` | 1 | 1 | 1 | 1 | 1 |
| `prepar` | 1 | 1 | 1 | 1 | 1 |
| `ques` | 0 | 0 | 1 | 0 | 0 |
| `roman` | 0 | 0 | 0 | 1 | 0 |
| `salchich` | 0 | 0 | 0 | 0 | 1 |
| `stracchin` | 0 | 0 | 1 | 0 | 0 |
| `tomat` | 1 | 1 | 1 | 1 | 1 |
| `vienes` | 0 | 0 | 0 | 0 | 1 |
| `virg` | 0 | 1 | 0 | 0 | 1 |

*(Nota: en la representación transpuesta «filas = documentos, columnas = términos» cada fila es el vector binario de un documento y cada columna es el vector de incidencia de un término.)*
:::

## Ejercicio 3 · Operaciones sobre la matriz booleana (p. 4) {#ejercicio-3}

> Dada la matriz obtenida en el Ejercicio 2, resolver las siguientes consultas.
> ¡Atención! No se persigue obtener una lista de resultados sino determinar qué operaciones se deberían realizar sobre la matriz para obtener esa lista.
>
> - `q1 = mozzarella AND tomates`
> - `q2 = aceitunas OR champiñones`
> - `q3 = mozzarella AND tomates AND NOT champiñones`
>
> ([Ver diapositiva 4](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=4).)

::: solucion Resolución didáctica paso a paso — Ejercicio 3
**Explicación didáctica:** primero se normalizan los términos de cada consulta con las mismas reglas del Ejercicio 1 (`mozzarella → mozzarell`, `tomates → tomat`, `aceitunas → aceitun`, `champiñones → champiñon`). Después se extraen sus **vectores de incidencia** (orden `[d1, d2, d3, d4, d5]`) de la matriz y se aplican operaciones lógicas **bit a bit** (AND, OR, NOT):

- **`v(mozzarell)`** = `[1, 0, 1, 1, 1]`
- **`v(tomat)`**     = `[1, 1, 1, 1, 1]`
- **`v(aceitun)`**   = `[1, 0, 0, 0, 0]`
- **`v(champiñon)`** = `[1, 0, 0, 0, 0]`

1. **`q1 = mozzarell AND tomat`** — operación **`AND` bit a bit** entre los vectores de `mozzarell` y `tomat`:
   - `[1, 0, 1, 1, 1] AND [1, 1, 1, 1, 1] = [1, 0, 1, 1, 1]`
   - Se devuelven los documentos en las posiciones con `1` → **`{d1, d3, d4, d5}`**.

2. **`q2 = aceitun OR champiñon`** — operación **`OR` bit a bit** entre los vectores de `aceitun` y `champiñon`:
   - `[1, 0, 0, 0, 0] OR [1, 0, 0, 0, 0] = [1, 0, 0, 0, 0]`
   - Se devuelven los documentos en las posiciones con `1` → **`{d1}`**.

3. **`q3 = mozzarell AND tomat AND NOT champiñon`** — primero **`NOT` bit a bit** sobre `champiñon`, después **`AND` bit a bit** con `mozzarell` y `tomat`:
   - `NOT [1, 0, 0, 0, 0] = [0, 1, 1, 1, 1]`
   - `[1, 0, 1, 1, 1] AND [1, 1, 1, 1, 1] AND [0, 1, 1, 1, 1] = [0, 0, 1, 1, 1]`
   - Se devuelven los documentos en las posiciones con `1` → **`{d3, d4, d5}`**.
:::

## Ejercicio 4 · Pesos tf, idf e índice invertido (p. 5) {#ejercicio-4}

> Dada la colección del ejercicio 1, calcule el peso **`tf`** (para cada término de cada documento) y el peso **`idf`** (para cada término de la colección).
> Generar un **índice/archivo invertido** para esa colección que almacene esos pesos.
>
> \(idf(t, D) = log \frac{N}{∣{d ∈ D : t ∈ d}∣}\)
>
> ([Ver diapositiva 5](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=5).)

::: solucion Resolución didáctica paso a paso — Ejercicio 4
**Explicación didáctica:** usando `N = 5`, **`tf` bruto** (conteo de apariciones en cada documento) e **`idf(t, D) = log₁₀(5 / df(t))`**, donde `df(t) = ∣{d ∈ D : t ∈ d}∣`:

- Si `df = 1`: `log₁₀(5 / 1) = 0,6990`
- Si `df = 2`: `log₁₀(5 / 2) = 0,3979`
- Si `df = 3`: `log₁₀(5 / 3) = 0,2218`
- Si `df = 4`: `log₁₀(5 / 4) = 0,0969`
- Si `df = 5`: `log₁₀(5 / 5) = 0,0000` (el término está en todos los documentos → no discrimina).

**Índice invertido resultante (diccionario `término : idf → lista de postings doc:tf`):**

| Término | `df` | `idf` (`log₁₀`) | Lista de *postings* (`doc:tf`) |
| --- | :---: | :---: | --- |
| `aceit` | 2 | `0,3979` | `d2:1`, `d5:1` |
| `aceitun` | 1 | `0,6990` | `d1:1` |
| `ajo` | 1 | `0,6990` | `d2:1` |
| `alcachof` | 1 | `0,6990` | `d1:1` |
| `aleman` | 1 | `0,6990` | `d5:1` |
| `ancho` | 1 | `0,6990` | `d4:1` |
| `caprichos` | 1 | `0,6990` | `d1:1` |
| `champiñon` | 1 | `0,6990` | `d1:1` |
| `corazon` | 1 | `0,6990` | `d1:1` |
| `cuatr` | 1 | `0,6990` | `d3:1` |
| `extr` | 2 | `0,3979` | `d2:1`, `d5:1` |
| `fontin` | 1 | `0,6990` | `d3:1` |
| `gorgonzol` | 1 | `0,6990` | `d3:1` |
| `mariner` | 1 | `0,6990` | `d2:1` |
| `mozzarell` | 4 | `0,0969` | `d1:1`, `d3:1`, `d4:1`, `d5:1` |
| `oliv` | 2 | `0,3979` | `d2:1`, `d5:1` |
| `oregan` | 3 | `0,2218` | `d2:1`, `d4:1`, `d5:1` |
| `pizz` | 5 | `0,0000` | `d1:2`, `d2:2`, `d3:2`, `d4:2`, `d5:2` |
| `prepar` | 5 | `0,0000` | `d1:1`, `d2:1`, `d3:1`, `d4:1`, `d5:1` |
| `ques` | 1 | `0,6990` | `d3:2` |
| `roman` | 1 | `0,6990` | `d4:1` |
| `salchich` | 1 | `0,6990` | `d5:1` |
| `stracchin` | 1 | `0,6990` | `d3:1` |
| `tomat` | 5 | `0,0000` | `d1:1`, `d2:1`, `d3:1`, `d4:1`, `d5:1` |
| `vienes` | 1 | `0,6990` | `d5:1` |
| `virg` | 2 | `0,3979` | `d2:1`, `d5:1` |

*(Nota: si se prefiere usar logaritmo natural `ln`, basta multiplicar cada `idf` por `ln(10) ≈ 2,3026`; las proporciones y el ranking final del coseno no varían.)*
:::

## Ejercicio 5 · Similitud del coseno y Okapi BM25 opcional (p. 6) {#ejercicio-5}

> Dado el índice del Ejercicio 4, calcular la **similitud del coseno** para la consulta **`"aceitunas tomate orégano"`** con cada uno de los documentos.
> `Aᵢ` es el peso `tf·idf` de cada término de la consulta, `Bᵢ` es el peso `tf·idf` de cada término del documento que se compara con la consulta.
>
> **Ejercicio opcional:** en lugar de la similitud del coseno, calcular la puntuación **Okapi BM25** para cada documento en relación con esa misma consulta. ([Ver diapositiva 6](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=6).)

![Fórmula de la similitud del coseno e interpretación geométrica de vectores similares, sin relación y opuestos](figuras/pagina-006-similitud-coseno-angulos.png)

*Figura 1. Fórmula de la similitud del coseno e interpretación geométrica del ángulo entre vectores `A` y `B` (diapositiva 6). [Ver figura en el PDF](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=6).*

::: solucion Resolución didáctica paso a paso — Ejercicio 5 (coseno y BM25 opcional)
**Parte A — Similitud del coseno (`tf` bruto × `idf` con `log₁₀`)**

Consulta normalizada: `q = {aceitun: 1, tomat: 1, oregan: 1}`. Sus pesos `tf·idf` no nulos son:
- `aceitun`: `1 × 0,6990 = 0,6990`
- `tomat`: `1 × 0,0000 = 0,0000`
- `oregan`: `1 × 0,2218 = 0,2218`

Norma de la consulta: \(∣q∣ = √(0,6990^{2} + 0,2218^{2}) = 0,7333\).

| Ranking | Doc | Producto escalar `q · d` | Norma `∣d∣` (sobre todos los términos) | `cos(q, d)` |
| :---: | :---: | :---: | :---: | :---: |
| **1.º** | **`d1`** | `0,6990² = 0,4886` | `1,5659` | **`0,4254`** |
| **2.º** | **`d4`** | `0,2218² = 0,0492` | `1,0177` | **`0,0659`** |
| **3.º** | **`d2`** | `0,2218² = 0,0492` | `1,2883` | **`0,0521`** |
| **4.º** | **`d5`** | `0,2218² = 0,0492` | `1,4689` | **`0,0457`** |
| **5.º** | **`d3`** | `0,0000` | `1,9794` | **`0,0000`** |

**Interpretación:** `d1` lidera con claridad porque es la única pizza con `aceitun` (término de `idf` más alto). `d4`, `d2` y `d5` comparten solo `oregan` (mismo producto escalar), pero se ordenan por su longitud/norma (`d4` es la más corta → mayor similitud). `d3` solo comparte `tomat`, cuyo `idf = 0`, así que su similitud es `0`.

---

**Parte B (opcional) — Okapi BM25 (`k₁ = 1,2`, `b = 0,75`, `avgdl = 10,60`)**

Usando la fórmula de **variante Lucene** (la que emplea `bm25s` por defecto en el laboratorio; evita valores negativos cuando `df > N/2`):

\(idf_{Lucene}(t) = ln(1 + \frac{N − n(t) + 0,5}{n(t) + 0,5})\)

Con `N = 5`, `avgdl = (10 + 11 + 11 + 8 + 13) / 5 = 10,60`:
- `idf(aceitun)` (`n=1`) = `ln(1 + 4,5 / 1,5) = 1,3863`
- `idf(tomat)` (`n=5`) = `ln(1 + 0,5 / 5,5) = 0,0870`
- `idf(oregan)` (`n=3`) = `ln(1 + 2,5 / 3,5) = 0,5390`

| Ranking | Doc (`dl`) | Contribución por término | `BM25(d, q)` (Lucene) |
| :---: | :---: | --- | :---: |
| **1.º** | **`d1` (10)** | `aceitun: 1,4192` + `tomat: 0,0891` | **`1,5082`** |
| **2.º** | **`d4` (8)** | `tomat: 0,0967` + `oregan: 0,5991` | **`0,6958`** |
| **3.º** | **`d2` (11)** | `tomat: 0,0857` + `oregan: 0,5308` | **`0,6165`** |
| **4.º** | **`d5` (13)** | `tomat: 0,0796` + `oregan: 0,4933` | **`0,5729`** |
| **5.º** | **`d3` (11)** | `tomat: 0,0857` | **`0,0857`** |

*(Aviso sobre variantes BM25: con la variante clásica de Robertson sin `+1` —`ln((N − n + 0,5) / (n + 0,5))`— en esta colección diminuta `tomat` (`idf = −2,3979`) y `oregan` (`idf = −0,3365`) salen **negativos**, penalizando a los documentos que sí contienen los términos de la consulta (`d3` acabaría por encima de `d4`, `d2`, `d5`). Por eso en la práctica se usan variantes no negativas como Lucene.)*
:::

## Ejercicio 6 · Precisión, exhaustividad y curva P-R (p. 7) {#ejercicio-6}

> Supongamos una colección de 100 documentos: `d1..d100`.
> Para una consulta `q` los documentos relevantes son:
> `D* = {d2, d13, d43, d65, d89}`
> Para esa consulta, un sistema de RI retorna los siguientes resultados:
> `R = {d2, d13, d42, d65, d66, d88, d95, d43, d14, d89}`
> Dada esa información, calcular la precisión y exhaustividad del sistema a diferentes niveles, p. ej., `P@1`, `R@1`, `P@5`, `R@5`, `P@10`, `R@10`.
> ¿Cómo se dibujaría una curva de precisión vs exhaustividad? ([Ver diapositiva 7](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=7).)

::: solucion Resolución didáctica paso a paso — Ejercicio 6
Hay `∣D*∣ = 5` documentos relevantes totales. Evaluando la lista ordenada `R` posición a posición (`k = 1..10`):

| `k` | Doc | ¿Relevante? | Acumulado (`C`) | `P@k = C / k` | `R@k = C / 5` |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **1** | `d2` | **Sí** | 1 | `1/1 =` **`1,0000`** | `1/5 =` **`0,2000`** |
| **2** | `d13` | Sí | 2 | `2/2 = 1,0000` | `2/5 = 0,4000` |
| **3** | `d42` | No | 2 | `2/3 = 0,6667` | `2/5 = 0,4000` |
| **4** | `d65` | Sí | 3 | `3/4 = 0,7500` | `3/5 = 0,6000` |
| **5** | `d66` | **No** | 3 | `3/5 =` **`0,6000`** | `3/5 =` **`0,6000`** |
| **6** | `d88` | No | 3 | `3/6 = 0,5000` | `3/5 = 0,6000` |
| **7** | `d95` | No | 3 | `3/7 = 0,4286` | `3/5 = 0,6000` |
| **8** | `d43` | Sí | 4 | `4/8 = 0,5000` | `4/5 = 0,8000` |
| **9** | `d14` | No | 4 | `4/9 = 0,4444` | `4/5 = 0,8000` |
| **10** | `d89` | **Sí** | 5 | `5/10 =` **`0,5000`** | `5/5 =` **`1,0000`** |

**Resumen solicitado:**
- `P@1 = 1,00` (100 %), `R@1 = 0,20` (20 %)
- `P@5 = 0,60` (60 %), `R@5 = 0,60` (60 %)
- `P@10 = 0,50` (50 %), `R@10 = 1,00` (100 %)

**Cómo dibujar la curva precisión–exhaustividad:**
1. En el **eje X** se coloca la **Exhaustividad (`R@k`)** y en el **eje Y** la **Precisión (`P@k`)**, ambos de `0` a `1` (o de `0 %` a `100 %`).
2. Se representan los pares `(R@k, P@k)` para cada nivel `k = 1..10`: `(0.2, 1.0)`, `(0.4, 1.0)`, `(0.4, 0.67)`, `(0.6, 0.75)`, `(0.6, 0.60)`, `(0.6, 0.50)`, `(0.6, 0.43)`, `(0.8, 0.50)`, `(0.8, 0.44)`, `(1.0, 0.50)`.
3. Se unen los puntos consecutivos en orden de `k`: se aprecia la típica forma en «diente de sierra» (cae al encontrar documentos no relevantes y sube al recuperar uno relevante).
4. **Explicación didáctica (interpolación opcional):** si se aplica la curva interpolada estándar (tomando la precisión máxima alcanzada en cualquier nivel de exhaustividad `≥ r`), los valores interpolados quedan en `1,00` hasta `R = 0,4`, `0,75` en `R = 0,6` y `0,50` en `R = 0,8` y `1,0`.
:::

## Síntesis, cobertura y referencias {#sintesis}

- **Cobertura:** diapositivas reales **1–7** completas (6 ejercicios + ejercicio opcional de `Okapi BM25`).
- **Figuras originales extraídas (1):** `pagina-006-similitud-coseno-angulos.png` (p. 6).
- **Erratas y aclaraciones detectadas:**
  - En la **diapositiva 7**, el enunciado contiene la errata tipográfica literal *«Para una consulta q el los documentos relevantes son»*.
  - En la **diapositiva 5**, la fórmula de `idf` no especifica base logarítmica; en la resolución se usa `log₁₀` (indicando también el factor de conversión a `ln`).
  - En la **diapositiva 6**, el ejercicio opcional de `Okapi BM25` no fija variante ni parámetros (`k₁`, `b`); se detallan los valores estándar (`k₁ = 1,2`, `b = 0,75`) y se compara el efecto de la variante Lucene frente a la clásica de Robertson en una colección pequeña (`N = 5`).
- **PDF original:** [Repositorios - Seminarios 2022_23 - Español.pdf](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf) ([p. 2](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=2) · [p. 3](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=3) · [p. 4](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=4) · [p. 5](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=5) · [p. 6](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=6) · [p. 7](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf#page=7)).
