---
bloque: 04-recuperacion-informacion
unidad: 04-laboratorios
id_unidad: recuperacion-informacion-laboratorios
fuente_pdf: Repositorios de Información - Recuperación de información - Laboratorios 2026_2027.pdf
paginas_revisadas: 1-84
estado: Activa
cargar_cuando: Implementación o revisión de scripts Python de Recuperación de Información (bm25s, ChromaDB, embeddings E5, búsqueda híbrida RRF, prompts/salida JSON de RAG y evaluación automática sobre NFCorpus)
---

# Reglas de código — Laboratorios de Recuperación de información

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** fijar los requisitos verificables de código, preprocesamiento, contratos de salida y evaluación exigidos en los laboratorios de Recuperación de Información sobre **NFCorpus**.
- **Reglas críticas (máxima prioridad):** `IR-L04-MUST-01` (deduplicar NFCorpus antes de indexar), `IR-L04-MUST-02` (preprocesamiento coherente entre indexado y consulta en `bm25s`), `IR-L04-MUST-03` (prefijos `query: ` / `passage: ` en E5 sin almacenarlos en ChromaDB), `IR-L04-MUST-04` (búsqueda híbrida RRF pidiendo `>> k` candidatos a cada motor), `IR-L04-MUST-05` (salida JSON estricta sin cercas Markdown en RAG).
- **Dependencias con otras fichas:** ninguna (`01-teoria`, `02-ultraresumida` y `03-seminarios` no añaden reglas de API/código).

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `IR-L04-MUST-01` | Ejecutar `canonical_deduplication.py` y después `fix_dataset.py` para generar y usar `NFCorpus-RI-deduplicated` antes de indexar NFCorpus. | Pipeline de datos / indexado | Comprobar que se indexan `3594` documentos deduplicados y no los `5371` originales | `PDF p. 20, 23`, `unidad.md#sesion-1-bm25` |
| `IR-L04-MUST-02` | Aplicar en `bm25s` los **mismos pasos de preprocesamiento** (minúsculas, eliminación de *stopwords*, *stemming* y tokenización) tanto al indexar como al consultar. | Scripts de búsqueda léxica | Revisar que consulta e índice comparten pipeline de preprocesamiento | `PDF p. 8, 21–22`, `unidad.md#sesion-1-bm25` |
| `IR-L04-MUST-03` | Anteponer `query: ` a consultas y `passage: ` a documentos únicamente al vectorizar con `Multilingual-E5-large`, sin guardar el prefijo literalmente en ChromaDB. | Scripts de embeddings / ChromaDB | Confirmar que el texto almacenado en ChromaDB no incluye el prefijo y sí se pasa al codificador E5 | `PDF p. 44`, `unidad.md#sesion-2-semantica` |
| `IR-L04-MUST-04` | En `hybrid_search_engine.py`, solicitar a `lexical_search_engine.py` y `semantic_search_engine.py` un número configurable de candidatos **mucho mayor que `k`**, fusionar con RRF implementado localmente y devolver los `k` primeros. | Búsqueda híbrida | Verificar parámetro configurable de candidatos (`>> k`), fórmula RRF `∑ 1/(k_rrf + r(d))` y recorte final a `k` | `PDF p. 63, 68`, `unidad.md#busqueda-hibrida-rrf` |
| `IR-L04-MUST-05` | En la demo RAG, exigir y devolver **únicamente** un objeto JSON válido con las claves exactas `question`, `relevant_passages` y `answer` (sin cercas Markdown ni texto alrededor). | Prompt y parser RAG | Validar JSON con `json.loads()` y comprobar claves exactas y coherencia 1:1 entre citas `[ID]` en `answer` y `relevant_passages` | `PDF p. 72–73`, `unidad.md#rag-y-evaluacion` |
| `IR-L04-MUST-06` | En la evaluación automática sobre `NFcorpus-questions-selection.txt`, recuperar los **100** primeros documentos por consulta y promediar Precisión, Exhaustividad y F1 sobre todas las consultas. | Scripts de evaluación | Confirmar `top_k = 100` y cálculo de medias de P, R y F1 | `PDF p. 36–37, 59, 69`, `unidad.md#sesion-1-bm25` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `IR-L04-CONV-01` | Instalar dependencias exactas del laboratorio en Python `3.11.4` o `3.14.4`. | `pip install "bm25s[full]"` y `pip install chromadb sentence_transformers hf_xet` | Entorno Python | `PDF p. 7, 39`, `unidad.md#sesion-1-bm25` |
| `IR-L04-CONV-02` | Colocar los archivos de código y datos de ejemplo en la misma carpeta. | `NFCorpus-RI-deduplicated` junto a los scripts `.py` | Organización de proyecto | `PDF p. 7`, `unidad.md#sesion-1-bm25` |
| `IR-L04-CONV-03` | Usar `k = 60` como parámetro por defecto de suavizado en Reciprocal Rank Fusion (`RRF`). | `rrf_score += 1.0 / (60 + rank)` | `hybrid_search_engine.py` | `PDF p. 63, 65`, `unidad.md#busqueda-hibrida-rrf` |
| `IR-L04-CONV-04` | Respetar el formato TREC de 4 columnas al leer `qrels.txt` (segunda columna siempre `0`). | `QUERY_ID 0 DOC_ID RELEVANCE_LEVEL` | Parser de evaluación | `PDF p. 20`, `unidad.md#sesion-1-bm25` |
| `IR-L04-CONV-05` | Usar la **misma variante** de BM25 (`robertson`, `atire`, `bm25l`, `bm25+` o `lucene`) al comparar experimentos. | `method="lucene"` | Evaluación léxica | `PDF p. 8`, `unidad.md#sesion-1-bm25` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `IR-L04-NO-01` | Ejecutar `generate_embeddings_NO_EJECUTAR.py` en equipos sin GPU durante el laboratorio. | Generar embeddings para 3.594 documentos resulta muy lento en CPU. | Cargar los embeddings precalculados desde `multilingual_e5_large_doc_embeddings.json`. | `PDF p. 45`, `unidad.md#sesion-2-semantica` |
| `IR-L04-NO-02` | Comparar sistemas usando variantes distintas de BM25 sin documentarlo. | Las diferencias en `idf` o normalización de longitud falsean la reproducibilidad experimental. | Fijar la misma variante (p. ej. `lucene`) en todas las pruebas comparadas. | `PDF p. 8`, `unidad.md#sesion-1-bm25` |
| `IR-L04-NO-03` | Incluir texto libre, cercas ```` ```json ```` o citas inventadas/inconsistentes en la salida RAG. | Rompe el contrato JSON y viola las reglas de fundamentación y trazabilidad del prompt. | Devolver JSON puro con solo los IDs presentes en los pasajes recuperados y efectivamente citados (o `[]` si no hay evidencia). | `PDF p. 72–73`, `unidad.md#rag-y-evaluacion` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### `IR-L04-MUST-03` — Prefijos en `Multilingual-E5-large`

