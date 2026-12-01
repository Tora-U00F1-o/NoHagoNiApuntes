---
asignatura: Software y Estándares para la Web
titulo: Pruebas de usabilidad — claves de examen
resumen: Reglas, recuentos, interpretación de datos y errores frecuentes para razonar sobre pruebas de usabilidad y LaVuelta2026.
fuente: 5-Pruebas-Usabilidad.pdf
---

# Pruebas de usabilidad — claves de examen

## Finalidad, momento e iteración

Hay que justificar por qué los autores necesitan usuarios externos: conocer el diseño favorece la **pérdida de objetividad**. La prueba informa decisiones con evidencia; no certifica que el sitio esté aprobado definitivamente. «Fácil de aprender» y «fácil de utilizar» son las dos cualidades de la síntesis del profesor.

El razonamiento completo une **hacer, probar, solucionar y volver a probar**. Un cambio documentado sin comprobación posterior no completa la iteración. Una sesión temprana puede orientar el diseño antes de consolidarlo; no hay que esperar al producto terminado.

**Confusión frecuente:** presentar el «100 % mejor» como porcentaje experimental de fallos detectados. La fuente utiliza una comparación para defender probar frente a no probar, sin aportar ese estudio. Tampoco demuestra que una persona descubra todos los problemas.

