---
asignatura: Software y Estándares para la Web
titulo: Pruebas de usabilidad
resumen: Pruebas iterativas con usuarios y aplicación a LaVuelta2026 mediante rondas, dispositivos, estadísticas e informe de resultados.
fuente: 5-Pruebas-Usabilidad.pdf
---

# Pruebas de usabilidad

## Contenido

1. [Introducción y objetivos](#introduccion-y-objetivos)
2. [Por qué probar con usuarios](#por-que-probar-con-usuarios)
3. [Excusas y pruebas con pocos medios](#excusas-y-pruebas-con-pocos-medios)
4. [Preparación, participantes y observación](#preparacion-participantes-y-observacion)
5. [Oficinas y equipos de prueba](#oficinas-y-equipos-de-prueba)
6. [Qué probar en cada fase](#que-probar-en-cada-fase)
7. [Preparación de LaVuelta2026](#preparacion-de-lavuelta2026)
8. [Rondas, usuarios y dispositivos](#rondas-usuarios-y-dispositivos)
9. [Registro de datos y hoja de cálculo](#registro-de-datos-y-hoja-de-calculo)
10. [Estadísticas y gráficos](#estadisticas-y-graficos)
11. [Informe de las pruebas](#informe-de-las-pruebas)
12. [Preguntas y ejercicios resueltos](#preguntas-y-ejercicios-resueltos)
13. [Síntesis y evaluación del seminario](#sintesis-y-evaluacion-del-seminario)
14. [Referencias y cobertura](#referencias-y-cobertura)

## Introducción y objetivos

Este seminario estudia cómo averiguar si una persona comprende un sitio y puede realizar sus tareas. El material resume un **sistema usable** como uno **fácil de aprender y fácil de utilizar**. Las pruebas permiten observar esas dos dimensiones en lugar de decidirlas únicamente desde la perspectiva del equipo que ha creado la aplicación.

Los objetivos son entender por qué se pierde objetividad al diseñar, organizar pruebas sencillas desde las primeras fases y utilizar lo observado para corregir y volver a probar. La segunda parte concreta el procedimiento académico para **LaVuelta2026**: preparación funcional, tres rondas, selección de usuarios, tres dispositivos, registro en una hoja de cálculo y elaboración del informe.

Las indicaciones de trabajos y evaluación que siguen pertenecen al PDF del profesor. Se documentan como materia del seminario; no significan que se hayan realizado las pruebas, recopilado datos de participantes o entregado trabajos en el Campus Virtual.

[Ver presentación y síntesis del profesor](5-Pruebas-Usabilidad.pdf#page=15).

## Por qué probar con usuarios

El equipo suele creer que a la mayoría de los usuarios le gustan las mismas cosas que a sus integrantes. También puede buscar una preferencia mayoritaria como si todos los usuarios fueran iguales. La página 4 recuerda que **cada usuario es único** y que un elemento puede resultar apropiado en unas circunstancias y desacertado en otras. Su referencia a Flash es un ejemplo histórico del documento, no una recomendación de tecnología para el proyecto.

El problema de fondo es la **pérdida de objetividad de los autores**. Quien conoce la estructura y el funcionamiento del sitio puede dejar de percibir dificultades que una persona externa encuentra inmediatamente. La prueba aporta esa reacción directa y ayuda a informar las decisiones de diseño. Su finalidad no es emitir un simple veredicto de aprobación o desaprobación.

El profesor destaca dos comparaciones: probar con una persona es preferible a no probar con ninguna, y probar con una persona al principio puede resultar más útil que hacerlo con cincuenta cuando el diseño está prácticamente cerrado. **Explicación didáctica:** son mensajes sobre el valor de obtener información pronto; el «100 % mejor» de las diapositivas no procede de una medición experimental presentada en el PDF.

::: proceso
Hacer → Probar → Solucionar → Volver a probar
:::

La prueba es **repetitiva**. Si se observa un problema, se modifica el diseño y se comprueba de nuevo. Una ronda extensa al final deja menos oportunidades de incorporar lo aprendido. Por eso el material concede más importancia a repetir las pruebas que a reunir muchos participantes en una única sesión.

[Ver fundamentos y consideraciones, páginas 4 y 6](5-Pruebas-Usabilidad.pdf#page=4).

## Excusas y pruebas con pocos medios

La tabla de la página 5 responde a cinco motivos habituales para posponer una prueba. Su idea central es reducir la complejidad de la organización para que probar forme parte del desarrollo.

| Excusa del documento | Respuesta que propone |
|---|---|
| Falta de tiempo | Hacer pruebas pequeñas para evitar discusiones interminables y rehacer el trabajo al final. |
| Falta de dinero | Utilizar medios sencillos, incluida una cámara doméstica en el ejemplo histórico. |
| Falta de una persona experta | Una prueba sencilla puede aportar resultados útiles sin una organización sofisticada. |
| Falta de laboratorio | Una sala con mesa, ordenador y dos sillas puede servir si no hay interrupciones. |
| Dificultad para interpretar resultados | La observación directa ayuda a detectar los problemas importantes. |

![Tabla original con cinco excusas para no probar y sus respuestas.](figuras/pagina-005-excusas-para-no-probar.png)

**Figura original, página 5.** Las respuestas relacionan medios limitados con pruebas pequeñas y frecuentes. Las cantidades monetarias son las del ejemplo bibliográfico reproducido, no precios actuales.

La comparación de la página 9 contrapone una prueba tradicional y otra con pocos medios:

| Aspecto | Prueba tradicional en la tabla | Prueba con pocos medios en la tabla |
|---|---|---|
| Participantes por prueba | Normalmente ocho o más para justificar costes. | Tres o cuatro. |
| Reclutamiento | Selección cuidadosa del público objetivo. | Personas que utilicen la Web, con menor esfuerzo de selección. |
| Lugar | Laboratorio, sala de observación y espejo. | Oficina o sala de reuniones. |
| Responsable | Profesional experimentado. | Persona razonablemente paciente. |
| Antelación | Unas dos semanas para reservar y organizar. | Poca previsión, facilitando pruebas frecuentes. |
| Preparación | Bocetar, discutir y revisar un protocolo. | Decidir qué se va a mostrar. |
| Momento | Una prueba con el sitio casi terminado en el caso descrito. | Pruebas pequeñas durante el desarrollo. |
| Coste ilustrativo | Entre 5.000 y 15.000 dólares o más. | Unos 300 dólares, entre 50 y 100 por usuario, o menos. |
| Después | Informe de unas veinte páginas y reunión posterior. | Revisión de resultados por el equipo el mismo día. |

![Comparación original de una prueba tradicional y una prueba con pocos medios.](figuras/pagina-009-prueba-tradicional-y-sencilla.png)

**Figura original, página 9.** Se conserva la tabla completa para estudiar sus nueve criterios. Describe el contraste del material; no establece que todas las evaluaciones profesionales deban ajustarse a esos tiempos, importes o tamaños.

[Ver comparación original](5-Pruebas-Usabilidad.pdf#page=9).

## Preparación, participantes y observación

La prueba parte de una **tarea concreta** que se encarga al usuario. También se puede realizar una prueba de captación para observar si entiende el modelo de funcionamiento del sitio, si este le atrae y si volvería. Se registran las acciones y se mide el tiempo empleado. La opinión declarada y el comportamiento observado aportan información diferente: no basta con preguntar si el sitio gusta cuando se quiere comprobar si una tarea se puede completar.

El material propone **tres o cuatro usuarios por ronda como máximo** y destaca que muchas rondas pequeñas aportan más oportunidades de mejora. La página 6 considera sobreestimada la importancia de una selección estrictamente representativa frente a probar a menudo. Esto debe leerse junto con las reglas específicas del proyecto, que sí fijan una composición concreta de cada ronda.

La persona que conduce la prueba debe ser paciente, escuchar y actuar de forma razonable. La observación puede abrirse a quienes quieran participar y conviene animar a todo el equipo. Después se revisan los problemas encontrados, se adapta el diseño y se vuelve a probar.

![Esquema de facilitador, usuario que realiza tareas y anotador que registra problemas.](figuras/pagina-001-roles-de-la-prueba.png)

**Figura original, página 1, repetida en el cierre.** El usuario realiza tareas y expresa lo que piensa; el facilitador escucha y pregunta cuando procede; el anotador escucha y registra problemas. La distribución ayuda a distinguir las funciones aunque en el trabajo de clase las asuma el mismo estudiante.

[Ver organización de la prueba](5-Pruebas-Usabilidad.pdf#page=8).

## Oficinas y equipos de prueba

No se exige un laboratorio para empezar. El PDF describe un ordenador, dos sillas y medios para registrar lo sucedido. Como alternativas cita una cámara de vídeo conectada a un televisor en otra oficina, con trípode, o una cámara web, captura de pantalla y notas en una única sala.

### Una oficina

El esquema sitúa al participante ante el ordenador, al moderador cerca y a los observadores detrás. La disposición permite seguir el uso de la aplicación sin separar físicamente los espacios.

![Plano de una sala con ordenador, participante, moderador y tres observadores.](figuras/pagina-010-oficina-unica.png)

**Figura original, página 10.** Se distinguen el puesto de interacción y las posiciones de moderación y observación; el esquema no fija medidas ni un número obligatorio de observadores.

### Dos oficinas

El segundo esquema separa la sala de pruebas y la sala de observación. En la primera se encuentran el participante, el facilitador y los equipos; en la segunda, el grupo que sigue la sesión mediante pantalla y sonido. La viñeta de la página 12 refuerza que la conducta y los comentarios del usuario deben llegar a quienes observan.

![Plano de dos salas: prueba con participante y facilitador, y observación con mesa y pantalla.](figuras/pagina-011-dos-oficinas.png)

**Figura original, página 11.** La separación física cambia cómo se transmite la sesión, pero mantiene la finalidad de observar dificultades reales y compartirlas con el equipo.

[Ver disposición y viñeta, páginas 10 a 12](5-Pruebas-Usabilidad.pdf#page=10).

## Qué probar en cada fase

La página 7 critica esperar al último momento. La tabla de la página 13 muestra que se puede probar incluso antes de disponer de una aplicación funcional. El contenido y las preguntas de la prueba evolucionan con el diseño.

| Fase | Material y forma de prueba | Qué se quiere descubrir | Duración y número de pruebas del ejemplo |
|---|---|---|---|
| Planificación | Sitios competidores en funcionamiento; comprensión y tareas clave. | Qué gusta, cómo encaja en la vida del usuario, qué funciona y qué tareas cuestan. | Una hora; una prueba. |
| Bocetos | Borrador de la página principal en papel; comprensión y nombres. | Si se entiende el propósito del sitio y parece responder a lo que se necesita. | 15-20 minutos; una a tres pruebas. |
| Diseños de página | Principal y plantillas de segundo nivel y contenido en papel; comprensión y navegación básica. | Si se comprende, se puede navegar y se anticipa dónde encontrar las cosas. | 15-20 minutos; una a tres pruebas. |
| Prototipo | Lo construido en HTML; comprensión y tareas clave. | Si se mantiene la comprensión y pueden completarse las tareas. | 45 minutos a una hora; una a tres pruebas. |
| Primera versión utilizable | Sitio en funcionamiento; comprensión y tareas clave. | Si siguen entendiéndolo y pueden realizar las tareas. | Una hora; una a tres pruebas. |
| Pruebas en cubículos | Cada página individual en HTML; tareas clave. | Si pueden realizar las tareas de esa página. | Cinco minutos por página; una prueba por página. |

![Tabla original de pruebas desde planificación hasta páginas individuales, con formatos, objetivos y tiempos.](figuras/pagina-013-pruebas-por-fase.png)

**Figura original, página 13.** El presupuesto ilustrativo del pie es **13 pruebas × 3 usuarios por prueba × 100 dólares por usuario = 3.900 dólares**. Es un ejemplo de planificación del material; no sustituye las tres rondas de cuatro usuarios exigidas para LaVuelta2026 ni proporciona un presupuesto vigente.

**Explicación didáctica:** en un boceto no se puede medir el funcionamiento de una característica que todavía no existe, pero sí observar si sus etiquetas y distribución se comprenden. En una versión utilizable, esa observación se amplía a las tareas reales.

[Ver planificación por fases](5-Pruebas-Usabilidad.pdf#page=13).

## Preparación de LaVuelta2026

El profesor sitúa parte de las pruebas de usabilidad en la última sesión de prácticas. **Antes** deben realizarse pruebas de funcionalidad para comprobar todas las partes del proyecto. El documento exige como mínimo los cuatro navegadores de referencia **Chrome, Edge, Firefox y Opera**, y comprobación en **ordenador de escritorio, tableta y teléfono**.

También debe revisarse la ayuda para que una persona sin formación informática comprenda cómo funciona la aplicación y pueda realizar las tareas propuestas. La tarea de usabilidad consiste en responder preguntas sobre información que debe estar contenida en LaVuelta2026. Esas preguntas se encuentran en el formulario citado por el profesor; el PDF no incorpora el cuestionario concreto, por lo que estos apuntes no inventan sus preguntas.

**Explicación didáctica:** comprobar que una función se ejecuta y observar si alguien sabe encontrarla son comprobaciones distintas. La preparación funcional evita confundir un fallo de la aplicación con un problema de comprensión de la interfaz.

[Ver preparación y tareas, páginas 23 y 24](5-Pruebas-Usabilidad.pdf#page=23).

## Rondas, usuarios y dispositivos

### Tres rondas con mejoras intermedias

El trabajo exige **tres tandas o rondas**. Entre ellas deben realizarse las mejoras necesarias y recogerlas en el informe. El documento contrasta ese número académico con una aplicación profesional, donde se continúa hasta alcanzar los objetivos de usabilidad establecidos.

Cada ronda reúne **cuatro usuarios**, identificados con códigos numéricos **del 1 al 12**. Uno tiene formación académica en informática, como estudiante o titulado en Ingeniería Informática, y los otros tres no la tienen. La variedad de pericia interesa porque las personas con menos conocimientos pueden revelar dificultades que el equipo no percibe.

El PDF asigna pericia **10** a estudiantes y titulados de Ingeniería Informática y supone que serán quienes mejor manejen la aplicación. Esa es una **convención del trabajo**, no una conclusión que los datos hayan demostrado. La observación real debe conservarse aunque se aparte de esa expectativa.

### Asignación de dispositivos

| Participante de una ronda | Dispositivos asignados |
|---|---|
| Usuario con formación informática | Escritorio, tableta y teléfono. |
| Primer usuario sin formación informática | Uno de los tres dispositivos. |
| Segundo usuario sin formación informática | Un único dispositivo asignado. |
| Tercer usuario sin formación informática | Un único dispositivo asignado. |

**Explicación didáctica, recuento derivado:** cada ronda tiene **cuatro participantes y seis usos de dispositivo**: tres del usuario informático y uno de cada uno de los demás. En tres rondas resultan doce participantes y dieciocho usos. Un participante que usa tres dispositivos no se convierte en tres personas a efectos de edad, género o perfil.

### Identificación de usuarios

La página 26 indica que no se debe incluir información personal que identifique unívocamente a las personas y menciona la Ley Orgánica 3/2018 y el RGPD como justificación de esa regla del trabajo. Aquí se conserva la instrucción académica sin evaluar su suficiencia jurídica. No se solicitan ni generan datos reales de participantes al preparar estos apuntes.

[Ver rondas y usuarios](5-Pruebas-Usabilidad.pdf#page=25), [ver distribución por dispositivos](5-Pruebas-Usabilidad.pdf#page=28).

## Registro de datos y hoja de cálculo

Los datos de los usuarios y los resultados se guardan en **`pruebasUsabilidad.xlsx`**. La página 24 establece usuarios en filas y variables en columnas. La página 27 concreta la información:

| Campo solicitado | Contenido o unidad |
|---|---|
| Código | Número del 1 al 12, asignado por quien evalúa. |
| Profesión | En estudiantes, indicar la titulación. |
| Edad | Edad del participante. |
| Género | Dato previsto por el formulario del trabajo. |
| Pericia informática | Valoración del evaluador entre 0 y 10; pericia 10 para el perfil informático indicado. |
| Tiempo | Segundos empleados, identificando el dispositivo. |
| Finalización | Formulario completado o abandonado sin completar. |
| Problemas | Comentarios sobre dificultades de uso y comprensión. |
| Mejoras propuestas | Cambios para realizar antes de la siguiente ronda. |
| Valoración de la aplicación | Puntuación del usuario entre 0 y 10. |

El material señala que el tiempo y la finalización pueden obtenerse automáticamente, sin proporcionar aquí el código para hacerlo. Los comentarios tienen especial importancia: ayudan a entender cómo el usuario percibe y comprende la aplicación, algo que una media temporal no explica por sí sola.

**Explicación didáctica de organización:** para respetar una fila por usuario y registrar el perfil que usa tres dispositivos, pueden distinguirse columnas de tiempo y finalización para escritorio, tableta y teléfono, además de la ronda. Las combinaciones no realizadas deben quedar identificadas como tales; no deben confundirse con un tiempo real de cero segundos. Esta es una propuesta de estructura, no una plantilla incluida en el PDF.

::: aviso Supuestos y datos observados
La página 27 asocia en general mayor edad con menor pericia, exceptuando informáticos. Se conserva como comentario de la fuente, no como una regla para sustituir la valoración ni para alterar lo observado. Edad, pericia, dispositivo y resultado son variables diferentes.
:::

[Ver campos de registro](5-Pruebas-Usabilidad.pdf#page=27).

## Estadísticas y gráficos

### Estadísticas por ronda y globales

La hoja de cálculo debe calcular para **cada ronda y para el conjunto**: edad media; frecuencias porcentuales por intervalos de edad; porcentaje de cada tipo de género; frecuencias porcentuales de pericia; tiempo medio para completar el cuestionario; porcentaje de usuarios que lo completan; y media de la valoración de la aplicación.

Los intervalos que aparecen son **0-20, 20-30, 30-40, 40-65 y más de 65 años**, y **0-3, 3-5, 5-7 y 7-10** para pericia.

::: aviso Extremos y denominadores sin definir
Los intervalos de la fuente comparten extremos: no se precisa en qué grupo colocar, por ejemplo, 20 años o pericia 5. Antes de calcular, hace falta fijar y documentar una convención sin solapamientos que cuente cada dato una sola vez. Tampoco se define cómo tratar abandonos en el tiempo medio ni cómo agregar los tres usos del usuario informático en ciertos indicadores. Debe explicitarse la decisión y el denominador empleado; no hay una solución oficial detallada en estas diapositivas.
:::

**Explicación didáctica:** una frecuencia porcentual divide el número de casos del grupo por el total de casos considerado y lo multiplica por cien. Para datos demográficos, el total cuenta personas; si se comparan tiempos por dispositivo, cuenta las observaciones correspondientes a ese dispositivo y al criterio de finalización declarado.

### Gráficos solicitados

| Gráfico | Datos y alcance |
|---|---|
| Histograma de edad | Frecuencias porcentuales de los intervalos; uno por ronda y otro global. |
| Diagrama circular de género | Porcentajes por categoría; uno por ronda y otro global. |
| Histograma de pericia | Frecuencias porcentuales de los intervalos; uno por ronda y otro global. |
| Diagrama de cuatro líneas de tiempos | Evolución de tiempos medios de las tres rondas y valores globales, según la descripción del profesor. |

La página 30 considera el gráfico de tiempos el más importante porque pretende mostrar cuantitativamente la evolución de la usabilidad. Espera que los tiempos desciendan al mejorar la aplicación. Si no sucede o aparecen anomalías, pide investigar los motivos teniendo en cuenta la pericia de los participantes sin formación informática.

**Límite del enunciado:** la diapositiva pide cuatro líneas, pero no identifica inequívocamente las cuatro series ni dispone una tabla de ejemplo con sus ejes. Una posible **interpretación didáctica** es representar escritorio, tableta, teléfono y conjunto; debe comprobarse con las indicaciones del profesor antes de fijarla como criterio de entrega. No se presenta aquí esa interpretación como un requisito explícito del original.

**Explicación didáctica:** una ronda más lenta no demuestra por sí sola que la interfaz haya empeorado. Si cambia la pericia de quienes participan o la distribución de dispositivos, hay que interpretar la variación junto con esas condiciones y con las observaciones cualitativas.

[Ver estadísticas y gráficos, páginas 29 y 30](5-Pruebas-Usabilidad.pdf#page=29).

## Informe de las pruebas

El estudiante desempeña las funciones de **facilitador, observador y anotador**. Debe registrar las reacciones al manejar LaVuelta2026 y reflejarlas en el apartado **«Informe de las Pruebas de Usabilidad»** de la documentación del proyecto.

La estructura requerida comprende las condiciones de realización y la selección de participantes; lo sucedido en cada ronda, con reacciones espontáneas y datos básicos; las mejoras entre rondas, apoyadas en capturas si procede; y el análisis global con estadísticas y gráficos. Deben explicarse las anomalías de tendencia relacionadas con la pericia de los usuarios elegidos. El cierre incluye tanto **conclusiones técnicas** como un apartado de **conclusiones personales**.

El informe debe conectar observación y cambio. **Ejemplo didáctico:** si varias personas no encuentran una información, conviene registrar qué intentaron, qué elemento se modificó antes de la siguiente tanda y qué ocurrió al volver a probar. Una lista de cambios sin resultados posteriores no explica por sí sola la mejora.

[Ver contenido del informe](5-Pruebas-Usabilidad.pdf#page=31).

## Preguntas y ejercicios resueltos

::: pregunta ¿Por qué no se espera a tener el sitio terminado?
Porque los autores pierden objetividad y la reacción de usuarios externos puede revelar problemas cuando todavía es fácil modificar el diseño. La tabla de fases permite probar desde sitios competidores y bocetos en papel. El ciclo se repite tras las correcciones.
:::

::: pregunta ¿La recomendación general de tres o cuatro usuarios permite hacer el trabajo con tres?
El trabajo de LaVuelta2026 fija cuatro por ronda, tres rondas y una composición concreta. La recomendación general explica el enfoque de pruebas pequeñas; no elimina los requisitos específicos del proyecto.
:::

::: practica Contar participantes y usos
**Ejercicio didáctico.** Una ronda sigue exactamente la distribución de la página 28. ¿Cuántas personas y usos de dispositivo hay?

**Resolución:** cuatro personas. El usuario con formación informática realiza tres usos y los otros tres realizan uno cada uno: seis usos. En las tres rondas son doce personas y dieciocho usos. Los porcentajes de edad no deben contar tres veces al informático.
:::

::: practica Interpretar un porcentaje y una anomalía
**Ejercicio didáctico.** En una ronda, tres de las cuatro personas completan la tarea en su prueba inicial. La ronda siguiente tiene un tiempo medio mayor y participantes menos expertos. ¿Qué se puede afirmar?

**Resolución:** con el criterio de una prueba inicial por persona, el porcentaje de finalización es 3 / 4 × 100 = 75 %. El tiempo mayor debe analizarse junto a la pericia, los dispositivos, los abandonos y los comentarios. El PDF pide explicar anomalías; no autoriza a atribuir toda diferencia a un cambio de interfaz. Estos datos son ficticios, no resultados del proyecto.
:::

## Síntesis y evaluación del seminario

Las pruebas informan las decisiones de diseño a partir de tareas, acciones, tiempos y comentarios de personas externas. Deben comenzar pronto y repetirse tras corregir problemas. Se pueden organizar con pocos medios, aunque la recogida y la interpretación deben ser coherentes.

En LaVuelta2026, la secuencia es comprobar funcionalidad y ayuda, realizar tres rondas con la composición prevista, corregir entre ellas, registrar datos, calcular estadísticas y documentar resultados y conclusiones. No debe confundirse la cantidad de personas con la de usos por dispositivo ni convertir los supuestos del ejercicio en resultados observados.

Las páginas 33 y 35 anuncian un **test en el Campus Virtual**, con plazo hasta el siguiente seminario según el documento, y preguntas en el **segundo parcial** y exámenes de teoría de las convocatorias extraordinarias. Incluyen lo explicado y el libro de Steve Krug **No me hagas pensar**, en su última edición según esas páginas. La bibliografía cita la tercera edición de 2014. El PDF no aporta el libro ni un calendario concreto: no se reconstruyen sus capítulos ni se deducen fechas de entrega.

[Ver evaluación en Campus Virtual](5-Pruebas-Usabilidad.pdf#page=33), [ver evaluación en exámenes](5-Pruebas-Usabilidad.pdf#page=35).

## Referencias y cobertura

### Fuente y bibliografía del profesor

- [Seminario 5: Pruebas de usabilidad](5-Pruebas-Usabilidad.pdf), Dr. Juan Manuel Cueva Lovelle, Universidad de Oviedo, **36 páginas**.
- Steve Krug. **Don't Make Me Think**, tercera edición, 2014, y versión española **No me hagas pensar. Actualización**, tercera edición, Anaya, 2014. Se conserva la referencia de la página 17; «3nd» es la errata de su edición inglesa.
- Jakob Nielsen. **Designing Web Usability: The Practice of Simplicity**, 2000; versión española **Usabilidad: Diseño de sitios Web**, Prentice Hall, 2000, según la página 18. El original escribe «New Readers» como editorial inglesa; no se corrige silenciosamente.
- Jeffrey Rubin y Dana Chisnell. **Handbook of Usability Testing**, segunda edición, Wiley, 2008, página 19. El subtítulo se reproduce en la diapositiva como «How to Plan, design, and Conduct Effective Test».
- Referencias de la página 21: [Steve Krug](http://www.sensible.com/), [Nielsen Norman Group](http://www.nngroup.com/) y [No solo usabilidad](http://www.nosolousabilidad.com/).

Los enlaces y libros se recogen como referencias del documento; no se han usado fuentes externas para ampliar el temario ni se ha comprobado su disponibilidad actual.

### Comprobación de cobertura

Se han revisado el texto y las páginas renderizadas de **las 36 páginas**, incluidos los elementos cuyo contenido solo figura en imágenes.

| Páginas | Incorporación |
|---|---|
| 1-3 | Portada, roles e índice. |
| 4-8 | Fundamentos, cinco excusas, prueba temprana, iteración y organización. |
| 9-13 | Tabla de pocos medios, oficinas, viñeta y tabla de planificación por fases. |
| 14-15 | Esquema y síntesis de usabilidad. |
| 16-21 | Bibliografía y tres recursos de referencia. |
| 22-24 | Trabajos, preparación funcional, ayuda, tarea y hoja de cálculo. |
| 25-28 | Rondas, selección, campos del registro y dispositivos. |
| 29-31 | Estadísticas, gráficos y contenido del informe. |
| 32-36 | Esquemas, evaluación, lectura exigida y cierre. |

Se conservan **seis figuras originales**, con explicación y página. El documento no contiene código fuente. Los recuentos, la propuesta de organización de columnas y los ejercicios resueltos se identifican como didácticos. Se señalan los extremos de intervalos, los criterios de agregación y las series del gráfico que la fuente no termina de precisar.

La unidad incluye [resumen](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad&vista=resumen), [claves de examen](?u=software-estandares-web%2Fseminarios-pruebas-usabilidad&vista=examen) y tres autoevaluaciones de 50 preguntas: [fácil](?cuestionario=software-estandares-web--seminarios-pruebas-usabilidad--facil), [medio](?cuestionario=software-estandares-web--seminarios-pruebas-usabilidad--medio) y [difícil](?cuestionario=software-estandares-web--seminarios-pruebas-usabilidad--dificil). Sus bancos explícitos se conservan en `scripts/sew-banks/` y se regeneran sin reemplazar las guías. Son material propio de repaso de estos apuntes, no el test oficial ni una reconstrucción del libro citado.
