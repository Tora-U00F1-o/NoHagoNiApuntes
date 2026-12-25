---
asignatura: Repositorios de Información
titulo: Laboratorios de Recuperación de información — resumen
resumen: Síntesis práctica de las dos sesiones de laboratorio sobre NFCorpus: bm25s, ChromaDB + Multilingual-E5, búsqueda híbrida RRF, naive RAG (JSON + Ollama/LiteLLM) y evaluación automática.
fuente: Repositorios de Información - Recuperación de información - Laboratorios 2026_2027.pdf
---

# Laboratorios de Recuperación de información: resumen

Las prácticas trabajan sobre **NFCorpus** (artículos médicos de PubMed —solo título y *abstract*— y preguntas de NutritionFacts.org, con juicios TREC `QUERY_ID 0 DOC_ID REL` en `qrels.txt`). Antes de indexar se deduplican los 5.371 documentos hasta **3.594** ejecutando `canonical_deduplication.py` y `fix_dataset.py`.

## Comparativa de enfoques en los laboratorios

| Etapa | Herramienta / técnica | Clave práctica | `P@10` en `PLAIN-437` |
| --- | --- | --- | --- |
| **Léxica** | **`bm25s`** (sabor `lucene`) | Saturación TF + longitud; 5 variantes; ejecutar consultas largas por CLI. | *Keywords*: **0,80** · Pregunta: **0,70** · Narrativa: **0,00** |
| **Semántica** | **`ChromaDB`** + **`Multilingual-E5-large`** | Prefijos **`query: `** / **`passage: `** solo al vectorizar; HNSW no determinista; 512 tokens (587 docs truncados). | *Keywords*: **0,70** · Pregunta: **0,60** · Narrativa: **0,60** |
| **Híbrida** | **`hybrid_search_engine.py`** + **`RRF`** | `∑ 1/(k + r(d))` con **`k = 60`**; pedir `>> k` candidatos a cada motor y reordenar. | A implementar y evaluar en el entregable |
| **RAG** | **`rag_demo.py`** + `rag-prompt.txt` + Ollama/LiteLLM | Respuesta basada **solo** en pasajes, citas `[DOC-ID]`, salida JSON estricta (`question`, `relevant_passages`, `answer`). | Evaluado con `BERTScore`/`BLEURT`/`COMET` y LLM-as-a-judge |

## Entregable y reglas de interpretación

- **Consulta individual (`UO % 3`):** `0 → PLAIN-350`, `1 → PLAIN-367`, `2 → PLAIN-455` (`P@10` en léxica, semántica e híbrida).
- **Evaluación automática:** `NFcorpus-questions-selection.txt`, **top 100** por consulta, media de **Precisión**, **Exhaustividad** y **F1** (opcional: `pytrec_eval`).
- **Umbrales (Spärck-Jones, 1974):** mejora **apreciable > 5 %**, **sustancial > 10 %**.
- **RAG (`LLM-as-a-judge`, escala 1–5):** criterios **`Grounding`**, **`Faithfulness`**, **`Completeness`** y **`Nuggets`** (frameworks `Ragas` / `TrueLens`).

## Enlaces de estudio

- Apuntes completos: [Laboratorios de RI](?u=repositorios-informacion%2Frecuperacion-informacion-laboratorios)
- Apartados: [Sesión 1: BM25](?u=repositorios-informacion%2Frecuperacion-informacion-laboratorios#sesion-1-bm25) · [Sesión 2: ChromaDB](?u=repositorios-informacion%2Frecuperacion-informacion-laboratorios#sesion-2-semantica) · [Híbrida con RRF](?u=repositorios-informacion%2Frecuperacion-informacion-laboratorios#busqueda-hibrida-rrf) · [RAG y evaluación](?u=repositorios-informacion%2Frecuperacion-informacion-laboratorios#rag-y-evaluacion)
- PDF original: [Repositorios de Información - Recuperación de información - Laboratorios 2026_2027.pdf](Repositorios%20de%20Informaci%C3%B3n%20-%20Recuperaci%C3%B3n%20de%20informaci%C3%B3n%20-%20Laboratorios%202026_2027.pdf)
