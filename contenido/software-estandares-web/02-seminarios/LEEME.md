# Seminarios de Software y Estándares para la Web

El grupo sigue la numeración de los seminarios del Campus Virtual. El catálogo descubre automáticamente las unidades por sus carpetas.

| Seminario | Apuntes | PDF original | Estado |
|---|---|---|---|
| 1. Usabilidad Web, parte 1 | [Unidad](01-usabilidad-web-parte1/unidad.md) | [63 páginas](01-usabilidad-web-parte1/1-Usabilidad-Web-parte1.pdf) | Apuntes, resumen, claves y test existentes. |
| 2. Usabilidad Web, parte 2 | [Unidad](02-usabilidad-web-parte2/unidad.md) | [67 páginas](02-usabilidad-web-parte2/2-Usabilidad-Web-parte2.pdf) | Apuntes, resumen, claves y test existentes. |
| 3. Adaptabilidad Web | [Unidad](03-adaptabilidad-web/unidad.md) | [64 páginas](03-adaptabilidad-web/3-Adaptabilidad-Web.pdf) | Apuntes, resumen, claves y test existentes. |
| 4. Accesibilidad Web | [Unidad](04-accesibilidad-web/unidad.md) | [142 páginas](04-accesibilidad-web/4-Accesibilidad-Web.pdf) | Apuntes, resumen, claves, seis figuras y test existentes. |
| 5. Pruebas de usabilidad | [Unidad](05-pruebas-usabilidad/unidad.md) | [36 páginas](05-pruebas-usabilidad/5-Pruebas-Usabilidad.pdf) | Apuntes, resumen, claves, seis figuras y tres test. |
| 6. Computación en la nube | [Unidad](06-computacion-nube/unidad.md) | [93 páginas](06-computacion-nube/6-Computacion-nube.pdf) | Apuntes, resumen, claves, dieciséis figuras y tres test. |
| 7. Azure – Servidor Web | [Unidad](07-azure-servidor-web/unidad.md) | [125 páginas](07-azure-servidor-web/7-Azure-Servidor-Web.pdf) | Apuntes, resumen, claves, siete figuras, tres adjuntos y tres test. |

## Alcance del seminario 7

La unidad aborda HTTP, Apache y LAMP en Ubuntu sobre Azure. Incluye la configuración de red, las rutas de publicación por usuario y dedicada, los permisos del grupo web, las comprobaciones de PHP y MySQL/MariaDB y la prueba de Agenda. Conserva los tres adjuntos y describe los requisitos académicos del despliegue y el informe de LaVuelta2026. Se revisaron las 125 páginas y se seleccionaron siete figuras. Las pantallas del portal y las versiones se sitúan en el contexto de la presentación.

El catálogo genera el identificador `seminarios-azure-servidor-web`. El banco explícito contiene 50 preguntas por nivel y se regenera desde `scripts/sew-banks/seminarios-azure-servidor-web.questions.json`:

```bash
node scripts/generate-sew-tests.mjs --unit=seminarios-azure-servidor-web --tests-only
```

El ZIP local `apuntes-sew-seminario-7.zip` reúne los apuntes, las guías, el PDF, las figuras, los CSV y los adjuntos, con rutas relativas al directorio del seminario.

## Alcance de los seminarios 5 y 6

Se siguen los prompts de [unidad](../../../prompts/prompt_generarUnidad.md), [resumen y claves](../../../prompts/prompt_generarResumenYAspectosClave.md) y [test](../../../prompts/prompt_generarTest.md), junto con [FORMATO.md](../../../FORMATO.md). Cada carpeta contiene `unidad.md`, `resumen.md`, `examen.md`, tres CSV en `test/`, el PDF con su nombre y bytes originales y `figuras/`. Se han revisado el texto y las páginas renderizadas de los dos documentos: **129 páginas y 22 figuras seleccionadas**.

