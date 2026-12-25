---
asignatura: Repositorios de Información
titulo: Teoría ultraresumida
resumen: Versión condensada en 122 diapositivas de la teoría de Recuperación de Información (7 bloques temáticos, ejemplos de pizzas y Turkey/Ankara, 5 dinámicas Think-Pair-Share, dimensiones de evaluación en GenIR y síntesis final).
fuente: Repositorios de Información - Recuperación de información - Teoría 2026_27 - Español - Ultra resumida .pdf
---

# Teoría ultraresumida

Versión condensada en **122 diapositivas** (Daniel Gayo Avello) de las dos sesiones teóricas de **Recuperación de Información (RI)**. Comparte el mismo temario base que los [apuntes extensos de Teoría](?u=repositorios-informacion%2Frecuperacion-informacion-teoria), pero presenta las definiciones de forma esquemática, añade **5 dinámicas *Think-Pair-Share***, advierte contra traducciones erróneas de `idf` y desglosa las **7 dimensiones de evaluación en GenIR**.

[Abrir el documento original](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf).

> **Versión complementaria:** para el desarrollo extenso y la bibliografía completa (69 páginas), consulta [Recuperación de información — Teoría](?u=repositorios-informacion%2Frecuperacion-informacion-teoria).

::: cifras
122 | diapositivas originales
7 | bloques temáticos (diapositiva 2)
5 | dinámicas Think-Pair-Share
4 | figuras originales extraídas
:::

## Contenido {#contenido}

