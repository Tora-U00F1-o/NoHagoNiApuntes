---
asignatura: Repositorios de Información
titulo: Recuperación de información — Teoría — resumen
resumen: Síntesis rápida de la teoría completa de RI: conceptos base, RI vs SGBD, preprocesamiento, archivos invertidos, TF·IDF, modelos (léxicos, densos, dispersos, late-interaction), two-stage retrieval, RAG/GenIR/AIR y evaluación.
fuente: Repositorios de Información - Recuperación de información - Teoría 2026_27 - Español - Apuntes.pdf
---

# Recuperación de información — Teoría: resumen

La **recuperación de información (RI)** diseña sistemas automatizados que ayudan al usuario a localizar documentos relevantes ante una **necesidad de información**, expresada como una **consulta** en texto libre (búsqueda *ad hoc*). A diferencia de un **SGBD** —que almacena datos estructurados, exige lenguajes formales y devuelve coincidencias exactas sin orden inherente (`sort`)—, un sistema RI trabaja con texto poco o nada estructurado, aplica coincidencia **aproximada** y **ordena por relevancia** (`rank`).

El **modelo conceptual** sigue tres fases: **recolección → indexado → recuperación y ranking**. Durante el indexado se decide si usar vocabulario controlado o extraído del texto, texto completo o parcial y si aprovechar estructura/metadatos.

## Preprocesamiento y búsqueda léxica

- **Preprocesamiento:** **tokenización** (complicada por puntuación, multipalabras e idiomas sin espacios), eliminación selectiva de **palabras vacías** (no siempre deseable: *«Ser o no ser»*, *Cadena SER*), ***case folding***, ***stemming*** (riesgo de *overstemming*) frente a **lematización** (análisis morfosintáctico, preferible si es posible).
- **Desajuste de vocabulario:** dos personas usan el mismo término **<20 %** de las veces; además, **10–15 %** de las consultas web contienen errores ortográficos/tipográficos.
- **PLN útil:** *NER*, sintagmas nominales, *entity linking* (wikificación), *POS tagging* y *WSD* (algoritmo de Lesk + synsets de WordNet).
- **Archivo invertido:** tabla hash con el vocabulario → listas de *postings* con documentos (y frecuencias `tf`). Invierte *documento → términos*.
- **Ponderación `TF·IDF`:** combina importancia local (`tf`, Luhn) y capacidad discriminativa global (`idf = log(N / n(t))`, Spärck-Jones; vale `0` si el término aparece en todos los documentos).
- **Limitación léxica:** sufre desajuste de vocabulario, sinonimia y polisemia. La expansión con ***pseudo-relevance feedback*** puede provocar ***query drift***.

## Modelos de RI y arquitecturas modernas

Todo modelo define `(D, Q, R(d, q))`.

| Familia | Representación y ranking | Fortalezas / límites |
| --- | --- | --- |
| **Léxicos** | **Booleano** (dicotómico, sin orden), **espacio vectorial** (`TF·IDF` + coseno ∈ [0,1]), **probabilístico** (**`BM25`**: saturación de TF y longitud). | Rápidos, exactos en términos específicos y buen *baseline* *zero-shot*; ciegos a sinónimos. |
| **Densos (semánticos)** | Embeddings de baja dimensión (`LSI/LSA`, Word2Vec, GloVe, FastText, BERT) + búsqueda **ANN**. | Superan el desajuste de vocabulario; coste alto, peor fuera de dominio y límite teórico de un único vector. |
| **Dispersos neuronales** | **SPLADE** (vectores dispersos en el vocabulario expandidos por BERT) + producto escalar; *DocT5Query*. | Eficientes, interpretables y semánticos. |
| ***Late-interaction*** | **ColBERT** (un vector por token, comparación token a token). | Alta precisión; sirve como *first-stage* o *reranker*. |

- ***Two-stage retrieval*:** etapa rápida (*first-stage*, p. ej. `BM25`) + **reranker** costoso (`ColBERT`, `monoT5`, `RankGPT`).
- **Búsqueda híbrida:** fusiona ranking léxico y denso, habitualmente con **RRF (*Reciprocal Rank Fusion*)**, sin necesitar puntuaciones comparables.
- **RAG, GenIR y AIR:** **RAG** inyecta pasajes recuperados en el *prompt* de un LLM para responder con fuentes (ojo a las alucinaciones extrínsecas por mal contexto). **GenIR** abarca generación directa de IDs de documento y generación fiable de respuestas. **Agentic IR (`AIR`)** planifica múltiples búsquedas iterativas para resolver tareas completas.

## Evaluación y enlaces de estudio

Las colecciones estandarizadas (Cranfield, **TREC**, **BEIR** *zero-shot*) reúnen **documentos, necesidades de información y juicios de relevancia** (manuales o por *pooling*). Con aciertos (`C`), falsos positivos (`B`) y perdidos (`A`), se calculan **Precisión** = `C / (B + C)` y **Exhaustividad** = `C / (A + C)`, siempre juntas (p. ej. curvas P–R). En RAG/agentes se evalúa fundamentación y cobertura de hechos (*nuggets* en **FreshStack**, corpus fijo en **BrowseComp-Plus**). Los LLMs como jueces reducen coste pero requieren validación humana por riesgo de sesgos.

- Apuntes completos: [Recuperación de información — Teoría](?u=repositorios-informacion%2Frecuperacion-informacion-teoria)
- Apartados clave: [Introducción y RI vs SGBD](?u=repositorios-informacion%2Frecuperacion-informacion-teoria#introduccion) · [Preprocesamiento y PLN](?u=repositorios-informacion%2Frecuperacion-informacion-teoria#preprocesamiento) · [Búsqueda léxica y TF·IDF](?u=repositorios-informacion%2Frecuperacion-informacion-teoria#busqueda-lexica) · [Modelos de RI](?u=repositorios-informacion%2Frecuperacion-informacion-teoria#modelos-ri) · [Two-stage, híbrida y RAG](?u=repositorios-informacion%2Frecuperacion-informacion-teoria#two-stage-retrieval) · [Evaluación](?u=repositorios-informacion%2Frecuperacion-informacion-teoria#evaluacion) · [Qué debes dominar](?u=repositorios-informacion%2Frecuperacion-informacion-teoria#niveles-dominio)
- PDF original: [Repositorios de Información - Recuperación de información - Teoría 2026_27 - Español - Apuntes.pdf](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf) ([p. 10](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=10) · [p. 35](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=35) · [p. 38](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=38) · [p. 54](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=54) · [p. 60](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Teor%C3%ADa%202026_27%20-%20Espa%C3%B1ol%20-%20Apuntes.pdf#page=60))
- Versión ultraresumida: [Teoría ultraresumida](?u=repositorios-informacion%2Frecuperacion-informacion-ultraresumida)
