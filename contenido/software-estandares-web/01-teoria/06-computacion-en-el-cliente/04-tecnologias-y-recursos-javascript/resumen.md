---
asignatura: Software y Estándares para la Web
titulo: Tecnologías y recursos relacionados con JavaScript — resumen
resumen: Síntesis de primera lectura sobre jQuery, Ajax, XMLHttpRequest, JSON, fetch, Canvas, geolocalización, File API y bibliotecas.
fuente: 4-Tecnologias-y-recursos-relacionados-JavaSript.pdf
---

# Tecnologías y recursos relacionados con JavaScript: resumen

Este tema articula la programación en el cliente en cinco niveles: lenguaje JavaScript, objetos en memoria, **DOM**, **API del navegador** y bibliotecas o servicios externos. Su hilo conductor es **seleccionar elementos, reaccionar a eventos, obtener datos y representarlos** sin recargar la página ([mapa del tema](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#objetivos-y-mapa-del-tema), [p. 4](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=4)).

## jQuery: carga, selección, DOM y dimensiones

**jQuery** unifica selección DOM, eventos, CSS, efectos y Ajax sobre JavaScript; requiere cargarse (local o CDN) **antes** de cualquier script que use `$` o `jQuery`. El PDF mezcla referencias a las versiones 4.1.0, 3.6.1 y 3.6.0, incluye `jquery4.1.0.min.js` sin guion y URLs rotas en diapositivas, y sus porcentajes de cuota corresponden a capturas de época ([finalidad y carga](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#jquery-finalidad-y-carga), [p. 9](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=9)).

En `$(selector).accion()`, documento preparado (`ready`, distinto de esperar imágenes), registro del gestor (`click`, `on`) y ejecución son instantes separados. Los índices empiezan en cero (`:eq(3)` elige el cuarto elemento, no cuatro) y `firs()` (p. 60) es errata de `first()` ([selección y eventos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#seleccion-y-eventos-con-jquery)). Clases como `BombillaControl` encapsulan selecciones `$` usando flechas para conservar `this` ([encapsulación](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#una-clase-que-conserva-las-selecciones)).

| Operación jQuery | Métodos principales | Distinción clave |
|---|---|---|
| Contenido y controles | `text()`, `html()`, `val()` | Texto plano, marcado HTML o valor de formulario |
| Atributos y estilo | `attr()`, `prop()`, `css()` | Atributo del marcado frente a propiedad del objeto DOM |
| Inserción | `append`/`prepend`, `before`/`after` | Dentro del elemento frente a hermano adyacente |
| Eliminación | `empty()`, `remove()`, `detach()` | Vaciar hijos, eliminar nodo o retirarlo conservando datos/eventos |
| Recorrido | `children()`, `find()`, `closest()`, `contents()` | Hijos directos, descendientes, ascenso desde sí o con nodos texto |

`width()` mide contenido; `innerWidth()` suma relleno y `outerWidth()` añade borde (y margen opcional), evitando sumar dos veces el relleno ([dimensiones](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#el-modelo-de-caja-aplicado-a-jquery)).

![Modelo de caja con contenido, padding, borde y margen y sus medidas width, innerWidth y outerWidth.](figuras/pagina-037-dimensiones-jquery.png)

*Figura original ([p. 37](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=37)): capas del modelo de caja en jQuery.*

## Ajax, XMLHttpRequest, carga de scripts y fetch

**Ajax** combina HTML/CSS, DOM, JavaScript y comunicación asíncrona mediante `XMLHttpRequest` (admite **JSON** además de XML y archivos estáticos). Permite interactuar mientras llegan respuestas parciales, pero exige avisos visuales de carga y no prohíbe gestionar el historial (API History) ni reduce tráfico por sí solo ([Ajax](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#ajax-y-comunicacion-asincrona), [p. 81](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=81)).

![El navegador envía una petición mediante XMLHttpRequest, el servidor responde y JavaScript actualiza el documento.](figuras/pagina-083-funcionamiento-ajax.png)

*Figura original ([p. 83](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=83)): ciclo de petición y actualización parcial.*

En `XMLHttpRequest`, el callback se asigna sin paréntesis a `onreadystatechange`, se abre con `open(metodo, url, true)` y se envía con `send(null)`. `readyState === 4` solo indica fin de recepción; hay que comprobar aparte `status === 200` y leer `responseText` o `responseXML` ([XMLHttpRequest](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#estado-de-la-peticion-y-estado-http)). En jQuery, `$("section").load("test.txt #p2")` actualiza el contenido interno sin sustituir la etiqueta `section` ([Ajax con jQuery](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#ajax-con-jquery)).

| Carga de script externo | Descarga paralela | Ejecución y orden |
|---|---|---|
| Sin `async` ni `defer` | No (bloquea análisis) | Inmediata al encontrarse, en orden |
| `defer` | Sí | Tras analizar el documento, en orden |
| `async` | Sí | Al completarse la descarga, sin orden asegurado |

`async` y `defer` son atributos booleanos HTML: `async="false"` no desactiva la asincronía ([async y defer](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#async-y-defer)).

| Aspecto | `XMLHttpRequest` | `fetch` con `async/await` |
|---|---|---|
| Flujo | Callback `onreadystatechange` | Dos `await`: `fetch(url)` (`Response`) y `respuesta.json()` (cuerpo) |
| Éxito HTTP | `readyState === 4 && status === 200` | Verificar `respuesta.ok` antes de leer el cuerpo (`ClimaAPI`) |
| Otros cuerpos | `responseText` / `responseXML` | `text()`, `blob()`, `arrayBuffer()`, `body`; envío con `FormData` |

`fetch` es una API del entorno web distinta del núcleo ECMAScript ([Fetch](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#fetch-y-async-await), [p. 154](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=154)).

## JSON y servicios web

**JSON** es un formato textual basado en objetos (`{"clave": valor}`) y arrays (`[...]`). Exige comillas dobles en cadenas y claves y **no admite funciones** como valor; `JSON.parse` y `JSON.stringify` convierten entre texto y datos, y añadir métodos a un objeto JS en memoria no vuelve válidas las funciones en JSON ([JSON](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#json-y-objetos-javascript), [p. 124](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=124)).

En OpenWeatherMap, JSON navega propiedades/arrays (`datos.weather[0].description`, tiempos `× 1000` para `Date`) y XML distingue atributos de texto (`city@name`, `<country>`). Claves API y capturas de Flickr pertenecen al momento del material ([servicios web](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#un-mismo-dato-en-json-y-xml)).

## Canvas, Geolocalización, File API y Plotly

`console.log` depura sin alterar el DOM. El catálogo (pp. 169–171) enumera APIs como Web Storage (no idéntica a cookies), WebSocket o Web Workers sin desarrollar todas ([catálogo](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript#api-que-enumera-el-material)):

| Tecnología | Propósito | Regla o límite esencial |
|---|---|---|
| **Canvas 2D** | Dibujo por píxeles (`getContext('2d')`) | Origen `(0,0)` arriba-izquierda; Y abajo; `fillRect(x,y,w,h)` usa dimensiones; `fillStyle` es propiedad |
| **Geolocation** | Coordenadas autorizadas (`getCurrentPosition`) | Exige permiso y HTTPS; asíncrona; distinta de Google Maps; `Polyline` no calcula rutas |
| **File API** | Lectura local (`FileReader`) | Sin subir al servidor (distinta de `fetch`); uso en `onload`; `CargadorSVG` no verifica `parsererror` |
| **Plotly** | Gráficos interactivos externos | `ClasificadorHidrologicoAnual` separa cálculo y gráfico sin añadir teoría hidrológica a SEW |

## Continuar el estudio

- [Apuntes completos de la unidad](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript)
- [Claves de examen y errores frecuentes](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript&vista=examen)
- Cuestionarios: [Fácil](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript--facil) · [Medio](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript--medio) · [Difícil](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-tecnologias-y-recursos-javascript--dificil)
- [PDF original (221 páginas)](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf)
