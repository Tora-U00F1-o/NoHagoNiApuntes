---
asignatura: Repositorios de Información
titulo: Laboratorios de Recuperación de información
resumen: Dos sesiones prácticas de RI con Python sobre NFCorpus: búsqueda léxica (Okapi BM25 con bm25s), búsqueda semántica (ChromaDB + Multilingual-E5-large), búsqueda híbrida con Reciprocal Rank Fusion (RRF), sistema naive RAG (prompts JSON y Ollama/LiteLLM) y evaluación automática (P@10, F1, BERTScore, LLM-as-a-judge).
fuente: Repositorios de Información - Recuperación de información - Laboratorios 2026_2027.pdf
---

# Laboratorios de Recuperación de información

Esta unidad documenta las **dos sesiones de laboratorio** de **Recuperación de Información (RI)** (Daniel Gayo Avello, 2026/2027) sobre la colección médica **NFCorpus**: desde la búsqueda léxica con **`bm25s`** hasta la búsqueda semántica con **`ChromaDB`** y **`Multilingual-E5-large`**, la fusión **híbrida con RRF** (*Reciprocal Rank Fusion*), un flujo **«naive» RAG** con salida JSON estructurada y la **evaluación automática** (clásica y basada en LLM como juez).

[Abrir el documento original](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf).

::: cifras
84 | diapositivas originales
2 | sesiones de laboratorio + entregable final y prueba de autoría
3.594 | documentos tras deduplicación (de 5.371 en doc_dump.txt)
3 | figuras originales extraídas
:::

## Contenido {#contenido}

