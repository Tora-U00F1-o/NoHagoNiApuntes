---
asignatura: Repositorios de Información
titulo: Teoría ultraresumida — resumen
resumen: Esquema relámpago de las 122 diapositivas ultraresumidas de RI: 7 bloques, advertencias clave, dinámicas Think-Pair-Share y las 7 dimensiones de evaluación en GenIR.
fuente: Repositorios de Información - Recuperación de información - Teoría 2026_27 - Español - Ultra resumida .pdf
---

# Teoría ultraresumida: resumen

Las **122 diapositivas ultraresumidas** sintetizan el mismo temario que los [apuntes extensos de Teoría](?u=repositorios-informacion%2Frecuperacion-informacion-teoria) en 7 bloques rápidos, acompañados de 5 actividades *Think-Pair-Share*:

| Bloque | Diapositivas | Claves rápidas |
| --- | --- | --- |
| **1. Introducción** | p. 3–28 | RI vs SGBD, búsqueda *ad hoc*, necesidad vs consulta (*Promptriever*, necesidades disfuncionales), relevancia (4 humanas + 2 de sistema), modelo conceptual y 3 decisiones de indexado. |
| **2. Preprocesamiento** | p. 29–47 | Tokenización (MWE), *stopwords* (caso `ser`/Riloff), *case-folding*, *stemming* (*overstemming*) vs lematización, 10–15 % errores, deduplicación y PLN (NER, *entity linking*, POS, WSD). |
| **3. Búsqueda léxica** | p. 48–72 | Archivo invertido, ejemplo pizzas (`AND`/`OR`), similitud de conjuntos (Dice, Jaccard, coseno, solapamiento), `tf`, `idf` (**no traducir**), `TF·IDF`, desajuste 10–20 %, *pseudo-relevance feedback* y *query drift*. |
| **4. Modelos de RI** | p. 73–89 | `(D, Q, R(d, q))`; 4 familias *first-stage*: **léxicos** (booleano, espacio vectorial, `BM25`), **densos** (embeddings), **dispersos** (`SPLADE`, `DocT5Query`) y ***late-interaction*** (`ColBERT`). |
| **5. *Two-stage retrieval*** | p. 90–98 | *Rerankers* (`ColBERT`, `monoT5`, `RankGPT`), **búsqueda híbrida** (`RRF`), **RAG** (citas con baja precisión según Liu et al., 2023), **GenIR** y **AIR**. |
| **6. Evaluación** | p. 99–113 | *Online* vs *offline*, colecciones (Cranfield, TREC, BEIR *zero-shot*), `Precisión = C/(B+C)`, `Exhaustividad = C/(A+C)`, `P@n`/`MAP`/`MRR`/`nDCG`, LLM-as-a-judge y **7 dimensiones de GenIR**. |
| **7. Temas relacionados** | p. 114–122 | ML (K-medias, `LDA`, clasificación), minería de textos/web (`webIR`), Web Semántica (`RDF`/`SPARQL`/grafos de conocimiento), LLMs, ética y sostenibilidad. |

## 7 dimensiones para evaluar GenIR (diapositiva 112)

1. **Fundamentación (*grounding*)** · 2. **Respaldo de hechos concretos** · 3. **Fidelidad** · 4. **Completitud y cobertura** · 5. **Diversidad y novedad** · 6. **Ausencia de redundancia** · 7. **Claridad y utilidad**.

## Enlaces de estudio

- Unidad ultraresumida completa: [Teoría ultraresumida](?u=repositorios-informacion%2Frecuperacion-informacion-ultraresumida)
- Apartados: [Introducción](?u=repositorios-informacion%2Frecuperacion-informacion-ultraresumida#introduccion) · [Preprocesamiento](?u=repositorios-informacion%2Frecuperacion-informacion-ultraresumida#preprocesamiento) · [Búsqueda léxica](?u=repositorios-informacion%2Frecuperacion-informacion-ultraresumida#busqueda-lexica) · [Modelos](?u=repositorios-informacion%2Frecuperacion-informacion-ultraresumida#modelos-ri) · [Two-stage](?u=repositorios-informacion%2Frecuperacion-informacion-ultraresumida#two-stage-retrieval) · [Evaluación](?u=repositorios-informacion%2Frecuperacion-informacion-ultraresumida#evaluacion) · [Temas relacionados](?u=repositorios-informacion%2Frecuperacion-informacion-ultraresumida#temas-relacionados)
- PDF original: [Repositorios de Información - Recuperación de información - Teoría 2026_27 - Español - Ultra resumida .pdf](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Ultra%20resumida%20.pdf)
- Versión extensa: [Recuperación de información — Teoría](?u=repositorios-informacion%2Frecuperacion-informacion-teoria)