- **Pruebas de usabilidad:** fundamentos, pruebas con pocos medios, organización y fases; requisitos de LaVuelta2026, tres rondas, usuarios, dispositivos, registro, estadísticas, gráficos e informe. Se señalan los extremos compartidos de intervalos, los criterios de agregación no fijados y las cuatro series del gráfico no definidas de forma inequívoca. Las suposiciones sobre pericia se distinguen de los resultados observados.
- **Computación en la nube:** dispositivos, infraestructura, seguridad, tipos de nube, servicios y responsabilidades; AWS, recorrido Azure para estudiantes, VM Linux, claves, SSH, SFTP y Bitvise. Se conservan las versiones y condiciones comerciales como datos del PDF, se normalizan los guiones de opciones y se parametrizan las IP en los ejemplos transcritos. Se explica la advertencia del profesor sobre crédito y eliminación sin crear, conectar o eliminar recursos reales.

Los apuntes incluyen índice, teoría desarrollada, tablas, figuras explicadas, repaso, ejercicios didácticos y referencias a páginas reales. Los trabajos y la evaluación del profesor se documentan como contenido académico. No se realizan entregas, se inventan datos de participantes ni se completa el contenido del libro de Krug o del segundo seminario de nube no facilitados. No se han utilizado fuentes externas para ampliar teoría.

El paquete local `apuntes-sew-seminarios-5-6.zip`, fuera del contenido publicado e ignorado por Git, incluye las dos carpetas con sus rutas de seminario: seis Markdown, dos PDF, 22 figuras y seis CSV, **36 archivos**. No contiene extracciones de texto, hojas de contacto ni archivos de otras unidades.

## Guías y cuestionarios

Cada unidad dispone de un resumen para primera lectura y una guía de claves para distinguir conceptos, aplicar reglas y razonar sobre casos. Los tres niveles contienen 50 preguntas cada uno: **300 preguntas nuevas**, todas con cinco alternativas, una correcta, explicación y referencia exacta. Cada nivel difícil incluye 38 casos y 12 preguntas de afirmaciones combinadas. Las posiciones correctas se reparten diez veces por posición en cada CSV.

Los casos de usabilidad distinguen personas y usos, cálculos, extremos, abandonos, composición y resultados. Los de nube distinguen clasificaciones, gestión, parámetros de acceso, comandos y evidencias. No se preguntan versiones, precios, leyes o condiciones actuales como si estuvieran verificados; se mantiene el alcance del PDF. Las cifras de ejercicios son supuestos didácticos, no resultados del proyecto ni despliegues realizados.

Las fuentes explícitas se registran en `scripts/sew-banks/seminarios-pruebas-usabilidad.questions.json` y `seminarios-computacion-nube.questions.json`, que apuntan a tres `.txt` cada una. Se regeneran únicamente estas unidades sin reemplazar sus claves mediante:

```bash
node scripts/generate-sew-tests.mjs --unit=seminarios-pruebas-usabilidad --unit=seminarios-computacion-nube --tests-only
```

## Integración y comprobaciones

Identificadores de los seminarios 5 y 6: `seminarios-pruebas-usabilidad` y `seminarios-computacion-nube`, dentro de `software-estandares-web`. El botón de PDF original utiliza el campo `fuente` y las imágenes se resuelven desde cada carpeta.

Para validar la integración se comprueban cabeceras, catálogo, índices y anclas, bloques, enlaces locales, límites de páginas, imágenes, integridad de los PDF y contenido del ZIP. La compilación utiliza `npm run build`.

La incorporación de los seminarios 5 y 6 validó seis vistas, 163 enlaces y recursos, 22 figuras, índices, anclas y bloques con el renderizador del visor, incluidas rutas bajo `/curso/` y navegación a sus seis cuestionarios. Los dos PDF y los 36 archivos de su ZIP coincidieron con sus fuentes. La regeneración para esos seminarios conservó los 175 Markdown y CSV del conjunto SEW contrastados, incluidas las claves.
