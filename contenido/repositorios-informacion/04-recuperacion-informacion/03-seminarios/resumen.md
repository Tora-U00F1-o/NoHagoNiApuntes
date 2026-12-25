---
asignatura: Repositorios de Información
titulo: Seminarios de Recuperación de información — resumen
resumen: Guía rápida de los 6 ejercicios de seminario de RI (pizzas d1–d5 y evaluación P@k/R@k) con fórmulas y resultados clave.
fuente: Repositorios - Seminarios 2022_23 - Español.pdf
---

# Seminarios de Recuperación de información: resumen

Los **6 ejercicios de seminario** cubren el flujo completo clásico de RI sobre 5 descripciones de pizzas (`d1`–`d5`) y un caso de evaluación (`100` documentos, `5` relevantes):

| Ejercicio | Página | Tarea | Resultado clave (resolución didáctica) |
| --- | :---: | --- | --- |
| **1** | p. 2 | Normalización y vocabulario | **26** términos únicos (minúsculas, sin *stopwords*, con *stemming*) |
| **2** | p. 3 | Matriz documento-término booleana | Celdas binarias `0/1` (sin frecuencias) |
| **3** | p. 4 | Operaciones booleanas sobre la matriz | `q1`: **`{d1, d3, d4, d5}`** · `q2`: **`{d1}`** · `q3`: **`{d3, d4, d5}`** |
| **4** | p. 5 | `tf`, `idf` e índice invertido | `idf = log₁₀(5/df)` → `0,6990` (df=1), `0,0000` (df=5: `pizz`, `prepar`, `tomat`) |
| **5** | p. 6 | Coseno y **Okapi BM25** (opcional) | Consulta `"aceitunas tomate orégano"`: ranking **`d1 > d4 > d2 > d5 > d3`** en ambos |
| **6** | p. 7 | `P@k`, `R@k` y curva P–R | `P@1=1,0`, `R@1=0,2` · `P@5=0,6`, `R@5=0,6` · `P@10=0,5`, `R@10=1,0` |

## Fórmulas clave

- **IDF (p. 5):** `idf(t, D) = log(N / ∣{d ∈ D : t ∈ d}∣)` (en `N = 5`, si aparece en todos vale `0`).
- **Similitud del coseno (p. 6):** `(∑ Aᵢ·Bᵢ) / (√(∑ Aᵢ²) · √(∑ Bᵢ²))` (en `tf·idf` siempre en `[0, 1]`).
- **Okapi BM25 (opcional, p. 6):** con `k₁=1,2`, `b=0,75`, variante Lucene evita `idf < 0` en colecciones muy pequeñas.
- **Evaluación en `k` (p. 7):** `P@k = C / k`, `R@k = C / ∣D*∣`; la curva P–R grafica `(R@k, P@k)`.

## Enlaces de estudio

- Seminarios completos y soluciones: [Seminarios de RI](?u=repositorios-informacion%2Frecuperacion-informacion-seminarios)
- Ejercicios: [Ej. 1](?u=repositorios-informacion%2Frecuperacion-informacion-seminarios#ejercicio-1) · [Ej. 2](?u=repositorios-informacion%2Frecuperacion-informacion-seminarios#ejercicio-2) · [Ej. 3](?u=repositorios-informacion%2Frecuperacion-informacion-seminarios#ejercicio-3) · [Ej. 4](?u=repositorios-informacion%2Frecuperacion-informacion-seminarios#ejercicio-4) · [Ej. 5](?u=repositorios-informacion%2Frecuperacion-informacion-seminarios#ejercicio-5) · [Ej. 6](?u=repositorios-informacion%2Frecuperacion-informacion-seminarios#ejercicio-6)
- PDF original: [Repositorios - Seminarios 2022_23 - Español.pdf](Repositorios%20-%20Seminarios%202022_23%20-%20Espa%C3%B1ol.pdf)
