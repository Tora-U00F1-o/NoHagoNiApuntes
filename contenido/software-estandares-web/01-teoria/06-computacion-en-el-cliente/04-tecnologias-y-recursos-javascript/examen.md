---
asignatura: Software y Estándares para la Web
titulo: Tecnologías y recursos relacionados con JavaScript — claves de examen
resumen: Distinciones, reglas de jQuery, Ajax, JSON, fetch, Canvas, Geolocalización y File API, errores frecuentes y límites del material.
fuente: 4-Tecnologias-y-recursos-relacionados-JavaSript.pdf
---

# Tecnologías y recursos relacionados con JavaScript: claves de examen

Guía de repaso centrada en distinciones, reglas operativas, trazas de ejemplos y límites documentales de los [apuntes completos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript) y del [PDF original](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf). No sustituye el estudio de tablas y código ni predice preguntas concretas.

## Carga de jQuery, selectores y encapsulación

[Apartado: finalidad y carga](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#jquery-finalidad-y-carga) · [Apartado: selección y eventos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#seleccion-y-eventos-con-jquery) · [Apartado: BombillaControl](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#una-clase-que-conserva-las-selecciones)

- **Qué saber:** jQuery (inicio citado: 14 de enero de 2006) no sustituye a JavaScript ni a HTML/CSS; aporta una interfaz uniforme para DOM, eventos, CSS, efectos y Ajax. `$` equivale a `jQuery`. Debe cargarse (local o CDN con `src`, `integrity`, `crossorigin="anonymous"`) **antes** del script que invoque `$`.
- **Qué distinguir:** `$(document).ready(...)` espera a que el DOM pueda manipularse, sin exigir que hayan cargado todas las imágenes ni todos los recursos externos. Además, **documento preparado**, **registro del evento** (`click`, `on`, `bind`) y **ejecución del callback** al pulsar ocurren en instantes distintos.
- **Qué regla aplicar:** Los índices posicionales (`:eq(n)`, `.eq(n)`, `:gt(n)`, `:lt(n)`) empiezan en **0**. `:empty` comprueba ausencia de nodos hijos en el DOM, no que el `.val()` de un `<input>` esté vacío.
- **Cómo interpretar `BombillaControl`:** En `124-jQuery-Clase-BombillaControl.js`, el constructor guarda `this.$imagen = $("img").first()` y `this.$botones = $("input[type='button']")`; el prefijo `$` es convención de lectura, no sintaxis del lenguaje. En `inicializarEventos()`, `this.$botones.eq(0).on("click", () => this.ocultar())` usa flecha para mantener `this` ligado a la instancia al pulsar el primer botón (`eq(0)`).
- **Error frecuente y motivo:** Creer que `li:eq(3)` selecciona tres o cuatro elementos, o esperar que `$(document).ready(...)` ejecute el `hide()` del botón sin clic previo.
- **Qué no está demostrado / erratas:** El PDF mezcla versiones 4.1.0, 3.6.1 y 3.6.0, escribe `jquery4.1.0.min.js` sin guion (p. 9) y muestra URLs mal formadas (pp. 32 y 41); los porcentajes de cuota de la p. 5 tienen denominadores distintos y son capturas de época.

## Manipulación, dimensiones y recorrido del DOM con jQuery

[Apartado: valores y atributos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#valores-texto-marcado-y-atributos) · [Apartado: inserción y eliminación](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#insercion-eliminacion-envoltura-y-clases) · [Apartado: modelo de caja](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#el-modelo-de-caja-aplicado-a-jquery) · [Apartado: recorrido](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#moverse-por-relaciones-del-dom)

- **Qué saber:** Muchos métodos jQuery leen sin argumento de valor y escriben cuando reciben uno. Para tablas (como `123-jQuery-Clase-Tabla.html`), recorrer celdas vacías decide ocultar la fila `<tr>` completa, no solo vaciar celdas.
- **Qué distinguir:**
  - `text()` (texto plano), `html()` (interpretado como marcado HTML), `val()` (valor de controles de formulario), `attr(nombre)` (atributo del marcado HTML) y `prop(nombre)` (propiedad del objeto DOM en ejecución).
  - `empty()` (borra hijos manteniendo el contenedor), `remove()` (elimina el elemento y su contenido) y `detach()` (retira el elemento del DOM conservando datos y manejadores de eventos jQuery para reinsertarlo).
  - `width()` (solo contenido), `innerWidth()` (contenido + padding) y `outerWidth()` (contenido + padding + borde; con argumento booleano/variante incluye margen). `offset()` da coordenadas respecto al documento; `position()` respecto al padre posicionado; `offsetParent()` devuelve ese elemento de referencia, no coordenadas.
  - `children()` (solo hijos directos), `find(sel)` (todos los descendientes que coincidan), `closest(sel)` (primer coincidente empezando por el propio elemento y subiendo por ancestros) y `contents()` (incluye nodos de texto y comentarios).
- **Qué regla aplicar:** `append`/`prepend` insertan **dentro** del elemento seleccionado; `before`/`after` insertan **como hermanos** fuera de él. En `80-set-val-text-html`, crear un `<input>` con `.html(...)` y asignarle su valor con `.val(...)` son dos pasos separados.
- **Error frecuente y motivo:** Sumar el padding a `innerWidth()` (ya lo incluye), confundir `attr` con `prop` en estados dinámicos, o asumir que `siblings()` selecciona sobrinos o descendientes.
- **Qué no está demostrado / erratas:** En la página 60 figura `firs()` como errata tipográfica de `first()`. Los nombres de archivo como `77-jQuery-DOM-get-text.html` no implican que exista un método `.get-text()`.

## Ajax, XMLHttpRequest, jQuery.load y carga de scripts

[Apartado: Ajax](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#ajax-y-comunicacion-asincrona) · [Apartado: XMLHttpRequest](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#xmlhttprequest-paso-a-paso) · [Apartado: Ajax con jQuery](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#ajax-con-jquery) · [Apartado: async y defer](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#async-y-defer)

- **Qué saber:** Ajax coordina HTML/CSS, DOM, JavaScript y `XMLHttpRequest` para actualizar partes de la página sin recarga completa. Puede pedir archivos estáticos (`test.xml`, `test.txt`) y transportar JSON además de XML.
- **Qué distinguir:**
  - `readyState === 4` (la petición/respuesta ha finalizado en el cliente) frente a `status === 200` (el servidor respondió con código HTTP satisfactorio; un `404` también alcanza `readyState === 4`).
  - `responseText` (cadena) frente a `responseXML` (documento XML analizado).
  - `async` (descarga paralela y ejecución inmediata al completarse, sin garantizar orden entre varios scripts) frente a `defer` (descarga paralela y ejecución tras analizar el documento, respetando el orden de aparición) y frente a un `<script>` clásico sin ambos (bloquea el análisis mientras descarga y ejecuta).
- **Cómo interpretar `23Ajax.html`:** Asigna `http_request.onreadystatechange = alertContents` (referencia a la función, **sin paréntesis**), abre con `open('GET', url, true)` (tercer parámetro `true` = asíncrono) y envía `send(null)`. En `alertContents()`, valida primero `readyState == 4` y dentro `status == 200`, tomando `xmldoc.getElementsByTagName('root').item(0).firstChild.data`. Las ramas `ActiveXObject` y `overrideMimeType` son compatibilidad histórica.
- **Qué regla aplicar:** En `$("section").load("test.txt #p2")`, el espacio separa URL y selector de fragmento; `.load()` reemplaza el **contenido interior** de `<section>`, no sustituye necesariamente la etiqueta `<section>`. En HTML, `async` y `defer` son atributos booleanos: su mera presencia activa el comportamiento.
- **Error frecuente y motivo:** Escribir `onreadystatechange = procesarRespuesta()` (ejecuta la función al asignar y guarda `undefined`), escribir `async="false"` esperando desactivar `async`, o dar por exitosa una descarga solo por `readyState === 4`.
- **Qué no está demostrado / erratas:** El PDF escribe `XMLHTTPRequest` en títulos (no válido en JS sensible a mayúsculas). Las frases «deja de existir el botón atrás» o «no hay relación 1 a 1» describen limitaciones si no se gestiona el historial (pese a existir la API History) o la asincronía de interacciones de usuario, no ausencia de respuesta HTTP ni prohibición técnica absoluta.

## JSON, servicios web y fetch con async/await

[Apartado: JSON](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#json-estructuras-y-sintaxis) · [Apartado: JSON y JS](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#json-y-objetos-javascript) · [Apartado: servicios web](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#un-mismo-dato-en-json-y-xml) · [Apartado: fetch](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#la-clase-climaapi)

- **Qué saber:** JSON solo admite objetos (`{...}` con claves entre comillas dobles), arrays (`[...]`), cadenas con comillas dobles, números (sin todas las notaciones de JS), `true`, `false` y `null`. `JSON.parse()` deserializa texto a datos JS; `JSON.stringify()` serializa datos a texto JSON.
- **Qué distinguir:**
  - **JSON (formato de datos)** frente a **objeto JavaScript en memoria**: asignar `lista.ver = function() {}` en JS no hace que las funciones sean válidas en JSON.
  - Lectura de OpenWeatherMap en **JSON** (`datos.name`, `datos.sys.country`, `datos.weather[0].description`, timestamps `dt`/`sunrise`/`sunset` multiplicados por `1000` para `new Date(...)`) frente a **XML** (`city` atributo `name`, elemento `<country>` como texto, atributos de `temperature`).
  - En `fetch`: **dos `await` distintos** (`const respuesta = await fetch(url)` obtiene un `Response` al llegar cabeceras; `const datos = await respuesta.json()` lee y analiza el cuerpo). Además, `FormData` en `body` se usa para **enviar** en POST, mientras `response.json()`, `text()`, `blob()`, `arrayBuffer()` y `body` sirven para **leer** respuestas.
- **Cómo interpretar `ClimaAPI` (`126-fetch-clase-climaAPI.html`):** Limpia con `.trim()`, si queda vacía corta con `return`, codifica la ciudad con `encodeURIComponent(ciudad)`, espera `fetch(url)`, comprueba `if (!respuesta.ok) throw new Error('Ciudad no encontrada')`, espera `respuesta.json()`, lee `datos.main.temp` y `datos.weather[0].description` y maneja fallos en `catch`.
- **Error frecuente y motivo:** Omitir `await` en `respuesta.json()` (queda una `Promise` pendiente), olvidar `if (!respuesta.ok)` (un 404/500 no rechaza la promesa de `fetch`), o creer que `fetch` es un método de `JSON`.
- **Qué no está demostrado / erratas:** Errata `JSOON` (p. 121) y `http:s//` (p. 146). El mensaje `'Ciudad no encontrada'` en `ClimaAPI` se lanza para cualquier `!respuesta.ok`, no solo cuando la ciudad no existe. El ajuste manual de zona horaria del ejemplo XML y las claves API de OpenWeatherMap o capturas de Flickr no prueban vigencia actual ni conversión UTC universal.

## Canvas 2D: coordenadas, trayectorias y texto

[Apartado: coordenadas y contexto](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#canvas-coordenadas-y-contexto) · [Apartado: figuras, curvas y texto](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#canvas-figuras-curvas-y-texto)

- **Qué saber:** Se obtiene el contexto con `canvas.getContext('2d')` (`CanvasRenderingContext2D`). El origen `(0,0)` está en la **esquina superior izquierda**; **X crece a la derecha** y **Y crece hacia abajo**. `rgba(r, g, b, a)` usa 0–255 en canales y 0–1 en opacidad.
- **Cómo interpretar `22Canvas.html`:**
  - `fillRect(30, 30, 75, 70)` sitúa la esquina superior izquierda en `(30, 30)` con **anchura 75** y **altura 70**, por lo que la esquina inferior derecha queda en `(105, 100)`, no en `(75, 70)`.
  - Los rectángulos posteriores se superponen sobre los anteriores según su opacidad (`rgba`).
  - Las trayectorias requieren `beginPath()`, definición geométrica (`moveTo`, `lineTo`, `bezierCurveTo`, `quadraticCurveTo`, `arc`, `closePath()`) y **pintado explícito** (`stroke()` para contorno o `fill()` para relleno).
  - En `arc(xCentro, yCentro, radio, inicio, fin, antihorario)`, los ángulos van en radianes (`2 * Math.PI` = circunferencia completa; `0.75 * Math.PI` = 135°).
  - `strokeText("¡Hola a todos!", 50, 400)` dibuja píxeles sobre el lienzo; no crea nodos `<h1>` ni `<p>` en el DOM.
- **Error frecuente y motivo:** Interpretar los dos últimos argumentos de `fillRect` como coordenadas finales, o olvidar `stroke()`/`fill()` tras `lineTo()`.
- **Qué no está demostrado / erratas:** En la página 179 el título escribe `fillStyle()`, pero en JavaScript `fillStyle` y `strokeStyle` son **propiedades** a las que se asigna un valor (`contexto.fillStyle = ...`), no funciones.

## Geolocalización, File API, catálogo HTML5 y Plotly

[Apartado: geolocalización](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#geolocalizacion-y-cartografia) · [Apartado: File API](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#file-lectura-local-y-svg) · [Apartado: catálogo](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#api-que-enumera-el-material) · [Apartado: Plotly](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#bibliotecas-externas-y-plotly)

- **Qué distinguir:**
  - **Geolocation API** (navegador, pide permiso al usuario y requiere HTTPS, entrega coordenadas mediante callbacks asíncronos en `navigator.geolocation.getCurrentPosition`) frente a **Google Maps / Leaflet / OpenLayers** (bibliotecas o servicios cartográficos externos que dibujan mapas y marcadores; Google Maps no forma parte del estándar HTML5).
  - **`FileReader` (File API)** lee en el propio navegador un archivo elegido por el usuario (`input[type="file"].files[0]`) **sin subirlo al servidor**, frente a **`fetch`** o **`XMLHttpRequest`**, que solicitan recursos por URL a un servidor.
  - **`console.log`** escribe en la consola de desarrollo sin insertar nodos en la página.
- **Cómo interpretar `CargadorSVG` (`125-API-File-cargadorSVG.html`):** Al evento `change`, toma `evento.target.files[0]`, comprueba `archivo.type === 'image/svg+xml'`, crea un `FileReader`, registra `onload` y llama a `readAsText(archivo)`. Cuando termina la lectura, `DOMParser().parseFromString(texto, 'image/svg+xml')` genera el árbol y reemplaza el contenedor con `documentElement`.
- **Error frecuente y motivo:** Leer propiedades de ubicación o el resultado de `FileReader` justo después de llamar a `getCurrentPosition` o `readAsText` (son asíncronos y aún no tienen valor), o asumir que `files` en selección múltiple concatena el contenido de todos los archivos.
- **Qué no está demostrado / erratas y límites:**
  - En `105-ClaseGeolocalizacionManejoErrores.js`, `getPosicion` guarda `this.altitud`, pero `verTodo()` imprime `this.altitude` (`undefined`). Además conserva la rama histórica `error.UNKNOWN_ERROR`.
  - En `119-Google-maps-polilinea.html`, `Polyline` une las coordenadas en el orden del array; **no calcula rutas por carretera**.
  - `CargadorSVG` filtra `archivo.type`, pero **no comprueba `parsererror`** tras `DOMParser` (a diferencia de `121-Promesas-xml.js`), por lo que no garantiza XML/SVG bien formado.
  - El catálogo de pp. 169–171 solo enumera APIs (Web Storage, WebSocket, Web Workers, etc.) sin demostrar autorización ni igualar Web Storage a cookies.
  - `ClasificadorHidrologicoAnual` (`700ClasificacionHidrologicaAnual-01-05.html`) muestra integración con `Plotly.newPlot`, `fetch` y cálculo propio; **no introduce criterios hidrológicos como teoría evaluable de SEW**.

## Cómo afrontar afirmaciones combinadas y código

- En preguntas con afirmaciones **I, II, III y IV**, evalúa cada una de forma independiente atendiendo a condiciones, cuantificadores («siempre», «solo», «exige») y excepciones documentadas.
- Distingue con rigor las opciones de conjunto y conteo: **«Todas son correctas»** exige 4 verdaderas; **«Todas son falsas»** exige 0 verdaderas; **«Alguna es incorrecta»** equivale a 1, 2, 3 o 4 incorrectas; **«Exactamente una es incorrecta»** equivale a 3 verdaderas y 1 falsa.
- En fragmentos de código, sigue el orden real de ejecución: diferencia definición/registro de eventos frente a disparo del evento, comprueba nombres exactos (mayúsculas, erratas conocidas como `this.altitude` o `fillStyle`), índices base 0 y estados asíncronos (`readyState`/`status`, doble `await`, `onload`).

## Autoevaluación

- [Cuestionario fácil (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript--facil)
- [Cuestionario medio (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript--medio)
- [Cuestionario difícil (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript--dificil)