[Repasar fundamento](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad#por-que-probar-con-usuarios).

## Qué permite observar cada prueba

La tarea concreta aporta acciones y tiempo. La captación también pregunta por comprensión, atractivo e intención de volver. **Opinión favorable no equivale a tarea completada**. Una reacción espontánea puede explicar por qué un tiempo o una finalización difieren de lo esperado.

El enfoque con pocos medios reduce barreras organizativas: sala sencilla, tres o cuatro usuarios y pruebas frecuentes. La tabla tradicional describe ocho o más y mayor organización; sus importes y plazos son ejemplos de la fuente, no reglas actuales para cualquier evaluación.

| Soporte disponible | Qué se puede comprobar |
|---|---|
| Competidores en funcionamiento | Tareas y comprensión antes del sitio propio. |
| Boceto en papel | Propósito, nombres y expectativas. |
| Plantillas en papel | Navegación básica y localización esperada. |
| Prototipo HTML | Lo construido y sus tareas clave. |
| Página individual | Tarea de esa página; cinco minutos en la tabla de cubículos. |

No se puede observar la ejecución real de una función no implementada en un boceto. Eso no impide estudiar su comprensión. El presupuesto de **13 × 3 × 100 = 3.900 dólares** pertenece al ejemplo bibliográfico, no a las rondas del proyecto.

[Organización](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad#preparacion-participantes-y-observacion) · [Pruebas por fases](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad#que-probar-en-cada-fase).

## Requisitos específicos de LaVuelta2026

El proyecto fija requisitos que no se sustituyen por recomendaciones generales:

- Comprobar antes funcionalidad y ayuda comprensible para no informáticos.
- Navegadores de referencia: **Chrome, Edge, Firefox y Opera**.
- Dispositivos: **escritorio, tableta y teléfono**.
- **Tres rondas de cuatro personas**, una con formación académica informática y tres sin ella.
- Mejoras entre rondas, documentadas para poder relacionarlas con resultados posteriores.

Doce personas repartidas en dos tandas de seis no cumplen tres de cuatro. Cuatro informáticos por tanda tampoco cumplen la composición, aunque coincida el total. La convención de **pericia 10** no demuestra que ese usuario será el más rápido ni permite alterar su tiempo real.

[Preparación](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad#preparacion-de-lavuelta2026) · [Rondas y composición](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad#tres-rondas-con-mejoras-intermedias).

## Personas y usos: elegir la unidad de observación

El informático usa tres dispositivos y cada otro usuario uno. De ahí se obtiene:

| Alcance | Personas | Usos de dispositivo |
|---|---:|---:|
| Una tanda | 4 | 3 + 1 + 1 + 1 = 6 |
| Tres tandas | 12 | 18 |

Para edad o perfil se cuenta a cada persona una vez. Para un indicador por uso se cuentan las observaciones correspondientes. Si el informático tiene 40 años y las otras personas 20, 30 y 50, la media demográfica es **140 / 4 = 35 años**, no una media que triplique al informático.

La asignación a los no informáticos exige un dispositivo para cada uno, pero no define inequívocamente un reparto único entre ellos. No debe afirmarse sin otra condición que siempre existen exactamente dos usos por dispositivo.

[Ver distribución y recuentos](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad#asignacion-de-dispositivos).

## Variables, ausencia de datos y códigos

La hoja se llama **`pruebasUsabilidad.xlsx`** y organiza personas en filas y variables en columnas. Se distinguen pericia evaluada y opinión del usuario sobre la aplicación: ambas pueden usar 0-10 sin significar lo mismo. El tiempo se registra en **segundos**, con el dispositivo; la finalización diferencia completado y abandonado.

Una combinación no realizada debe distinguirse de un tiempo cero. Copiar un tiempo de otro dispositivo inventa una observación; contar tres filas de uso como tres personas duplica perfiles. La propuesta didáctica de columnas separadas por dispositivo ayuda a conservar esa distinción.

El trabajo usa códigos **1 a 12** y pide evitar identificación personal unívoca. La regla también debe tenerse presente en comentarios o listas del informe. Los apuntes explican la indicación académica sin certificar suficiencia jurídica por el mero empleo de códigos.

[Variables y registro](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad#registro-de-datos-y-hoja-de-calculo) · [Identificación](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad#identificacion-de-usuarios).

## Cálculos, extremos y agregación

Una frecuencia porcentual es **casos del grupo / total considerado × 100**. Tres finalizaciones de cuatro pruebas iniciales por persona son 75 %. Cinco finalizaciones de seis usos son 83,33 %. No se comparan como si fueran el mismo indicador sin mantener o explicar sus bases.

Una media divide la suma por las observaciones incluidas. Si dos grupos tienen seis y tres tiempos completos, sus medias de 40 y 80 segundos se agrupan como **(6 × 40 + 3 × 80) / 9 = 53,33 segundos**. La media simple de esas dos medias daría 60 y no refleja esas nueve observaciones. Es un ejercicio didáctico de agregación, no un resultado real del proyecto.

Los intervalos impresos comparten extremos: 20 años o pericia 5 requieren una convención. Si un ejercicio fija **[0,20)** y **[20,30)**, 20 pertenece al segundo. Esa convención vale para el ejercicio que la declara; no se atribuye como solución oficial del PDF.

Hay que explicitar qué se hace con los abandonos y qué significa el tiempo medio calculado. El documento no resuelve por completo todos los denominadores y criterios de agregación.

[Estadísticas y límites](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad#estadisticas-por-ronda-y-globales).

## Tendencias e informe: justificar conclusiones

El material pide estadísticas y gráficos por tanda y globales. La gráfica temporal es central, pero **tiempo menor no demuestra por sí solo causalidad de la interfaz**. Conviene examinar pericia, distribución de dispositivos, abandono y criterios de inclusión. No se eliminan datos para obtener una línea descendente.

La fuente solicita cuatro líneas sin definir sus series inequívocamente. Escritorio, tableta, teléfono y conjunto es una propuesta didáctica; no una cita literal del requisito. Una respuesta rigurosa conserva esa distinción.

El informe une condiciones, selección, reacciones, datos, cambios entre rondas y análisis global. Debe contener conclusiones **técnicas y personales**. Una captura muestra el cambio visual, pero no acredita por sí sola su efecto sobre la tarea.

[Gráficos](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad#graficos-solicitados) · [Informe](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad#informe-de-las-pruebas).

## Afirmaciones combinadas y autoevaluación

Evalúa I, II, III y IV por separado antes de elegir. «Todas verdaderas» requiere cuatro verdaderas; «todas falsas», ninguna. «Alguna incorrecta» admite una o más; «exactamente una incorrecta» exige tres verdaderas. Si se solicita el conjunto exacto, la alternativa debe incluir todas y solo las verdaderas.

El banco incluye **50 preguntas por nivel**, explicaciones y referencias a los apartados de los apuntes. Los casos con cantidades o convenciones explicitan sus supuestos; no son datos observados de LaVuelta2026 ni preguntas oficiales. La lectura citada de Krug y el calendario del Campus no se reconstruyen a partir del PDF.

[Test fácil](?cuestionario=software-estandares-web--seminarios-pruebas-usabilidad--facil) · [Test medio](?cuestionario=software-estandares-web--seminarios-pruebas-usabilidad--medio) · [Test difícil](?cuestionario=software-estandares-web--seminarios-pruebas-usabilidad--dificil) · [Resumen](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad&vista=resumen) · [Apuntes completos](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad).