- [1. Introducción (p. 3–28)](#introduccion)
- [2. Preprocesamiento de documentos (p. 29–47)](#preprocesamiento)
- [3. Búsqueda léxica y tradicional (p. 48–72)](#busqueda-lexica)
- [4. Modelos de recuperación de información (p. 73–89)](#modelos-ri)
- [5. Two-stage retrieval (p. 90–98)](#two-stage-retrieval)
- [6. Evaluación en recuperación de información (p. 99–113)](#evaluacion)
- [7. Temas relacionados y síntesis final (p. 114–122)](#temas-relacionados)
- [Síntesis, cobertura y referencias](#sintesis)

## 1. Introducción (p. 3–28) {#introduccion}

La RI estudia cómo representar documentos y consultas, emparejarlos, ordenar resultados y evaluar su rendimiento. Los buscadores web añaden el uso de hiperenlaces, y las interfaces conversacionales incorporan **RAG** (*Retrieval-Augmented Generation*), donde las consultas adoptan forma de *prompts* con intención, contexto e historial (p. 4). [Ver diapositivas 3–28](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=3).

- **Plan de sesiones (p. 4):** 2 sesiones teóricas, 1 seminario y 2 sesiones prácticas de laboratorio.
- **Conceptos clave (p. 5):**
  - *Fundamentales:* RI, necesidad de información, búsqueda *ad hoc*, consulta, documento, relevancia, indexado, `tf`, `idf`, `TF·IDF`, modelos booleanos/espacio vectorial/probabilísticos, `BM25`, *embeddings*, recuperación léxica y densa, `RAG`, colecciones de evaluación, precisión y exhaustividad.
  - *De familiarización:* recuperación dispersa, *late interaction*, búsqueda híbrida, *reranking*, `monoT5`, `RankGPT`, `GenIR` y `AIR`.

### 1.1. Terminología esencial (p. 6–14)

- **RI (p. 6):** sistemas automatizados para localizar documentos relevantes y ordenarlos según su probabilidad de satisfacer la necesidad.
- **Documento (p. 7):** unidad mínima retornable (tuit, noticia, correo, libro).
- **Colección (p. 8):** conjunto de documentos (se asume estática al principio, aunque en la práctica crece y cambia).
- **Búsqueda *ad hoc* (p. 9):** necesidad puntual → consulta personalizada → selección y ranking.
- **Necesidad de información (p. 10) vs Consulta (p. 11–12):** ejemplo ilustrativo de la diapositiva 11 — consultas como *`timeless fashion accessory`*, *`fashionable timeless clothes`* o *`timeless fashion`* pueden devolver resultados muy distintos. En sistemas recientes (*Promptriever*, p. 12), la consulta actúa como un *prompt* con criterios de relevancia.
- **Necesidades «disfuncionales» (Kilian et al., 2025, p. 13):** suposiciones erróneas del usuario sobre la tarea hacen fallar las estrategias típicas de clarificación.
- **Relevancia (Saracevic, 2017, p. 14):** centrada en personas (**temática**, **cognitiva**, **situacional**, **afectiva**) y en el sistema (puntuaciones y juicios de relevancia).

### 1.2. Modelo conceptual y decisiones de indexado (p. 15–20)

![Modelo conceptual de RI en las diapositivas ultraresumidas](figuras/pagina-015-modelo-conceptual-ri.png)

*Figura 1. Diagrama del modelo conceptual de RI: recolección, indexado y recuperación/ranking (diapositiva 15). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=15).*

Tres decisiones al indexar (p. 16–20):
1. **Vocabulario:** extraído del texto (fácil y general) vs **controlado** (conciso/preciso en dominios especializados).
2. **Contenido preservado:** **texto completo** (hoy viable por almacenamiento barato) vs parte del texto (histórico).
3. **Estructura:** ignorarla (habitual salvo formatos estructurados como **JSON**) vs explotarla (títulos, secciones, metadatos). *(Dato citado p. 20: `hapax legomenon`.)*

### 1.3. RI vs SGBD e historia (p. 21–26)

| Aspecto | SGBD | RI |
| --- | --- | --- |
| **Elementos** (p. 22) | Datos estructurados con semántica explícita (NoSQL sigue siendo mucho más estructurado que RI). | Texto libre, estructura limitada y significado opaco (aunque *embeddings* capturan proximidad semántica). |
| **Consultas** (p. 23) | Lenguajes artificiales completamente definidos. | Texto libre (antes *keywordese*, ahora más cercano a la necesidad con RAG; suelen admitir booleanos, frases y comodines). |
| ***Matching*** (p. 24) | Exacto (cumple o no). | Aproximado (satisfacción parcial posible). |
| **Resultados** (p. 25) | Sin ordenación por relevancia inherente. | Ordenados por relevancia estimada (o respuesta sintetizada con citas en búsqueda generativa). |

La diapositiva 26 remite a los apuntes extensos para repasar la cronología completa desde el *memex* hasta `RAG` y recuperación neuronal.

::: pregunta Think-Pair-Share 1 · Búsqueda ad hoc inusual (p. 27–28)
**Dinámica:** 2 min individual → 2 min en parejas → 2 min en grupos de 4 → 2 min en grupos de 8 → portavoz.

Piensa en la última vez que buscaste algo inusual en la Web (un problema muy concreto, pistas vagas o misterios cotidianos):
- ¿Cuál era tu necesidad de información?
- ¿Qué consulta escribiste?
- ¿Te pareció una búsqueda *ad hoc*? ¿Por qué sí o por qué no?
*(En cada ronda se conserva solo el ejemplo más raro como «campeón».)*
:::

## 2. Preprocesamiento de documentos (p. 29–47) {#preprocesamiento}

Enfoque **léxico clásico** (operaciones habituales, no obligatorias en todos los sistemas, p. 30). [Ver diapositivas 29–47](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=29).

- **Tokenización (p. 31):** dividir en *tokens*. Los espacios en blanco fallan ante puntuación, guiones, apóstrofes, precios, URLs y expresiones multipalabra (**MWE**, *multi-word expressions*: *Gregor Samsa*, *Misselthwaite Manor*, *Unión Europea*, *café con leche*). Además, una entidad aparece con variantes (*Gregor*, *Samsa*, *Unión*, *UE*), lo que motiva **NER**.
- **Palabras vacías (p. 32):** no siempre conviene eliminarlas (Riloff, 1995). Ejemplo del verbo/acrónimo **`ser`**: en *«Ser o no ser»* destrozaría la frase; en *«Cadena SER»* es acrónimo; en *«The SER headquarters were in Tooley Street»* es acrónimo inglés (*South Eastern Railway*). Motiva **POS tagging**.
- **Normalización (p. 33–39):**
  - ***Case-folding* (p. 34):** pasar a minúsculas (*Apple/apple*, *Bush/bush*, *WHO/Who* como *Dr. Who*); práctico porque los usuarios escriben en minúsculas.
  - ***Stemming* (p. 36):** heurístico, reduce vocabulario y sube exhaustividad (*gestión*, *gestionando*, *gestionado*, *gestor* → `gest`), pero sufre ***overstemming*** (*universo* y *universidad*), bajando precisión.
  - **Lematización (p. 37):** análisis morfológico hasta el lema de diccionario (*es*, *son*, *soy*, *fueron* → `ser`). Preferible al *stemming*. Ambas dependen del idioma.
  - **Errores ortográficos y tipográficos (p. 38–39):** ejemplo de 30 variantes de *`pregnant`* y cifra de **10–15 %** de consultas web con errores (Croft, Metzler y Strohman, 2015). Referencia: *How to Write a Spelling Corrector*.
- **Deduplicación (p. 40):** eliminar duplicados y **cuasi-duplicados** (no se profundiza en la asignatura).
- **PLN (p. 41–46):** pipeline clásico de Dale (2010): **tokenización → morfología/POS/NER → sintaxis → semántica (correferencia, WSD) → discurso**.
  - **NER**, sintagmas nominales y ***entity linking* / wikificación** (p. 44; ejemplo *Vicente José Diallo* vs *Vicente Aleixandre*).
  - **POS tagging** (p. 45; *Banco Santander* vs *un banco, Santander*; difícil en consultas cortas).
  - **WSD** (p. 46; *banco* mueble vs *banco* institución financiera).

::: pregunta Think-Pair-Share 2 · NER y Entity Linking (p. 47)
Analiza el texto sobre la sentencia del Tribunal Supremo del 17 de septiembre de 2025 a favor de la Fundación Ciudadana Civio (algoritmo **Bosco**, bono social, Ministerio de Transición Ecológica y Reto Demográfico, **Sara Aagesen**, **Javier de la Cueva**):
- ¿Qué entidades con nombre (personas, organizaciones, fechas, lugares, etc.) puedes detectar?
- Para cada entidad, ¿cómo podría (o no) un sistema de *entity linking* conectarla a una base de conocimiento como Wikidata?
:::

## 3. Búsqueda léxica y tradicional (p. 48–72) {#busqueda-lexica}

La búsqueda léxica busca coincidencias literales o variantes (raíces/frases) mediante archivos invertidos y funciones como `BM25`, sin considerar significado ni asociaciones (p. 49). [Ver diapositivas 48–72](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=48).

- **Archivo invertido (p. 50–52):** evita comparar cada consulta contra todos los documentos. Nivel 1: vocabulario en array asociativo; Nivel 2: listas de documentos que contienen cada término.
- **Ejemplo pizzas paso a paso (p. 51–58):**
  - `tomate` → devolver directamente su lista (p. 53).
  - `tomate orégano` → **intersección** de listas (p. 54).
  - `tomate orégano aceitunas` → intersección **vacía** (p. 55).
  - Cambiar `AND` por `OR` → **unión** de listas, pero sigue **sin ordenar** (p. 58).
- **Medidas de similitud sobre conjuntos (p. 59–61):** para *\{tomate, orégano, aceitunas\}*: **Dice** (*marinera*: `0,57`), **Jaccard** (*marinera*: `0,4`), **Coseno** (*marinera*: `0,58`), **Solapamiento** (todas `0,67` excepto *cuatro quesos* `0,33`). *(Nota p. 61: las similitudes se relacionan con distancias usadas hoy en bases de datos vectoriales.)*
- **Frecuencias y `TF·IDF` (p. 62–70):**
  - Conteo real en *La Biblioteca de Babel* (`de: 148`, `que: 106`, `la: 90`…; sin *stopwords*: `biblioteca: 27`, `libros: 20`, `libro: 16`) y *Declaración Universal de los Derechos Humanos* (`de: 160`, `la: 114`…; sin *stopwords*: `derecho: 42`, `persona: 31`, `artículo: 31`) (p. 63–64).
  - `tf` (Luhn, 1957, p. 65) + `idf` (Spärck-Jones, 1972, p. 68; existen varios «sabores»/variantes) → `tf·idf` (p. 69–70).

::: aviso Aviso de terminología del profesor (diapositiva 67)
**No traduzcas `inverse document frequency`:** las diapositivas piden evitar expresiones como *«frecuencia del documento inverso»* o *«frecuencia inversa del documento»*; usa **`inverse document frequency`** o **`idf`**.
:::

- **Limitaciones (p. 71):** desajuste de vocabulario (**10–20 %** de coincidencia entre dos usuarios), polisemia y dificultad para expresar necesidades complejas. Soluciones clásicas: **reescritura** (riesgo de hipercorrección) y **expansión** (p. ej. ***pseudo-relevance feedback***, riesgo de ***query drift***).

::: pregunta Think-Pair-Share 3 · Pseudo-relevance feedback y query drift (p. 72)
Para la consulta **`galileo telescopio`** (necesidad: *Telescopio Nazionale Galileo*, especificaciones técnicas, ubicación y proyectos astronómicos), propón un ejemplo de **`query drift`** y otro de **expansión correcta** (puedes inspirarte en «Otras personas también buscan» de Google).
:::

## 4. Modelos de recuperación de información (p. 73–89) {#modelos-ri}

En ***first-stage retrieval*** se recupera rápidamente un conjunto amplio de candidatos que luego pueden mostrarse al usuario, enviarse a un LLM (`RAG`) o pasarse a un *reranker* (p. 73). Todo modelo queda definido por **`(D, Q, R(d, q))`**, y la escala de `R(d, q)` **no tiene por qué estar en `[0, 1]`** (p. 75). [Ver diapositivas 73–89](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=73).

| Grupo | Ejemplos clave en las diapositivas | Idea central |
| --- | --- | --- |
| **1. Léxicos** (p. 77–81) | Booleano (y BOW), espacio vectorial (coseno), probabilísticos (**`BM25`**) | Coincidencia exacta/raíces. `BM25` destaca por **saturación de TF** y **normalización por longitud**; fuerte en *zero-shot* y alto solapamiento léxico. |
| **2. Densos** (p. 82–85) | `LSI/LSA` (80s–90s), `word2vec`/`GloVe`/`fastText` (2010s), `ELMo`/`BERT` | Proyectan textos a vectores aprendidos de baja dimensión; superan el desajuste de vocabulario (ejemplo *Turkey/Ankara*). Usan BD vectoriales (aunque Elasticsearch, OpenSearch y SGBD relacionales ya soportan *embeddings*). |
| **3. Dispersos** (p. 86–87) | **`SPLADE`**, **`DocT5Query`** | Combinan alta dimensionalidad ligada al vocabulario con expansión semántica aprendida y regularización de la dispersión; similitud por **producto escalar**. |
| **4. *Late-interaction*** (p. 88) | **`ColBERT`** | Un vector por token; búsqueda rápida inicial + comparación token a token (proceso en 2 pasos). |

![Hipotéticos vectores densos similares para Turkey y Ankara](figuras/pagina-084-vectores-densos-turkey-ankara.png)

*Figura 2. Representación hipotética de vectores densos para dos sentencias equivalentes con distinto vocabulario (diapositiva 84). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=84).*

::: aviso No todos los dispersos son léxicos (p. 82)
Los modelos léxicos vectoriales son dispersos, pero **no todos los modelos dispersos son léxicos**: `SPLADE` genera vectores dispersos que incluyen términos semánticamente relacionados más allá de la coincidencia literal.
:::

**Limitaciones de los modelos densos (p. 86):** alto coste computacional, mucha memoria, dependencia de datos de entrenamiento (peor fuera de dominio), confusión involuntaria (*Coca-Cola* vs *Pepsi*) y límite teórico de un solo vector (Weller et al., 2025).

::: pregunta Think-Pair-Share 4 · Búsqueda semántica en acción (p. 89)
Prueba en Google estas consultas:
- `pasaje en colectivo al aeropuerto`
- `cover para celular`
- `estacionamientos públicos para autos`

¿Los documentos resultantes contienen exactamente esos términos? Busca más ejemplos donde la búsqueda semántica brille o falle inesperadamente.
:::

## 5. Two-stage retrieval (p. 90–98) {#two-stage-retrieval}

Las diapositivas distinguen tres conceptos relacionados pero **distintos** (p. 91): [Ver diapositivas 90–98](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=90).

- ***Two-stage retrieval* (*retrieve-and-rerank*):** etapa rápida + ***reranker*** más costoso (**`ColBERT`**, **`monoT5`**, **`RankGPT`**; p. 92–93).
- **Búsqueda híbrida (p. 94):** combina resultados de sistemas léxicos y densos mediante fusión de rankings (**`RRF`**, que solo usa la posición sin requerir puntuaciones comparables) y, opcionalmente, un *reranker*.
- **RAG y GenIR (p. 95–97):**
  - Un LLM **no es un buscador** (conocimiento paramétrico sin referencias garantizadas).
  - Liu et al. (2023): aunque los buscadores generativos producen respuestas fluidas, **la precisión de sus citas suele ser bastante baja**.
  - **GenIR** (Li et al., 2025) engloba **Recuperación Generativa de Documentos** (generar IDs) y **Generación de Respuestas Fiables** (RAG).
- **Agentic IR (`AIR`, p. 98):** múltiples búsquedas, reformulaciones y combinación de evidencias. Dar un buscador a un LLM no lo convierte en buen recuperador (puede parar pronto o repetir búsquedas), pero **`BM25` + razonamiento** sigue siendo muy eficaz.

## 6. Evaluación en recuperación de información (p. 99–113) {#evaluacion}

Se centra en la **relevancia** (dejando fuera cobertura, eficiencia, usabilidad y UX, p. 100), distinguiendo métricas ***online*** y ***offline*** con colecciones estandarizadas de **3 elementos** (documentos, *topics* y juicios de relevancia; p. 101–102). [Ver diapositivas 99–113](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=99).

- **Campañas citadas (p. 101, 103):** **Cranfield** (1962), **TREC** (1992), **NCTIR**, **CLEF**, **FIRE** y **BEIR** (2021, *zero-shot*: evaluó 10 sistemas; `BM25` sigue siendo un *baseline* robusto fuera de dominio).

![Definición gráfica de precisión C/(B+C)](figuras/pagina-106-precision-exhaustividad.png)

*Figura 3. Precisión: fracción de los documentos retornados que son relevantes (diapositiva 106). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=106).*

![Definición gráfica de exhaustividad C/(A+C)](figuras/pagina-107-exhaustividad.png)

*Figura 4. Exhaustividad: fracción de los documentos relevantes totales que fueron retornados (diapositiva 107). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=107).*

- **Otras métricas citadas (p. 109):** `P@n`, `MAP`, `MRR`, *F-measure*, `DCG` y `nDCG` (fuera del alcance detallado de la asignatura).
- **LLMs en evaluación (p. 110):** útiles como alternativa a los costosos juicios humanos, pero no sustituyen la validación humana ni eliminan el riesgo de sesgos o sobreoptimización hacia el LLM evaluador.

### 6.1. Evaluación en Recuperación de Información Generativa (p. 111–112)

Además de **FreshStack** (*nuggets*) y **BrowseComp-Plus** (corpus fijo para agentes), la diapositiva 112 enumera **7 dimensiones** de evaluación:

1. **Fundamentación (*grounding*):** ¿la respuesta está respaldada por los documentos recuperados?
2. **Respaldo de hechos concretos:** ¿respaldan los hechos específicos mencionados?
3. **Fidelidad:** ¿evita afirmaciones sin fundamento y alucinaciones?
4. **Completitud y cobertura:** ¿incluye los datos esenciales?
5. **Diversidad y novedad:** ¿usa fuentes variadas y aporta información novedosa?
6. **Ausencia de redundancia:** ¿evita repetir información?
7. **Claridad y utilidad:** ¿es comprensible y útil?

::: pregunta Think-Pair-Share 5 · Comparar curvas precisión-exhaustividad (p. 113)
Dadas las curvas precisión–exhaustividad de dos sistemas de RI mostradas en la diapositiva 113: **¿cuál es mejor y por qué?**
*(Pista: depende de si los usuarios priorizan precisión en los primeros resultados o rendimiento global a lo largo de toda la curva.)*
:::

## 7. Temas relacionados y síntesis final (p. 114–122) {#temas-relacionados}

[Ver diapositivas 114–122](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=114).

- **Aprendizaje automático (p. 116):** *clustering* (K-medias, jerárquico), *topic modeling* (`LDA`) y clasificación supervisada (idioma, *spam*).
- **Minería de textos (p. 117):** definición de Marti Hearst (descubrir información nueva y previamente desconocida extrayéndola automáticamente de recursos escritos).
- **Minería Web (p. 118):** enlaces (ranking, *link bombs*), uso (consultas relacionadas) y contenidos. Diferencias de `webIR`: escala/*crawlers*, heterogeneidad, entorno adversarial, hiperenlaces (`PageRank`) y comportamiento de usuario (*learning to rank*).
- **Web Semántica y cía. (p. 119):** Web Semántica (W3C legible por máquinas), datos enlazados (`RDF`, `SPARQL`), grafos de conocimiento (DBpedia vs Google KG; similitudes con NoSQL como `Neo4j`).
- **LLMs (p. 120):** generación, QA/RAG, clasificación, NER, sentimiento; limitaciones: sesgos, alucinaciones y costes (*«On the dangers of stochastic parrots»*).
- **Ética y sostenibilidad (p. 121):** sesgos y equidad, desinformación, transparencia y confianza, coste ambiental (huella de carbono) y sostenibilidad.

::: ficha En resumen (diapositiva 122)
- La sobrecarga informativa exige sistemas de **RI** (relacionados con ML, minería web, Web Semántica y LLMs).
- Transforman texto libre mediante preprocesamiento y deduplicación.
- Difieren de los **SGBD** en estructura, consultas libres, matching aproximado y ranking por relevancia.
- Un sistema básico usa `TF·IDF` y similitud; los modelos *first-stage* son **léxicos**, **densos**, **dispersos** y de **interacción tardía**.
- La RI moderna evoluciona del ranking de documentos a la **generación de respuestas**.
- Se evalúa con colecciones y métricas (pudiendo apoyarse en LLMs para juicios de relevancia).
:::

## Síntesis, cobertura y referencias {#sintesis}

- **Cobertura:** diapositivas reales **1–122** analizadas completamente (7 bloques temáticos, 5 actividades *Think-Pair-Share*, cierre en p. 122).
- **Figuras originales extraídas (4):** `pagina-015-modelo-conceptual-ri.png` (p. 15), `pagina-084-vectores-densos-turkey-ankara.png` (p. 84), `pagina-106-precision-exhaustividad.png` (p. 106), `pagina-107-exhaustividad.png` (p. 107).
- **Erratas y detalles detectados en el PDF original:**
  - En la **diapositiva 8** figura *«crecen y cambian con el tipo»* (errata tipográfica por *«con el tiempo»*).
  - En la **diapositiva 23** aparece texto duplicado/tachado en la extracción (*«tienden tendían»*, *«suelen solían»*).
  - En la **diapositiva 101** se lee *«para cada para (documento, topic)»* (errata por *«par»*) y *`NCTIR`* (habitualmente escrito `NTCIR`).
  - En la **diapositiva 109**, la captura superpuesta (un tuit sobre `Precision`/`Recall`/`MRR`/`MAP`/`nDCG`) tapa parte del texto de fondo en el render; el contenido textual de fondo se ha transcrito completo desde el PDF.
  - En el nombre del archivo original existe un **espacio antes de `.pdf`** (`Ultra resumida .pdf`), conservado intacto y codificado como `%20` en los enlaces.
- **PDF original:** [Repositorios de Información - Recuperación de información - Teoría 2026_27 - Español - Ultra resumida .pdf](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf) ([p. 2](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=2) · [p. 15](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=15) · [p. 30](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=30) · [p. 51](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=51) · [p. 75](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=75) · [p. 91](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=91) · [p. 106](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=106) · [p. 112](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=112) · [p. 122](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf#page=122)).