**PROHIBIDO (MAL):**

```python
# Vectorizar sin prefijos o almacenar literalmente "passage: " en ChromaDB
emb = model.encode(doc_text)
collection.upsert(ids=[doc_id], documents=[f"passage: {doc_text}"], embeddings=[emb])
```

**OBLIGATORIO (BIEN):**

```python
# Añadir el prefijo solo al vectorizar; guardar el texto limpio en ChromaDB
emb_doc = model.encode(f"passage: {doc_text}")
collection.upsert(ids=[doc_id], documents=[doc_text], embeddings=[emb_doc])
emb_q = model.encode(f"query: {query_text}")
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `IR-L04-IF-01` | Se ejecutan consultas narrativas largas en `cli_lexical_search.py` o `cli_semantic_search.py`. | Ejecutar el script desde línea de órdenes (`cmd`) en lugar del cuadro de diálogo de PyScripter. | `PDF p. 32, 47, 55`, `unidad.md#sesion-1-bm25` |
| `IR-L04-IF-02` | Ningún pasaje recuperado respalda la respuesta en el flujo RAG. | Devolver `relevant_passages: []` y explicar la falta de evidencia dentro de `answer`. | `PDF p. 72–73`, `unidad.md#rag-y-evaluacion` |
| `IR-L04-IF-03` | Se accede al servidor Ollama/LiteLLM del laboratorio desde fuera de UniOvi. | Conectarse previamente mediante la VPN de UniOvi. | `PDF p. 75`, `unidad.md#rag-y-evaluacion` |
| `IR-L04-IF-04` | Se evalúa una diferencia relativa entre dos sistemas de RI. | Calificarla como **apreciable** solo si supera el 5 % y **sustancial** si supera el 10 % (Spärck-Jones, 1974). | `PDF p. 58–59, 69`, `unidad.md#sesion-2-semantica` |

## 6. Contratos técnicos exactos

