---
asignatura: Repositorios de Información
titulo: Recuperación de información — Teoría
resumen: Fundamentos de recuperación de información (RI), terminología y relevancia, RI vs SGBD, historia, preprocesamiento y PLN, búsqueda léxica (archivos invertidos, similitud y TF·IDF), modelos léxicos/densos/dispersos/late-interaction, two-stage retrieval (rerankers, búsqueda híbrida, RAG, GenIR y Agentic IR), evaluación, temas relacionados y guía de dominio.
fuente: Repositorios de Información - Recuperación de información - Teoría 2026_27 - Español - Apuntes.pdf
---

# Recuperación de información — Teoría

Estos apuntes cubren las clases expositivas de **Recuperación de Información (RI)** de la asignatura *Repositorios de Información* (Daniel Gayo Avello, 15 de octubre de 2026): desde el modelo conceptual y las diferencias frente a las bases de datos hasta los modelos léxicos (`TF·IDF`, `BM25`), densos (*embeddings*), dispersos (`SPLADE`) y de interacción tardía (`ColBERT`), la arquitectura *two-stage retrieval* (*rerankers*, búsqueda híbrida, `RAG`, `GenIR` y `Agentic IR`), la evaluación con colecciones estandarizadas y métricas, y los campos afines junto con consideraciones éticas y de sostenibilidad.

[Abrir el documento original](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf).

> **Versión complementaria:** consulta también la [Teoría ultraresumida](?u=repositorios-informacion%2Frecuperacion-informacion-ultraresumida) (122 diapositivas con actividades *Think-Pair-Share*), los [Seminarios](?u=repositorios-informacion%2Frecuperacion-informacion-seminarios) y los [Laboratorios](?u=repositorios-informacion%2Frecuperacion-informacion-laboratorios).

::: cifras
69 | páginas originales (incl. bibliografía p. 64–69)
3 | etapas del modelo conceptual (recolección, indexado, recuperación y ranking)
4 | familias de modelos RI (léxicos, densos, dispersos, late-interaction)
7 | figuras originales extraídas
:::

## Contenido {#contenido}