- [1. Sesión 1 · Búsqueda léxica, BM25 (`bm25s`) y NFCorpus (p. 2–38)](#sesion-1-bm25)
- [2. Sesión 2 (I) · Búsqueda semántica, embeddings y ChromaDB (p. 39–59)](#sesion-2-semantica)
- [3. Sesión 2 (II) · Búsqueda híbrida con RRF (p. 60–69)](#busqueda-hibrida-rrf)
- [4. Sesión 2 (III) · Retrieval-Augmented Generation (RAG) y evaluación (p. 70–84)](#rag-y-evaluacion)
- [Síntesis, cobertura y referencias](#sintesis)

## 1. Sesión 1 · Búsqueda léxica, BM25 (`bm25s`) y NFCorpus (p. 2–38) {#sesion-1-bm25}

La calificación de las prácticas combina el **entregable final** (evaluación automática + buscador híbrido RRF + comparativa) y una **prueba de autoría** obligatoria que es necesario aprobar (p. 2). [Ver diapositivas 2–38](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=2).

### 1.1. Okapi BM25 y la biblioteca `bm25s` (p. 3–8)

- **Búsqueda léxica (p. 3–4):** coincidencia exacta o por *stemming*/lematización; incluye los modelos booleano, espacio vectorial (`tf·idf`) y probabilísticos (**BM25**).
- **Okapi BM25 (Robertson et al., 1995, p. 5–6):** destaca frente al modelo vectorial clásico por dos mecanismos:
  1. **Saturación de TF:** repeticiones adicionales del mismo término aportan cada vez menos puntuación (escala no lineal).
  2. **Normalización por longitud de documento:** evita beneficiar injustamente a documentos largos.
  - Sigue vigente como *baseline* robusto en *zero-shot*, en sistemas híbridos y como primera etapa previa al *reranking* neuronal (implementado en Lucene, Elasticsearch y Terrier).
- **Entorno Python e instalación (p. 7):** se recomienda **Python `3.11.4`** (usado por PyScripter en la Escuela) o **`3.14.4`**, colocando código y datos en la misma carpeta:

```bash title="Instalación de bm25s (p. 7)"
pip install "bm25s[full]"
```

- **Demo inicial de pizzas (p. 8):** scripts `demo-lexical-index-pizzas-es.py` y `demo-lexical-search-pizzas-es.py`. El indexado pasa a minúsculas, tokeniza, aplica *stemming*, elimina *stopwords* y guarda el índice en disco. La búsqueda carga el índice, preprocesa la consulta igual y recupera los `k` documentos con mayor puntuación BM25 («sabor» **Lucene**). *(Limitación observable: `"quattro formaggi"` no recupera esa pizza por desajuste léxico.)*
- **Variantes de BM25 (p. 8):** `bm25s` implementa **5 variantes** (`robertson`, `atire`, `bm25l`, `bm25+` y `lucene`). Para comparar experimentos de forma rigurosa debe usarse siempre la **misma variante**.

### 1.2. La colección médica NFCorpus (p. 9–20)

- **Origen y tamaño (p. 9–10):** colección de dominio médico con ~9.000 artículos (principalmente PubMed) y ~3.000 consultas de **NutritionFacts.org** (con fuerte desajuste de vocabulario entre lenguaje coloquial y terminología científica). **Limitación importante:** solo incluye **título y *abstract***, no el texto completo.
- **Juicios de relevancia automáticos (p. 9–10):**
  - **`2`:** la respuesta enlaza directamente a un artículo médico.
  - **`1`:** enlaza a otro artículo/respuesta de NutritionFacts que a su vez enlaza al estudio.
  - **`0`:** relación únicamente por tema o etiquetas.
- **Ficheros en `NFCorpus-RI` (p. 20):**
  - `doc_dump.txt`: **5.371** artículos (`id`, URL, título y *abstract*), **con numerosos duplicados**.
  - `NFcorpus-questions-selection.txt`: **354** consultas redactadas en forma de pregunta.
  - `NFcorpus-10-information-needs.txt`: selección de 10 consultas con texto completo y versión *keywordese*.
  - `qrels.txt`: juicios en **formato TREC**: `QUERY_ID  0  DOC_ID  RELEVANCE_LEVEL` (la segunda columna es siempre **`0`**).
  - **Deduplicación obligatoria:** ejecutar en este orden exacto `canonical_deduplication.py` y luego `fix_dataset.py` → genera **`NFCorpus-RI-deduplicated`** (de 5.371 pasa a **3.594** documentos únicos, p. 23).

### 1.3. Indexado, búsqueda y experimento `PLAIN-437` con `bm25s` (p. 21–35)

- **Scripts (p. 21–22):**
  - `create-lexical-index-NFcorpus.py`: genera dos versiones del corpus (*verbatim* para mostrar resultados y texto plano preprocesado para indexar) y guarda el índice en la carpeta **`pubmed/`** (`corpus.jsonl`, `corpus.mmindex.json`, `data.csc.index.npy`, `indices.csc.index.npy`, `indptr.csc.index.npy`, `params.index.json`, `vocab.index.json`, p. 23).
  - `lexical_search_engine.py` y `cli_lexical_search.py`: cargan `pubmed/`, preprocesan la consulta igual que el índice y muestran el **top 10** (`id`, puntuación y título).
- **Prueba con `PLAIN-437` (p. 24–34):**

| Modalidad de consulta (`PLAIN-437`) | Texto de ejemplo | `P@10` (`bm25s`) |
| --- | --- | :---: |
| ***Keywordese*** (p. 26–28) | `juvenile arthritis diet help` | **80 %** (8/10) |
| **Pregunta** (p. 29–31) | `What are the benefits of diet in juvenile rheumatoid arthritis?` | **70 %** (7/10) |
| **Narrativa completa** (p. 32–34) | *«Why there is no research about drugs vs diet among the arthritic children...»* | **0 %** (0/10) |

::: aviso Por qué falla `bm25s` con la consulta narrativa (p. 32, 34)
1. **En consola, no en PyScripter:** el cuadro de diálogo de PyScripter no permite pegar todo el texto largo; ejecutar desde línea de órdenes (`cmd`).
2. **Desajuste y ruido:** lenguaje coloquial frente a terminología médica, *stopwords* que sobreviven y la gran longitud de la consulta diluye el peso de los términos clave.
:::

::: practica Entregable · Sesión 1 (p. 35–37)
- **Consulta asignada por `UO % 3` (p. 35):** `0 → PLAIN-350`, `1 → PLAIN-367`, `2 → PLAIN-455`. Calcular `P@10` en las 3 modalidades e interpretar resultados. *(Opcional: comparar indexando NFCorpus sin deduplicar.)*
- **Evaluación automática (p. 36–37):** usando `NFcorpus-questions-selection.txt` (solo títulos), recuperar los **100 documentos** más relevantes por consulta, calcular **Precisión**, **Exhaustividad (*Recall*)** y **F1** (`2 · (P · R) / (P + R)`), y promediar todas las consultas. Interpretar los números. *(Opcional: contrastar con **`pytrec_eval`**.)*
:::

## 2. Sesión 2 (I) · Búsqueda semántica, embeddings y ChromaDB (p. 39–59) {#sesion-2-semantica}

[Ver diapositivas 39–59](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=39).

```bash title="Paquetes necesarios para la Sesión 2 (p. 39)"
pip install chromadb sentence_transformers hf_xet
```

### 2.1. Búsqueda semántica y sus limitaciones (p. 40–42)

Supera el desajuste de vocabulario (<20 % de coincidencia literal), la sinonimia y la polisemia representando consultas y documentos en un espacio vectorial **denso** (*embeddings* aprendidos; p. ej. *`cover para celular`* ↔ *`carcasas para móviles`*).

**Limitaciones destacadas (p. 42):**
- Alto coste computacional y búsqueda de vecinos aproximada (**HNSW** en ChromaDB).
- **Ventana de contexto limitada:** obliga a trocear documentos largos (*chunking*), con riesgo de descontextualización.
- **Dimensiones reducidas (<1000):** puede aglutinar términos que deben distinguirse (problema en texto legal o *e-commerce*).

### 2.2. ChromaDB y `Multilingual-E5-large` (p. 43–46)

- **ChromaDB (p. 43):** base de datos vectorial de código abierto (local, servidor propio o Chroma Cloud) que soporta búsqueda semántica, texto completo y filtros por metadatos.
- **Demo multilingüe (p. 44):** `demo-chromadb-pizzas-e5.py` usa **`Multilingual-E5-large`** (contexto de **512 tokens ≈ 2.000 caracteres**, 560 M parámetros, **1.024 dimensiones**) sobre pizzas en inglés con consultas en inglés, español, francés e italiano.

::: aviso Prefijos obligatorios en modelos E5 (p. 44)
Al vectorizar con E5 deben anteponerse **`query: `** a las consultas y **`passage: `** a los documentos, porque el modelo fue entrenado de forma asimétrica. **Solo se añaden al generar el embedding**; no se almacenan literalmente en ChromaDB.
:::

- **Indexado de NFCorpus (p. 45–46):**
  - **587 de los 3.594** documentos superan 2.000 caracteres → se truncan por simplicidad (sin *chunking*).
  - Por lentitud sin GPU, se cargan embeddings precalculados desde **`multilingual_e5_large_doc_embeddings.json`** (generados con **`generate_embeddings_NO_EJECUTAR.py`**).
  - Ejecutar `create-semantic-index-NFcorpus.py` → crea la colección **`nfcorpus_e5`** (3.594 ítems).
  - *Nota opcional (p. 45):* **`embeddinggemma-300m`** (300 M parámetros, 768 dim) rinde mejor por tener una ventana de contexto **4× mayor**, pero requiere acceso restringido en HuggingFace.

### 2.3. Resultados en `PLAIN-437` y comparativa `bm25s` vs `ChromaDB` (p. 47–59)

Se ejecuta desde línea de órdenes (`python cli_semantic_search.py`, p. 47). **Importante (p. 49):** ChromaDB usa **HNSW**, cuya construcción **no es completamente determinista** — puede haber ligeras variaciones entre ejecuciones idénticas.

![Tabla comparativa de P@10 entre bm25s y ChromaDB para las tres variantes de consulta](figuras/pagina-058-comparativa-bm25s-chromadb.png)

*Figura 1. Comparativa de `P@10` entre `bm25s` y `ChromaDB` sobre `PLAIN-437` (diapositiva 58). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=58).*

| Tipo de consulta (`PLAIN-437`) | `bm25s` | `ChromaDB` (`E5-large`) | Lectura |
| --- | :---: | :---: | --- |
| ***Keywords*** | **`0,80`** (+14,29 %) | `0,70` | Ventaja sustancial de `bm25s` |
| **Pregunta en lenguaje natural** | **`0,70`** (+16,67 %) | `0,60` | Ventaja sustancial de `bm25s` |
| **Necesidad de información verbosa** | `0,00` | **`0,60`** | `ChromaDB` resiste consultas largas y coloquiales |

- **Regla de interpretación (Spärck-Jones, 1974, p. 58):** una mejora se considera **apreciable si supera el 5 %** y **sustancial si excede el 10 %**. Además, una sola consulta no es representativa: hacen falta cientos o miles para métricas fiables.
- **Entregable (p. 59):** repetir la consulta `UO % 3` en `ChromaDB`, comparar con `bm25s` (inapreciable / apreciable / sustancial) y ejecutar la evaluación automática sobre `NFcorpus-questions-selection.txt`. *(Opcional: probar variantes traducidas al español.)*

## 3. Sesión 2 (II) · Búsqueda híbrida con RRF (p. 60–69) {#busqueda-hibrida-rrf}

Las debilidades del modelo léxico son las fortalezas del semántico y viceversa (p. 61–62). En la **búsqueda híbrida** se indexa la colección en ambos sistemas, se lanza cada consulta a los dos y se fusionan las listas resultantes con **Reciprocal Rank Fusion (`RRF`, Cormack et al., 2009)**. [Ver diapositivas 60–69](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=60).

![Fórmula de Reciprocal Rank Fusion (RRF)](figuras/pagina-063-formula-rrf.png)

*Figura 2. Fórmula de `RRFscore(d ∈ D) = ∑ 1 / (k + r(d))` (diapositiva 63). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=63).*

- **Parámetro `k`:** suaviza las diferencias entre posiciones altas; **`k = 60`** es el valor más habitual en la literatura científica. Si un documento no aparece en una lista, aporta `0`.
- **Ejemplo de las diapositivas — Rotten Tomatoes vs IMDb (p. 64–67):**
  - *L.A. Confidential* (1.ª en RT, ausente en IMDb): `1/(60+1) + 0 = 0,0164`.
  - *El Padrino* (2.ª en ambas): `1/(60+2) + 1/(60+2) = 0,0323`.

![Ranking fusionado con RRF para el ejemplo de Rotten Tomatoes e IMDb](figuras/pagina-067-ranking-rrf-peliculas.png)

*Figura 3. Lista fusionada con RRF (`k = 60`): las películas presentes en ambas listas escalan a las dos primeras posiciones (diapositiva 67). [Ver figura en el PDF](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=67).*

::: practica Entregable · Módulo `hybrid_search_engine.py` y evaluación RRF (p. 68–69)
- Implementar un script CLI análogo a `cli_lexical_search.py` y `cli_semantic_search.py`, apoyado en **`hybrid_search_engine.py`**, que:
  1. Invoque **`lexical_search_engine.py`** y **`semantic_search_engine.py`** pidiendo un **número configurable de candidatos mucho mayor que `k`**.
  2. Fusione y reordene con **RRF implementado por el alumno** y devuelva los **`k` primeros documentos**.
- Evaluar la consulta `UO % 3` (`P@10`) y todo `NFcorpus-questions-selection.txt`, comparar frente a `bm25s` y `ChromaDB`, y responder razonadamente si en NFCorpus la búsqueda híbrida aporta valor.
:::

## 4. Sesión 2 (III) · Retrieval-Augmented Generation (RAG) y evaluación (p. 70–84) {#rag-y-evaluacion}

El flujo **«naive» RAG** (p. 70, 75) recupera los `5–10` documentos más relevantes (léxico, semántico o híbrido), los inserta junto con la pregunta en una plantilla (`rag-prompt.txt`) e invoca un LLM (en el laboratorio: **`gemma4:26b`** servido mediante **Ollama** y gestionado con **LiteLLM**; requiere **VPN** fuera de UniOvi). [Ver diapositivas 70–84](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=70).

- **Ficheros de la demo (p. 75):** `rag_utils.py`, `rag_demo.py` y `rag-prompt.txt`.
- **Ingeniería de *prompts* (p. 74):** no escala bien manualmente; frameworks citados: **LangChain** y **DSPy** (enfoque declarativo).

### 4.1. Prompt y contrato JSON de la demo RAG (p. 71–73)

Reglas principales del prompt `rag-prompt.txt`: responder **solo** con evidencias de los pasajes recuperados, citar siempre `[DOC-ID]`, distinguir evidencia **directa** de **indirecta**, incluir limitaciones/contradicciones/efectos adversos, no inventar datos y mantener coherencia estricta entre las citas del texto y el array `relevant_passages`.

```json title="Formato JSON obligatorio de salida (p. 73)"
{
  "question": "<<QUESTION>>",
  "relevant_passages": ["passage-id-1", "passage-id-2"],
  "answer": "An evidence-based answer with citations such as [passage-id-1]."
}
```

*(Sin cercas Markdown ni texto antes o después; saltos de párrafo como `\n\n`; si ningún pasaje sirve, `relevant_passages: []` explicando el vacío en `answer`.)*

### 4.2. Evaluación de sistemas RAG (p. 76–83)

Comparar la respuesta generada por `gemma4:26b` (p. 76, 78) con los juicios `qrels` de `PLAIN-437` (p. 77) y la respuesta humana de referencia escrita por el Dr. Michael Greger en NutritionFacts.org (p. 79).

- **Métricas automáticas frente a referencia humana (p. 80):** **`BERTScore`**, **`BLEURT`** y **`COMET`**.
- **LLM como juez (*LLM-as-a-judge*, p. 80–81):** frameworks sistemáticos **`Ragas`** y **`TrueLens`** (o *TruLens* en su grafía habitual). El prompt evaluador de la diapositiva 81 puntúa de **`1` a `5`** cuatro criterios en formato JSON (`question`, `criteria: [{criterion, score, comments}]`):
  1. **`Grounding`:** ¿respaldada por las fuentes recuperadas?
  2. **`Faithfulness`:** ¿libre de alucinaciones o contenido inventado?
  3. **`Completeness`:** ¿cubre todos los aspectos relevantes?
  4. **`Nuggets`:** ¿incluye correctamente los hechos atómicos clave?

::: aviso Limitaciones y «lo que no hemos visto» (p. 82–83)
Evaluar RAG es complejo porque interactúan preprocesamiento, modelo de embeddings, reformulación de consulta y generación del LLM. En los laboratorios solo se han usado **títulos y *abstracts*** cortos; trabajar con artículos completos es trivial en búsqueda léxica pero exige ***chunking*** en modelos semánticos (introduciendo descontextualización).
:::

## Síntesis, cobertura y referencias {#sintesis}

- **Cobertura:** diapositivas reales **1–84** completas (Sesión 1 p. 2–38, Sesión 2 semántica p. 39–59, híbrida/RRF p. 60–69, RAG y evaluación p. 70–84).
- **Figuras originales extraídas (3):** `pagina-058-comparativa-bm25s-chromadb.png` (p. 58), `pagina-063-formula-rrf.png` (p. 63), `pagina-067-ranking-rrf-peliculas.png` (p. 67).
- **Erratas y detalles detectados en el PDF original:**
  - En la **diapositiva 24**, el texto nombra `cli-lexical-search-NFcorpus`, mientras que en las **p. 21–22** y **p. 68** figura como `cli_lexical_search.py`.
  - En la **diapositiva 66–67**, la película *El retorno del Rey / La Comunidad del Anillo* aparece abreviada como `ESDA` (en p. 64 figura correctamente como `ESDLA`).
  - En la **diapositiva 80**, el framework aparece escrito `TrueLens` (nombre oficial del proyecto: *TruLens*).
  - En la **diapositiva 41**, se lee *«dentro del textos»* (errata tipográfica).
  - En las **p. 9–10, 18–19**, se repiten diapositivas incrementales de presentación de NFCorpus; toda su información única queda consolidada en §1.2.
- **PDF original:** [Repositorios de Información - Recuperación de información - Laboratorios 2026_2027.pdf](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf) ([p. 7](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=7) · [p. 20](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=20) · [p. 35](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=35) · [p. 39](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=39) · [p. 44](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=44) · [p. 58](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=58) · [p. 63](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=63) · [p. 68](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=68) · [p. 71](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=71) · [p. 81](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf#page=81)).
