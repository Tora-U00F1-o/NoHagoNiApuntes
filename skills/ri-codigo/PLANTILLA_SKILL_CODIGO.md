# Plantilla estricta de ficha de código (`ri-codigo`)

Copia esta estructura al crear cualquier ficha en `skills/ri-codigo/bloques/<bloque>/<prefijo>-<slug>.md`. Sustituye todos los marcadores `<...>` por datos verificados en el PDF y la `unidad.md` real. Elimina únicamente las subsecciones que de verdad no apliquen al documento (indicándolo con una línea breve «No aplica en esta unidad»). **No inventes reglas que no estén respaldadas por la fuente.**

Convención de IDs:

- `<BLOQUE>`: `JDBC`, `JPA`, `NOSQL`, `IR`.
- `<UNI>`: código corto y único de la unidad (p. ej. `U01`, `U03`, `U03_2`, `JP03`, `JP05`).
- `<NN>`: número correlativo de dos dígitos (`01`, `02`, ...).
- Prefijos: `MUST` (obligatorio), `CONV` (convención), `NO` (prohibido), `IF` (condicional).

---

```markdown
---
bloque: <01-jdbc | 02-jpa | 03-nosql | 04-recuperacion-informacion>
unidad: <prefijo-carpeta-unidad>
id_unidad: <id exacto del catálogo>
fuente_pdf: <nombre-exacto-del-pdf>.pdf
paginas_revisadas: <1-N>
estado: Activa
cargar_cuando: <lista concreta de tareas/capas/archivos en los que el agente debe leer esta ficha>
---

# Reglas de código — <Título de la unidad>

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** <1-2 frases precisas sobre qué parte del código gobierna.>
- **Reglas críticas (máxima prioridad):** <lista breve de los 3-5 puntos más importantes con sus IDs.>
- **Dependencias con otras fichas:** <IDs o rutas de fichas previas relacionadas, o «Ninguna».>

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `<BLOQUE>-<UNI>-MUST-01` | <Enunciado imperativo y verificable sin ambigüedad.> | <capa/clase/método> | <comprobación concreta o test> | `PDF p. N`, `unidad.md#<ancla>` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `<BLOQUE>-<UNI>-CONV-01` | <Regla de nombrado, paquete, visibilidad, firma o estructura.> | `<ejemplo>` | <capa/paquete> | `PDF p. N`, `unidad.md#<ancla>` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `<BLOQUE>-<UNI>-NO-01` | <API, anotación, patrón, dependencia o práctica vetada.> | <razón exacta del PDF> | <sustitución exigida> | `PDF p. N`, `unidad.md#<ancla>` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### `<BLOQUE>-<UNI>-NO-01` — <Título breve del antipatrón>

**PROHIBIDO (MAL):**

```java
// Código que infringe la regla
```

**OBLIGATORIO (BIEN):**

```java
// Código que cumple la regla
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `<BLOQUE>-<UNI>-IF-01` | <condición exacta y comprobable> | <requisito obligatorio en ese caso> | `PDF p. N`, `unidad.md#<ancla>` |

## 6. Contratos técnicos exactos

Detalla únicamente lo que fije el PDF:

- **Arquitectura y capas:** <responsabilidad de cada capa.>
- **Dependencias permitidas entre paquetes:** <origen -> destino.>
- **Dependencias prohibidas entre paquetes:** <origen -X-> destino.>
- **Firmas, constructores, visibilidad y tipos:** <contratos obligatorios.>
- **Anotaciones / configuración XML / propiedades:** <uso exacto permitido o exigido.>
- **Identidad (`equals`/`hashCode`), relaciones y colecciones:** <si aplica.>
- **Consultas (SQL / JPQL / NoSQL / IR):** <estructura, parámetros y restricciones.>

## 7. Excepciones, transacciones y ciclo de vida

- **Delimitación de transacciones:** <dónde abrir, confirmar y revertir.>
- **Manejo y propagación de excepciones:** <qué capturar, envolver o relanzar.>
- **Gestión y cierre de recursos / estados:** <orden de cierre, ciclo de vida de entidades/conexiones.>

## 8. Límites, erratas y ambigüedades de la fuente

- <Documenta cualquier errata del PDF, versión concreta citada o aspecto NO especificado por el material para que el agente no invente reglas falsas.>

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

Antes de finalizar un cambio que afecte a esta ficha, verifica cada punto:

- [ ] `PASS / FAIL` — `<BLOQUE>-<UNI>-MUST-01`: <comprobación binaria exacta.>
- [ ] `PASS / FAIL` — `<BLOQUE>-<UNI>-CONV-01`: <comprobación binaria exacta.>
- [ ] `PASS / FAIL` — `<BLOQUE>-<UNI>-NO-01`: <comprobación binaria exacta de ausencia del elemento prohibido.>
- [ ] `PASS / FAIL` — `<BLOQUE>-<UNI>-IF-01`: <comprobación binaria exacta (o `N/A` si no aplica la condición).>
```