- **Arquitectura y módulos:**
  - Léxico: `create-lexical-index-NFcorpus.py` → `pubmed/` (`corpus.jsonl`, `corpus.mmindex.json`, `data.csc.index.npy`, `indices.csc.index.npy`, `indptr.csc.index.npy`, `params.index.json`, `vocab.index.json`); consulta con `lexical_search_engine.py` y `cli_lexical_search.py`.
  - Semántico: `create-semantic-index-NFcorpus.py` → colección ChromaDB `nfcorpus_e5`; consulta con `semantic_search_engine.py` y `cli_semantic_search.py`.
  - Híbrido: `hybrid_search_engine.py` reutilizando ambos motores + CLI análoga.
  - RAG: `rag_utils.py`, `rag_demo.py`, `rag-prompt.txt`.
- **Salida JSON del evaluador LLM-as-a-judge (p. 81):** `question` (string) y `criteria` (lista de objetos con `criterion` ∈ {`Grounding`, `Faithfulness`, `Completeness`, `Nuggets`}, `score` entero/numérico `1–5` y `comments` string).
- **Dependencias permitidas/prohibidas entre paquetes:** No aplica en esta unidad más allá de reutilizar `lexical_search_engine.py` y `semantic_search_engine.py` desde `hybrid_search_engine.py`.

## 7. Excepciones, transacciones y ciclo de vida

No aplica en esta unidad (scripts de indexado, búsqueda y evaluación en Python sin transacciones ACID).

## 8. Límites, erratas y ambigüedades de la fuente

- En `PDF p. 24` se nombra `cli-lexical-search-NFcorpus`, mientras que en `p. 21–22, 68` figura `cli_lexical_search.py`.
- `ChromaDB` emplea **HNSW**, cuya construcción no es totalmente determinista; pequeñas variaciones entre ejecuciones idénticas son esperables (`PDF p. 49`).
- De los `3594` documentos deduplicados de NFCorpus, **`587`** superan los `2000` caracteres (`~512` tokens) y se truncan en `Multilingual-E5-large` al no aplicarse *chunking* (`PDF p. 45`).
- En `PDF p. 80` se escribe `TrueLens` (nombre oficial habitual: *TruLens*).
- El PDF no publica el código fuente completo de `lexical_search_engine.py`, `semantic_search_engine.py` ni `rag_utils.py`: no inventes firmas de funciones concretas que no estén en el enunciado.

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `IR-L04-MUST-01`: se indexa `NFCorpus-RI-deduplicated` (`3594` docs) tras ejecutar `canonical_deduplication.py` y `fix_dataset.py`.
- [ ] `PASS / FAIL` — `IR-L04-MUST-02`: `bm25s` preprocesa consulta e índice exactamente con los mismos pasos.
- [ ] `PASS / FAIL` — `IR-L04-MUST-03`: prefijos `query: ` y `passage: ` aplicados solo al vectorizar con E5, no almacenados en ChromaDB.
- [ ] `PASS / FAIL` — `IR-L04-MUST-04`: `hybrid_search_engine.py` pide `>> k` candidatos a ambos motores, aplica RRF propio y recorta a `k`.
- [ ] `PASS / FAIL` — `IR-L04-MUST-05`: la salida RAG es JSON puro con `question`, `relevant_passages`, `answer` y coherencia estricta de citas.
- [ ] `PASS / FAIL` — `IR-L04-MUST-06`: la evaluación automática recupera `top 100` por consulta en `NFcorpus-questions-selection.txt` y promedia P, R y F1.
- [ ] `PASS / FAIL` — `IR-L04-CONV-03`: `RRF` usa `k = 60` por defecto.
- [ ] `PASS / FAIL` — `IR-L04-NO-01`: no se invoca `generate_embeddings_NO_EJECUTAR.py` en la práctica estándar sin GPU.
- [ ] `PASS / FAIL` — `IR-L04-NO-02`: la variante de BM25 se mantiene idéntica en todas las comparativas.
- [ ] `PASS / FAIL` — `IR-L04-NO-03`: ausencia de cercas Markdown o citas no respaldadas en respuestas RAG.
- [ ] `PASS / FAIL` — `IR-L04-IF-01`: consultas largas lanzadas desde `cmd` (o `N/A`).
- [ ] `PASS / FAIL` — `IR-L04-IF-02`: si ningún pasaje respalda la respuesta, `relevant_passages` es `[]` (o `N/A`).
- [ ] `PASS / FAIL` — `IR-L04-IF-04`: diferencias interpretadas con umbrales 5 % / 10 % (o `N/A`).