- [1. Introducción, terminología básica, RI vs SGBD e historia](#introduccion)
- [2. Preprocesamiento de los documentos y PLN](#preprocesamiento)
- [3. Búsqueda léxica y tradicional](#busqueda-lexica)
- [4. Modelos de recuperación de información](#modelos-ri)
- [5. Two-stage retrieval: rerankers, búsqueda híbrida, RAG, GenIR y AIR](#two-stage-retrieval)
- [6. Evaluación en recuperación de información](#evaluacion)
- [7. Temas relacionados, ética y sostenibilidad](#temas-relacionados)
- [8. Qué deberías sacar de estas dos semanas](#niveles-dominio)
- [Síntesis, cobertura y referencias](#sintesis)

## 1. Introducción, terminología básica, RI vs SGBD e historia {#introduccion}

Ante la sobrecarga informativa (web, libros, artículos científicos, noticias y redes sociales), los sistemas de **recuperación de información** (*Information Retrieval*, **RI/IR**) permiten localizar de forma automatizada información relevante en grandes colecciones digitales (p. 4). [Ver páginas 4–17](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=4).

En los buscadores web (Google, Baidu, Bing, Yandex) no se trata solo de RI clásica, sino de **webIR**, ya que explotan los hiperenlaces y señales de comportamiento de los usuarios, además de grafos de conocimiento para responder de forma directa (p. 4–5). Con la llegada de interfaces conversacionales (ChatGPT, Gemini, Copilot), la **generación aumentada por recuperación (`RAG`)** difumina las fronteras entre RI, *Question Answering* (`QA`) y sistemas conversacionales: los usuarios formulan peticiones más complejas y esperan respuestas sintetizadas con contexto acumulado en lugar de una simple lista de documentos (p. 5–6).

### 1.1. Terminología básica (p. 6–9)

| Término | Definición según los apuntes | Matices importantes |
| --- | --- | --- |
| **Recuperación de información (RI)** | Diseño de sistemas automatizados que ayudan a encontrar documentos relevantes para una consulta y los devuelven ordenados por prioridad. | Se centra en ayudar al usuario a satisfacer una necesidad de información. |
| **Documento** | Unidad básica del proceso: el elemento mínimo que el sistema puede retornar como resultado. | Cualquier texto natural (artículo, blog, tuit, correo…), de longitud variable; puede aprovechar estructura interna (título, *abstract*, asunto, remitente). |
| **Colección** | Conjunto de documentos que se consulta (páginas web, correos, artículos de un periódico). | Por simplicidad se supone estática, pero en la práctica es **dinámica** y evoluciona constantemente. |
| **Búsqueda *ad hoc*** | Necesidad puntual en la que el usuario formula una consulta inmediata, no planificada y sin patrón preestablecido. | Escenario típico en RI; contrasta con el uso habitual de un SGBD. |
| **Necesidad de información** | Objetivo informativo concreto que impulsa la búsqueda (verbalizable en texto libre, palabras clave o imágenes). | Kilian et al. (2025): puede haber solicitudes **«disfuncionales»** basadas en malentendidos del usuario sobre la tarea, donde las estrategias clásicas de clarificación fallan. |
| **Consulta (*query*)** | Expresión de la necesidad de información en un lenguaje inteligible para el sistema (y adaptado a sus limitaciones). | Pasa del *keywordese* + booleanos a texto natural cercano a *prompts* (Weller et al., 2024: directrices de criterios de relevancia). |
| **Relevancia** | Relación dinámica, gradual, situacional y dependiente del contexto entre información y usuario (Saracevic, 2017). | Cuatro manifestaciones humanas + dos perspectivas operativas (ver lista inferior). |

**Manifestaciones de la relevancia (p. 8–9):**

- **Temática:** correspondencia entre el tema de la consulta y el contenido.
- **Cognitiva (o pertinencia):** relación con el conocimiento del usuario (novedad o comprensión).
- **Situacional:** utilidad para apoyar una tarea, problema o decisión concreta.
- **Afectiva:** relación con objetivos, emociones o sensación de logro.
- **Perspectiva de sistema / evaluación:** puntuaciones de ordenación asignadas por el sistema y **juicios de relevancia** humanos en colecciones de prueba (*no relevante*, *algo relevante*, *muy relevante*). Salvo las puntuaciones del sistema, toda relevancia depende del juicio humano y del contexto.

*(Nota p. 8: la sintaxis estándar de Google no admite agrupaciones booleanas anidadas completas con paréntesis arbitrarios.)*

### 1.2. Temas y tareas en RI (p. 9)

La RI engloba tareas de alto nivel (respuesta a preguntas, filtrado de documentos, recomendación, extracción de información, análisis de opiniones y sentimientos, búsqueda de expertos) y de bajo nivel (detección de cuasi-duplicados, *clustering*, clasificación, resumen automático). Como áreas de investigación destacan la representación de documentos y consultas, interacción con usuarios, evaluación de efectividad/eficiencia, arquitectura y escalabilidad de buscadores, y búsqueda en dominios especializados, multilingües o multimedia.

### 1.3. Modelo conceptual de RI (p. 10–12)

::: proceso
Documentos → Recolección → Colección → Indexado → Archivo invertido / índice → Recuperación y ranking (con Consulta) → Resultados
:::

![Modelo conceptual de recuperación de información en tres etapas](figuras/pagina-010-modelo-conceptual-ri.png)

*Figura 1. Modelo conceptual de RI: recolección, indexado y recuperación/ranking (página real 10). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=10).*

1. **Recolección:** obtención y almacenamiento de documentos (en el grado se profundiza en *Sistemas de Información para la Web*, mediante *crawlers*; esta asignatura se centra en las dos fases siguientes).
2. **Indexado:** transformación de los textos en bruto en representaciones útiles guardadas en un índice. Implica tres decisiones clave:
   - **Vocabulario:** **vocabulario controlado** (conciso y preciso en dominios especializados, como *ACM Computing Classification System*) frente a **extracción directa del texto** (flexible y habitual en propósito general).
   - **Preservación del contenido:** texto completo (hoy viable por el menor coste de almacenamiento) frente a resúmenes o fragmentos iniciales (enfoque histórico).
   - **Estructura interna y metadatos:** aprovechar capítulos, secciones, títulos, autores, etc., cuando existen, o ignorarlos.
3. **Recuperación y ranking:** el usuario envía una consulta y el sistema usa el índice para devolver los documentos más pertinentes ordenados por puntuación de relevancia.

**Enfoque estándar de propósito general (p. 11):** almacenar contenido completo, extraer el vocabulario del propio texto y, opcionalmente, eliminar palabras vacías, descartar términos de frecuencia muy baja (*hapax legomena* = 1 aparición; *dis/tris/tetrakis legomena* = 2, 3, 4) y aplicar *stemming* o lematización.

### 1.4. Recuperación de información frente a bases de datos (SGBD) (p. 12–14)

| Dimensión | SGBD (relacionales / NoSQL) | Sistemas de RI |
| --- | --- | --- |
| **Estructura de la información** | Datos muy estructurados en tablas y campos con semántica explícita (DNI, teléfono, código postal). NoSQL relaja la estructura, pero sigue exigiendo mucha más que RI. | Documentos textuales poco o nada estructurados; semántica no explícita (aunque los *embeddings* la aproximan mediante proximidad aprendida por contexto). |
| **Consultas** | Lenguajes artificiales, estructurados y precisos (SQL, Cypher); deben estar completamente definidos. | Texto libre en lenguaje natural (palabras clave o descripciones verbosas), refinadas iterativamente en búsqueda *ad hoc*. *(Pueden ofrecer operadores avanzados o APIs estructuradas.)* |
| **Matching** | Coincidencia **exacta**: un registro satisface la condición o no. | Coincidencia **difusa / aproximada**: satisfacción total o parcial. |
| **Ordenación de resultados** | Sin noción inherente de relevancia (`sort` solo si se especifica un campo, fecha, etc.). | Ordenación por relevancia decreciente (`rank`), del más al menos pertinente. *(En motores generativos: respuesta sintetizada idealmente con citas y enlaces.)* |

### 1.5. Historia de la recuperación de información (p. 14–17)

| Década | Hitos clave según los apuntes |
| --- | --- |
| **1940** | **1945:** Vannevar Bush propone el **memex** (*As We May Think*), precursor conceptual del hipervínculo y la navegación no lineal. |
| **1950** | **1950:** Calvin Mooers acuña el término *information retrieval*. **1957–1958:** Hans Peter Luhn introduce la frecuencia de términos para búsqueda y resumen automático. |
| **1960** | **1960:** Maron y Kuhns (indexado probabilístico). **1962:** Cleverdon presenta los estudios **Cranfield** (evaluación sistemática). Salton y equipo desarrollan el sistema **SMART**. |
| **1970** | **1971:** Jardine y van Rijsbergen (*cluster hypothesis*). **1972:** Karen Spärck-Jones propone **IDF**. **1975:** Salton, Wong y Yang formalizan el **modelo de espacio vectorial** (y coseno). **1976:** Robertson y Spärck-Jones (modelos probabilísticos). **1977:** Swanson destaca la naturaleza interactiva de la RI. |
| **1980** | **1980:** Algoritmo de *stemming* de Martin Porter. **1988:** *Latent Semantic Indexing* (`LSI`, Dumais et al.). **1989:** Tim Berners-Lee propone la **Web**. |
| **1990** | Colecciones de evaluación estandarizadas (**TREC**, 1992). **1995:** **Okapi BM25** (Robertson et al.). Primeros directorios/buscadores (Yahoo!, Lycos, WebCrawler). *Pseudo-relevance feedback* y ranking por enlaces (**PageRank**, **HITS**). |
| **2000** | **2001:** Web Semántica (Berners-Lee, Hendler y Lassila). Modelos de expansión de consultas como **RM3**. Final de década: *deep learning* en RI con *semantic hashing* (equipo de Geoffrey Hinton). |
| **2010** | *Word embeddings* (**Word2Vec**, 2013). **2017:** Arquitectura **Transformer**. **2018:** **BERT** (embeddings contextuales). |
| **Actualidad** | **ColBERT**, **RAG**, **ChatGPT**, recuperación generativa y agéntica. |

## 2. Preprocesamiento de los documentos y PLN {#preprocesamiento}

El preprocesamiento transforma el texto original en una representación adecuada para su indexado algorítmico (p. 17). El texto digital se codifica mediante **Unicode**, siendo **UTF-8** la codificación dominante (~98 % de las páginas web). [Ver páginas 17–26](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=17).

### 2.1. Tokenización (p. 17–18)

Divide una secuencia de caracteres en **tokens** significativos para indexarlos. Separar por espacios en blanco resulta insuficiente ante:

- Signos de puntuación, palabras con guiones o apóstrofes, números y URLs.
- Idiomas sin separadores de palabras (chino, japonés, tailandés; ejemplo análogo en inglés sin espacios: `GODISNOWHERE`).
- **Términos multipalabra** que conviene mantener unidos (*Unión Europea*, *café con leche*, *Universidad de Oviedo*) y variantes referidas a la misma entidad (*Tim Berners-Lee*, *Berners-Lee*, *Sir Timothy John Berners-Lee*).

### 2.2. Eliminación de palabras vacías (p. 18)

Las **palabras vacías (*stopwords*)** son términos muy frecuentes que aportan poco significado aislado (artículos, preposiciones, conjunciones). Sin embargo:

- **No siempre conviene eliminarlas:** pueden dar pistas valiosas sobre el dominio (Riloff, 1995).
- Las listas estáticas fallan ante frases como *«Ser o no ser»* (quedaría vacía) o acrónimos como *«Cadena SER»* / *«The SER Headquarters»*.
- Técnicas como el **POS tagging** permiten decisiones más informadas que una lista ciega.

### 2.3. Normalización (p. 18–22)

Busca mejorar la coincidencia entre variantes que expresan el mismo término o intención (*Ferrari/ferrari*, *UE/U.E.*, *café au lait/cafe au lait*, *Coca-Cola/Coca Cola*, *Schönhauser Straße/schonhauser strasse*):

- ***Case folding* (p. 19):** convertir todo a minúsculas. Puede confundir entidades con nombres comunes (*Apple/apple*, *Bush/bush*, *who/WHO/Who*), pero se sigue aplicando porque la mayoría de usuarios no cuida las mayúsculas.
- ***Stemming* vs lematización (p. 19–20):** ambas dependen del idioma (requieren conocerlo o detectarlo automáticamente) y unifican variaciones morfológicas en lenguas flexivas para aumentar la **exhaustividad**.

| Técnica | Cómo funciona | Ventajas | Riesgos / inconvenientes |
| --- | --- | --- | --- |
| ***Stemming*** (estematización) | Trunca terminaciones con reglas heurísticas sencillas para obtener la raíz (*stem*). | Rápido y reduce el tamaño del vocabulario. | ***Overstemming***: agrupa palabras no relacionadas etimológicamente en el uso actual (*universo*, *universidad*, *universitario* → `univers`), perjudicando la **precisión**. |
| **Lematización** | Análisis morfosintáctico para mapear cada forma a su forma base de diccionario (**lema**: *es*, *soy*, *fueron* → `ser`). | Evita muchos truncamientos erróneos; preferible siempre que sea posible. | Computacionalmente más costosa y dependiente de recursos lingüísticos del idioma. |

- **Desajuste de vocabulario, sinonimia y polisemia (p. 20):** la probabilidad de que dos personas usen la misma palabra para el mismo concepto es **inferior al 20 %** (Furnas et al., 1987).
  - **Sinonimia:** palabras distintas para conceptos próximos → se atenúa con WordNet, expansión de consultas o representaciones semánticas.
  - **Polisemia:** una palabra con varios sentidos → se aborda con desambiguación lingüística (`WSD`).
- **Errores ortográficos y tipográficos (p. 20–22):** entre el **10 % y el 15 %** de las consultas web contienen errores ortográficos o tipográficos (Croft, Metzler y Strohman, 2015). El PDF ilustra múltiples variantes reales de *«pregnant»* en Yahoo! Answers y una página entera de variantes de *«Britney Spears»* observadas por Google (p. 22). No se resuelve con diccionarios de sinónimos; requiere técnicas específicas de corrección (referencia clásica: *How to Write a Spelling Corrector*, Peter Norvig).

### 2.4. Deduplicación de documentos (p. 23)

En la Web abundan duplicados exactos y **cuasi-duplicados** (páginas espejo, notas de prensa reproducidas, errores) que degradan la experiencia de búsqueda. La detección de cuasi-duplicados se trata en *Sistemas de Información para la Web*.

### 2.5. Procesamiento de lenguaje natural (PLN) (p. 23–26)

El **pipeline tradicional de PLN** encadena: **tokenización → morfología → sintaxis → semántica → análisis del discurso** (p. 24). Aunque muchos problemas pueden abordarse hoy con LLMs sin entrenamiento previo, siguen siendo clave varias tareas de PLN:

- **NER (*Named-Entity Recognition*):** identifica entidades como personas, ciudades, compañías o países en texto libre (p. 24).
- **Extracción de sintagmas nominales:** localiza términos multipalabra útiles para el indexado (p. 24–25).
- ***Entity linking* / wikificación:** vincula las menciones detectadas con identificadores únicos en una base de conocimiento (si es Wikipedia, se llama **wikificación**). Por ejemplo, puede enlazar *Vicente Aleixandre* y no reconocer a *Vicente José Diallo* (p. 25).
- **POS tagging (etiquetado morfosintáctico):** asigna categoría gramatical a cada token (diferenciar *Banco Santander* [nombres propios] frente a *un banco, Santander* [sustantivo + nombre propio]). Resulta más difícil en consultas cortas por falta de contexto (p. 25).
- **WSD (*Word Sense Disambiguation*):** determina el sentido correcto según contexto (*banco* de parque vs *banco* financiero). Destaca el método clásico de **Lesk (1986)**, que compara las definiciones de cada sentido con el contexto usando **WordNet** y sus **synsets** (conjuntos de sinónimos que representan un sentido concreto) (p. 25–26).

## 3. Búsqueda léxica y tradicional {#busqueda-lexica}

La **stringología** (término acuñado por Zvi Galil en 1985) estudia algoritmos y estructuras de datos para procesar texto (`grep`, `egrep`, `Ctrl+F`, búsqueda exacta/aproximada de subcadenas). Herramientas primitivas como **WWWWorm (1994)** usaban `egrep` sin ordenar resultados, lo cual no es un buen sistema de RI (p. 26). [Ver páginas 26–38](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=26).

### 3.1. Índices / archivos invertidos (p. 26–28)

Un **archivo invertido** (*inverted index*) invierte la relación natural *documento → términos* para permitir ir rápidamente de *término → documentos*:

- **Primer nivel:** tabla hash (o diccionario) con todos los términos del vocabulario.
- **Segundo nivel:** listas de *postings* asociadas a cada término con los identificadores de los documentos donde aparece (y, en índices completos, frecuencias u otra información).

Colección de ejemplo usada en los apuntes (p. 27):

```text title="Colección de pizzas (Teoría, p. 27)"
caprichosa:    alcachofas mozzarella champiñones aceite aceitunas tomate
marinera:      ajo aceite orégano tomate
cuatro quesos: fontina gorgonzola mozzarella tomate stracchino
romana:        anchoas mozzarella aceite orégano tomate
vienesa:       mozzarella aceite orégano salchicha tomate
```

### 3.2. Búsqueda con archivos invertidos (p. 28–31)

- **Consulta de un término** (*tomate*): consultar su entrada y devolver su lista de documentos.
- **Consulta con AND implícito** (*tomate orégano*; *ajo orégano tomate*): extraer las listas de cada término y calcular su **intersección**.
  - Problema: *tomate aceitunas orégano* devuelve conjunto **vacío** (ninguna pizza tiene los tres).
- **Consulta con OR**: calcular la **unión** de las listas.
- **Limitación fundamental del modelo booleano simple:** **no ordena los resultados**, y a medida que crecen las consultas con `AND`, cae drásticamente la probabilidad de obtener coincidencias.

### 3.3. Medidas de similitud entre conjuntos (p. 31–32)

Para la consulta deseada *\{tomate, orégano, aceitunas\}* frente a la carta de pizzas, los apuntes definen cuatro medidas de similitud entre dos conjuntos \(X\) e \(Y\) (p. 32):

| Medida | Fórmula | Resultado destacado en el ejemplo (p. 32) |
| --- | --- | --- |
| **Coeficiente de Dice** | \(2 · \frac{∣X ∩ Y∣}{∣X∣ + ∣Y∣}\) | *marinera*: **0,57** |
| **Coeficiente de Jaccard** | \(\frac{∣X ∩ Y∣}{∣X ∪ Y∣}\) | *marinera*: **0,4** |
| **Coseno (conjuntos)** | \(\frac{∣X ∩ Y∣}{√∣X∣ · √∣Y∣}\) | *marinera*: **0,58** |
| **Solapamiento (*overlap*)** | \(\frac{∣X ∩ Y∣}{min(∣X∣, ∣Y∣)}\) | Todas **0,67** excepto *cuatro quesos* (**0,33**) |

### 3.4. Frecuencias: TF, IDF y TF·IDF (p. 32–36)

Al analizar las frecuencias de *La Biblioteca de Babel* (Borges) y *La Declaración Universal de los Derechos Humanos* (p. 33–34), se observa que:

- Las palabras vacías dominan la parte alta de ambas listas; al quitarlas emergen los términos de contenido (*biblioteca/libros*, *derecho/libertad*).
- **TF (*term frequency*, Luhn 1957):** cuanto más aparece un término en un documento, mayor peso local tiene (aunque las palabras vacías contaminan este criterio si no se filtran).

![Índice invertido con valores ficticios de frecuencia TF por documento en la colección de pizzas](figuras/pagina-034-indice-invertido-tf-pizzas.png)

*Figura 2. Índice invertido de pizzas almacenando frecuencias `tf` ficticias por documento (página real 34). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=34).*

- **IDF (*inverse document frequency*, Karen Spärck-Jones 1972):** un término que aparece en muchos documentos discrimina poco (el *tomate* está en todas las pizzas → no diferencia ninguna; las *aceitunas* solo en una → discriminan mucho):

\(idf(t, D) = log \frac{N}{∣{d ∈ D : t ∈ d}∣}\)

donde \(N\) es el número total de documentos de la colección \(D\) y \(∣{d ∈ D : t ∈ d}∣\) (también escrito \(n(t)\)) es el número de documentos que contienen \(t\). Si \(t\) está en **todos** los documentos, el cociente es `1` y `idf = log(1) = 0`. Cuanto mayor es la colección y menos documentos contienen \(t\), mayor es `idf`.

- **TF·IDF (p. 35–36):** combina la importancia local del término dentro del documento con su capacidad discriminativa en la colección:

\(weight(t, d) = tf(t, d) × idf(t)\)

![Índice invertido completo de pizzas con valores IDF en el vocabulario y TF en las listas de documentos](figuras/pagina-036-indice-invertido-tfidf-pizzas.png)

*Figura 3. Índice invertido con `idf` asociado al vocabulario (primer nivel) y `tf` en cada *posting* (página real 36). Nótese `tomate: 0`, `mozzarella: 0.1`, `orégano: 0.2`, `aceitunas: 0.7` (valores ilustrativos). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=36).*

### 3.5. Limitaciones de la búsqueda léxica (p. 37–38)

- **Desajuste de vocabulario** (*vocabulary mismatch*): agravado por jerga técnica o legal (usuario busca *«becas»*, normativa dice *«ayudas»* o *«subvenciones»*).
- **Sinonimia y polisemia.**
- **Mitigaciones clásicas y sus riesgos:**
  - **Reescritura de consultas:** corrige errores o reformula términos; riesgo de **hipercorrección**.
  - **Expansión de consultas:** añade sinónimos o términos estadísticamente asociados.
  - ***Pseudo-relevance feedback* (PRF):** asume que los primeros resultados devueltos son relevantes y extrae términos de ellos para ampliar la consulta sin confirmación humana. Riesgo de ***query drift*** (desviación progresiva de la intención original), especialmente con documentos largos o ruidosos.

## 4. Modelos de recuperación de información {#modelos-ri}

Todo modelo de RI se define mediante **tres elementos** (p. 38–39):

1. **\(D\):** conjunto de representaciones de los documentos (p. ej., en un archivo invertido).
2. **\(Q\):** conjunto de representaciones de las consultas.
3. **\(R(d, q)\):** función de **ranking** que asigna una puntuación a cada documento \(d\) respecto a la consulta \(q\) para ordenarlos por relevancia decreciente.

Se clasifican en cuatro grandes grupos: **léxicos**, **densos**, **dispersos** y ***late-interaction***. [Ver páginas 38–44](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=38).

### 4.1. Modelos léxicos (p. 39–41)

Basados en coincidencia exacta de términos (o sus *stems*/lemas), sin capturar sentido ni contexto:

| Modelo | Base matemática y representación | Ranking y características |
| --- | --- | --- |
| **Booleano** | Teoría de conjuntos y álgebra de Boole; documentos como conjuntos (presencia/ausencia), consultas con operadores lógicos. | **Dicotómico** (relevante / no relevante): **no ordena**. Difícil equilibrar precisión y exhaustividad. Evoluciones: basado en conjuntos, booleano extendido, conjuntos borrosos. Dio lugar a **Bag of Words (BOW)** (ignora orden, conserva frecuencias). |
| **Espacio vectorial** (Salton et al., 1975) | Algebraico; documentos y consultas como vectores reales en el vocabulario (habitualmente **TF·IDF**). | **Similitud del coseno** (entre −1 y 1 en general; **entre 0 y 1** aquí porque TF e IDF son no negativos). Usa vectores **dispersos** léxicos: una componente ausente penaliza mucho la similitud. |
| **Probabilístico** (Robertson y Spärck-Jones, 1976) | Estima la probabilidad de relevancia (binaria, suponiendo independencia entre términos). Basado en el **Principio de Ordenación por Probabilidad (PRP)**. | Destaca **Okapi BM25** (Robertson et al., 1995): pondera frecuencia del término con **saturación** y **normalización por longitud del documento**. Sigue siendo un *baseline* sólido en *zero-shot* y sistemas híbridos. |

### 4.2. Modelos densos (semánticos) (p. 41–42)

En los modelos léxicos vectoriales, cada dimensión es un término del vocabulario, produciendo **vectores dispersos** (casi todo ceros). Por ejemplo, estas dos frases significan prácticamente lo mismo pero solo comparten *«Iraq»* (y *north/northern* no se unifican ni con *stemming* ni con lematización, nota 25, p. 41):

```text title="Ejemplo de desajuste léxico (Teoría, p. 41)"
Turkey is withdrawing forces from northern Iraq.
Ankara is pulling back troops from the north of Iraq.
```

Los **modelos densos** (también llamados **semánticos**) proyectan textos en vectores de **baja dimensionalidad** donde casi ninguna componente es nula, recuperando documentos relevantes aunque **no compartan ningún término** con la consulta.

![Ilustración hipotética de vectores densos similares para dos frases con distinto vocabulario](figuras/pagina-042-vectores-densos-turkey-ankara.png)

*Figura 4. Representación hipotética con vectores densos para las frases de Turkey/Ankara (página real 42). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=42).*

- **Evolución de métodos:** `LSI`/`LSA` (finales de 1980, reducción de dimensionalidad sobre matriz término-documento) → *word embeddings* (**Word2Vec**, **GloVe**, **FastText**, 2010s) → **embeddings contextuales** (**ELMo**, **BERT**).
- **Búsqueda:** localizar vectores próximos en el espacio usando algoritmos aproximados (**ANN**, *Approximate Nearest Neighbors*) por eficiencia.
- **Limitación teórica fundamental (Weller et al., 2025, p. 42):** representar cada documento con **un único vector de dimensión fija** impone límites matemáticos; siempre existen combinaciones de documentos relevantes que no pueden representarse así, sin importar cuán potente sea el modelo.

### 4.3. Modelos dispersos neuronales (p. 43–44)

Los modelos densos pueden «aglutinar» conceptos que conviene distinguir (*Coca-Cola* vs *Pepsi* en comercio electrónico), tienen alto coste computacional/memoria y degradan su rendimiento fuera de dominio.

::: aviso Distinción clave (p. 41, nota 24 y p. 43)
Aunque los modelos léxicos vectoriales son dispersos, **no todos los modelos dispersos son meramente léxicos**: existen modelos **dispersos neuronales** que combinan alta dimensionalidad ligada al vocabulario con pesos aprendidos semánticamente.
:::

- **SPLADE (*Sparse Lexical and Expansion*, Formal et al., 2021):** usa un modelo pre-entrenado (tipo BERT) para generar vectores dispersos de alta dimensionalidad en el vocabulario. Para cada token predice términos relacionados aunque no aparezcan (*selvas tropicales* → *jungla*), aplica **regularización de la dispersión** para dejar solo los más importantes y calcula la similitud por **producto escalar**. Es eficiente, interpretable y semántico.
- **DocT5Query (nota 26, p. 44):** durante el indexado genera consultas posibles con un modelo lingüístico entrenado y las añade al texto del documento antes de indexarlo léxicamente.

### 4.4. Modelos *late-interaction* (p. 44)

- **ColBERT (*Contextualized Late Interaction over BERT*, Khattab y Zaharia, 2020):** en lugar de un único vector por texto, genera un **embedding para cada token individual**. En una primera fase identifica documentos candidatos próximos y en una segunda compara los embeddings token a token para producir un ranking más preciso. Por su diseño, puede usarse tanto como *first-stage* como de *reranker* en *two-stage retrieval*.

## 5. Two-stage retrieval: rerankers, búsqueda híbrida, RAG, GenIR y AIR {#two-stage-retrieval}

Un sistema ***two-stage retrieval*** (*retrieve-and-rerank*) combina una primera etapa rápida (**first-stage**) que genera candidatos con una segunda etapa más precisa y costosa (**reranker**) que los reordena (p. 44–45). [Ver páginas 44–48](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=44).

### 5.1. Rerankers destacados (p. 45)

| Reranker | Cómo funciona | Notas clave |
| --- | --- | --- |
| **ColBERT** | Reordena la lista preliminar (p. ej. de BM25) mediante *late-interaction* token a token. | Uso natural como *reranker*. |
| **monoT5** | Variante de T5 *text-to-text*: recibe `(consulta, documento)` y predice probabilidad de relevancia. | Entrenado con pares de juicios de relevancia. |
| **RankGPT** | Usa un LLM para reordenar candidatos. | Posible pero costoso en recursos; sus autores sugieren entrenar modelos más pequeños. |

### 5.2. Búsqueda híbrida (p. 45–46)

Combina métodos **léxicos** (p. ej. `BM25`, fuerte en coincidencias exactas y términos específicos) y **densos** (*embeddings*, fuerte en similitud semántica) sobre la misma colección. Hereda el reto de fusión de rankings de los metabuscadores de los años 90.

El método más habitual es **Reciprocal Rank Fusion (`RRF`, Cormack et al., 2009)**, que combina listas sin necesitar puntuaciones comparables y premia los documentos bien situados en cualquiera de los rankings. *(Ver la fórmula y ejemplo práctico en [Laboratorios — Búsqueda híbrida y RRF](?u=repositorios-informacion%2Frecuperacion-informacion-laboratorios#busqueda-hibrida-rrf).)*

### 5.3. RAG, Recuperación Generativa (GenIR) y Agentic IR (p. 46–48)

- **LLM aislado ≠ buscador:** genera texto desde su conocimiento **paramétrico**, sin trazabilidad a fuentes y con riesgo de **alucinaciones** y fecha de corte.
- **RAG (*Retrieval-Augmented Generation*):** recupera documentos/pasajes (con *first-stage* o *two-stage*) y los envía junto con la consulta e instrucciones como *prompt* a un modelo generativo para obtener una respuesta narrativa idealmente con citas.
  - **Nota 27 (p. 47) — alucinaciones intrínsecas vs extrínsecas:** en RAG muchas alucinaciones provienen de cómo el modelo gestiona el contexto recuperado (falta de contexto, ruido, contradicciones → *alucinaciones extrínsecas*), no solo de inventar desde el entrenamiento (*intrínsecas*). De ahí la importancia de la **ingeniería del contexto**.
- **GenIR (Li et al., 2025):** paradigma amplio que engloba dos ramas:
  1. ***Generative Document Retrieval*** (p. ej., Tay et al., 2022, usar un Transformer como índice diferenciable para generar directamente identificadores de documentos).
  2. ***Reliable Response Generation*** (respuestas precisas, fundamentadas y con referencias, como RAG avanzado; manual citado: *Beyond Naive RAG*, Husain et al., 2025).
- **Agentic IR (`AIR`):** sistemas diseñados para agentes de IA que resuelven **tareas completas** (viajes, investigación) mediante razonamiento iterativo, múltiples búsquedas, reformulación de consultas y combinación de evidencias (marco citado: **Hornet**; taller **SWIRL 2025**).
  - **Riesgo:** dar un buscador a un LLM no lo hace buen recuperador — puede detenerse demasiado pronto o hacer búsquedas redundantes.
  - **Métodos clásicos siguen vigentes:** trabajos recientes muestran que `BM25` combinado con un LLM de razonamiento avanzado obtiene resultados excelentes en investigación compleja (en p. 48 el PDF cita «Hsu, Yang y Lin, 2016» — probable errata de año frente a la referencia bibliográfica de p. 65, `arXiv:2605.10848`, 2026).

## 6. Evaluación en recuperación de información {#evaluacion}

Evaluar la RI es difícil porque la relevancia es subjetiva y a menudo solo conocemos la consulta, no la necesidad real (p. 48). Estos apuntes se centran en la **relevancia** (dejando fuera cobertura, eficiencia y usabilidad). [Ver páginas 48–57](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=48).

- **Métricas *online*:** observan a los usuarios reales usando el sistema (visión dinámica, p. ej., pruebas **A/B**).
- **Métricas *offline*:** estáticas, reproducibles, usan colecciones estandarizadas con **juicios de relevancia** previos.

### 6.1. Colecciones de evaluación (p. 49–52)

Toda colección estandarizada consta de **tres elementos**:

1. **Colección de documentos** (dominio/tarea concreta; antes XML, ahora frecuente JSON/ndJSON).
2. **Conjunto de necesidades de información / consultas** (id, título, descripción y a menudo narrativa de qué es relevante e irrelevante).
3. **Juicios de relevancia** para cada par `(consulta, documento)`. En colecciones grandes se emplea ***pooling*** (combinar los top-k resultados de múltiples sistemas competidores y juzgar manualmente la unión).

- **Cranfield (mediados de 1960):** hito pionero con **1.400** resúmenes aeronáuticos, **225** consultas en lenguaje natural y juicios graduados.
- **TREC (1992):** generalizó las colecciones grandes, reutilizables y competitivas.
- **BEIR (Thakur et al., 2021):** benchmark heterogéneo para evaluación ***zero-shot*** en múltiples tareas (verificación de hechos, preguntas duplicadas, noticias, QA, recuperación de entidades). Mostró que muchos modelos neuronales **pierden rendimiento fuera de dominio**, mientras que **`BM25`** sigue siendo un *baseline* competitivo.

### 6.2. Métricas de rendimiento: precisión, exhaustividad y curvas P-R (p. 53–56)

Dado un conjunto de documentos relevantes y un conjunto de documentos retornados por el sistema para una consulta, se definen tres subconjuntos disjuntos:

![Diagrama de Venn de colección, documentos relevantes y documentos retornados](figuras/pagina-053-conjuntos-relevantes-retornados.png)

*Figura 5. Relación entre la colección, los documentos relevantes y los retornados por el sistema (página real 53). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=53).*

- **`C`:** relevantes **retornados** (aciertos).
- **`B`:** **no relevantes** retornados (falsos positivos).
- **`A`:** relevantes **no retornados** (perdidos).

![Definición gráfica de los conjuntos A, B, C, precisión y exhaustividad](figuras/pagina-054-precision-exhaustividad-abc.png)

*Figura 6. Descomposición `A`, `B`, `C` y fórmulas de precisión y exhaustividad (página real 54). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=54).*

- **Precisión (*Precision*):** \(\frac{C}{B + C}\) — fracción de los resultados retornados que son relevantes.
- **Exhaustividad (*Recall*):** \(\frac{C}{A + C}\) — fracción de todos los relevantes de la colección que se han recuperado.

::: aviso Por qué no basta una sola métrica (p. 54)
Devolver **toda la colección** logra exhaustividad del **100 %** con precisión pésima; no devolver **nada** permitiría argumentar falazmente precisión «perfecta» con exhaustividad nula. Además, los usuarios casi nunca pasan de los primeros resultados.
:::

![Curva precisión frente a exhaustividad comparando dos sistemas](figuras/pagina-055-curva-precision-exhaustividad.png)

*Figura 7. Curva precisión–exhaustividad típica comparando dos sistemas (página real 55). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=55).*

En la práctica, al ampliar la lista de resultados (para subir la exhaustividad) suelen colarse irrelevantes y **baja la precisión**. Una curva por encima de otra indica mejor rendimiento global, pero si el usuario solo mira los primeros 10 o 20 resultados importa sobre todo esa zona (por eso existen otras métricas de ranking como `P@n`, `MRR`, `MAP`, `F-measure`, `nDCG`).

**Dos propósitos de la evaluación (p. 56):**
1. Comprobar que un cambio no rompe nada (análogo a un *test unitario* con consultas representativas).
2. Comprobar si mejora la experiencia real del usuario (p. ej., **pruebas A/B**). Superar el primer tipo no garantiza superar el segundo.

**Evaluación en RAG y búsqueda agéntica (p. 56):** las métricas clásicas asumen colecciones estáticas y documentos aislados. En RAG hay que medir si la respuesta está **fundamentada** en las evidencias, cubre los **hechos clave** y evita redundancias o alucinaciones:
- **FreshStack (Thakur et al., 2025):** datasets realistas con juicios a nivel de ***nugget*** (hechos atómicos).
- **BrowseComp-Plus (Chen et al., 2025):** corpus fijo verificado para evaluar agentes multi-paso separando la calidad del agente de la del buscador.

### 6.3. LLMs en evaluación de RI (p. 57)

Los juicios humanos son lentos y costosos; los **LLMs como jueces** (*LLM-as-a-judge*) pueden alcanzar acuerdos cercanos a humanos bajo protocolos rigurosos y buen *prompt engineering*. **Riesgos:** no eliminan la validación humana, pueden **amplificar sesgos** y corren el peligro de optimizar el sistema para complacer al LLM en lugar de al usuario real.

## 7. Temas relacionados, ética y sostenibilidad {#temas-relacionados}

[Ver páginas 57–60](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=57).

- **Aprendizaje Automático (p. 57–58):** *clustering* no supervisado (K-medias, jerárquico), *topic modeling* (`LDA`, *Latent Dirichlet Allocation*) y clasificación supervisada (detección de idioma, *spam*).
- **Minería de Textos (p. 58):** descubrimiento de información nueva y desconocida a partir de textos combinando ML y PLN.
- **Minería Web (p. 58–59):** tres ramas — **minería de enlaces** (ranking tipo PageRank, spam), **minería de uso** (consultas relacionadas, logs) y **minería de contenidos**. La **webIR** difiere de la RI clásica por su heterogeneidad/escala (*crawlers*), su entorno **adversarial** (spam, bots) y el uso de hiperenlaces y comportamiento (*learning to rank*).
- **Web Semántica y cía. (p. 59):**
  1. **Web Semántica:** visión para facilitar el acceso de máquinas a los datos.
  2. **Datos enlazados (*Linked Data*):** buenas prácticas para publicar datos estructurados con URIs y `RDF` (consultables con `SPARQL`, aunque tener *endpoint* SPARQL no es obligatorio).
  3. **Grafos de conocimiento:** grandes grafos con tecnologías semánticas (**DBpedia**) o no (Google/Bing). Distintos de las BD en grafo NoSQL como **Neo4j** (aunque comparten principios).
- **Grandes modelos lingüísticos (p. 59–60):** útiles en generación, resumen, traducción, QA con RAG, clasificación, sentimiento, NER y extracción, pero con **sesgos** y **altos costes computacionales**.
- **Ética y sostenibilidad (p. 60):** riesgo de amplificar sesgos, difundir desinformación y consumir grandes cantidades de energía; necesidad de sistemas justos, transparentes y sostenibles.

## 8. Qué deberías sacar de estas dos semanas {#niveles-dominio}

El profesor resume el temario en **tres niveles de dominio** (p. 60–63). [Ver páginas 60–63](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=60).

::: ficha Nivel 1 · Lo que debes saber de verdad (imprescindible)
- Diferencia entre **necesidad de información** y **consulta**.
- Diferencias entre **RI** y **SGBD** (datos, consultas, matching aproximado y `rank` vs `sort`).
- Preprocesamiento (**tokenización**, normalización, *stopwords*, *stemming*/lematización) y **archivo invertido**.
- Ponderación **`TF·IDF`**, **espacio vectorial** + **similitud del coseno**, y modelos probabilísticos (**`BM25`**).
- Diferencia entre **búsqueda léxica** y **semántica** (*embeddings*), sus compromisos y la **búsqueda híbrida**.
- Arquitectura ***two-stage retrieval*** (*first-stage* + *reranker*).
- Qué es **RAG** y por qué no garantiza por sí solo respuestas correctas.
- Evaluación con colecciones y **juicios de relevancia**, **precisión**, **exhaustividad**, evaluación de respuestas generativas y límites de los LLM como jueces.
:::

::: examen Nivel 2 · Reconocer y entender someramente
- **SPLADE** (disperso neuronal) y **ColBERT** (*late-interaction* token a token).
- Reescritura y expansión de consultas (incl. ***pseudo-relevance feedback*** y *query drift*).
- ***Reciprocal Rank Fusion* (`RRF`)** para combinar listas de puntuaciones incomparables.
- **Grafos de conocimiento** como complemento estructurado a los documentos.
:::

::: aviso Nivel 3 · Por ahora, basta con que te suene
- *Rerankers* avanzados (**monoT5**, **RankGPT**).
- **GenIR** (generación directa de IDs de documento).
- Benchmarks modernos (**FreshStack**, **BrowseComp-Plus**).
- **Agentic IR (`AIR`)**: agentes que planifican múltiples búsquedas iterativas.
:::

## Síntesis, cobertura y referencias {#sintesis}

El hilo conductor de toda la unidad es conectar una **necesidad de información** con textos digitales relevantes: desde estructuras clásicas (**archivo invertido**, **`TF·IDF`**, **`BM25`**) hasta representaciones neuronales (**embeddings**, **`SPLADE`**, **`ColBERT`**), arquitecturas compuestas (**búsqueda híbrida con `RRF`**, ***two-stage***, **`RAG`**, **`GenIR`**, **`AIR`**) y evaluación rigurosa (offline/online, precisión/exhaustividad y fundamentos en RAG).

- **Cobertura:** páginas reales **1–69** analizadas completamente (índice p. 2–3, desarrollo p. 4–63, referencias y bibliografía p. 64–69).
- **Figuras originales extraídas (7):** `pagina-010-modelo-conceptual-ri.png` (p. 10), `pagina-034-indice-invertido-tf-pizzas.png` (p. 34), `pagina-036-indice-invertido-tfidf-pizzas.png` (p. 36), `pagina-042-vectores-densos-turkey-ankara.png` (p. 42), `pagina-053-conjuntos-relevantes-retornados.png` (p. 53), `pagina-054-precision-exhaustividad-abc.png` (p. 54), `pagina-055-curva-precision-exhaustividad.png` (p. 55).
- **Erratas y detalles detectados en el PDF original:**
  - En la **p. 48** se cita `Hsu, Yang y Lin, 2016`, mientras que en la bibliografía de la **p. 65** figura `Hsu, T. H., Yang, J. H., & Lin, J. (2026)... arXiv:2605.10848`.
  - En la **p. 5**, la nota al pie 1 y el texto mencionan octubre de 2026 (coincide con la fecha de portada del PDF).
  - En la **p. 4** y **p. 49–50** existen algunas capturas/ejemplos decorativos (p. 4–5 memes/capturas de ChatGPT, p. 22 nube de errores tipográficos de «Britney Spears», p. 50–51 fragmentos de Cranfield) que se han resumido en prosa sin extraer como figura para evitar ruido visual.
  - En el texto se mantiene la numeración real del PDF; las fórmulas de p. 32 y p. 35 se han transcrito visualmente de los renders originales.
- **Referencias principales citadas en la bibliografía (p. 64–69):** Baeza-Yates y Ribeiro-Neto (1999); Manning, Raghavan y Schütze (2008); Croft, Metzler y Strohman (2015); Büttcher, Clarke y Cormack (2016); Robertson y Zaragoza (2009); Cormack et al. (2009); Formal et al. (2021, SPLADE); Khattab y Zaharia (2020, ColBERT); Thakur et al. (2021, BEIR; 2025, FreshStack); Chen et al. (2025, BrowseComp-Plus); Weller et al. (2024, Promptriever; 2025); Li et al. (2025, GenIR); Kilian et al. (2025); Saracevic (2017); Zobel y Moffat (2006).
- **PDF original:** [Repositorios de Información - Recuperación de información - Teoría 2026_27 - Español - Apuntes.pdf](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf) ([p. 4](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=4) · [p. 10](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=10) · [p. 17](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=17) · [p. 26](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=26) · [p. 35](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=35) · [p. 38](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=38) · [p. 44](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=44) · [p. 48](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=48) · [p. 60](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=60) · [p. 64](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=64)).
