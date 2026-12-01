---
asignatura: Software y Estándares para la Web
titulo: Computación en la Web — claves de examen
resumen: Distinciones, reglas, lectura de mensajes HTTP, código Python, errores frecuentes y límites de Computación en la Web.
fuente: 1-Computacion-Web.pdf
---

# Computación en la Web: claves de examen

Guía práctica para repasar distinciones conceptuales, lectura de trazas HTTP, interpretación de código y límites documentales de [la unidad](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web), sin presuponer preguntas concretas de evaluación.

## Sitios estáticos, dinámicos y reparto del cálculo

[Ampliar en los apuntes](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#sitios-estaticos-y-dinamicos) y [computación en cliente y servidor](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#el-servidor-web-y-el-intercambio-de-mensajes).

- **Qué saber:** La Web nace en 1989 con documentos enlazados. Un sitio estático mantiene contenido fijo mientras su autor no lo modifique; uno dinámico calcula la salida al recibir la consulta. Un servidor web es el **programa** que procesa peticiones HTTP y emite respuestas, no necesariamente un ordenador físico completo.
- **Qué distinguir:** *Dinamismo* (si la respuesta se genera mediante cálculo) frente a *ubicación* (cliente si ejecuta el navegador tras recibir el recurso; servidor si calcula antes de responder con CGI, PHP, ASP, JSP o Node.js). También conviene separar **flexibilidad** (adaptar información al cliente) de **eficiencia** (evitar almacenar todos los datos localmente).
- **Error frecuente y motivo:** Atribuir carácter dinámico a cualquier página con enlaces, o pensar que toda respuesta HTTP es HTML. Los diagramas iniciales simplifican la respuesta como HTML, pero el propio tema muestra recursos no HTML como imágenes o datos de programas.
- **Qué no está demostrado:** Las ventajas de menor coste, estabilidad o seguridad del modelo estático son comparativas de las diapositivas, no una certificación automática de invulnerabilidad.

## Arquitectura TCP/IP y capas

[Ampliar en los apuntes](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#tcp-ip-y-sus-capas).

- **Qué saber:** TCP/IP agrupa reglas estandarizadas en cuatro capas del esquema docente: aplicación (HTTP), transporte (TCP), Internet (IP) e interfaz de red.
- **Qué distinguir:** IP direcciona paquetes en la capa de Internet; TCP gestiona la comunicación y entrega en transporte; HTTP pertenece a aplicación aunque utilice TCP por debajo.
- **Error frecuente y motivo:** Colocar HTTP en transporte por depender de TCP, o suponer que IP resuelve nombres de dominio por sí solo.
- **Erratas y límites:** La figura de la página 15 duplica `ICMP` en dos capas y menciona protocolos sin desarrollarlos; esa repetición se conserva como rasgo gráfico del original, sin autorizar una clasificación adicional.

## Direcciones HTTP, recursos y tipos MIME

[Ampliar en los apuntes](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#protocolo-de-aplicacion-y-direcciones) y [recursos y representaciones](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#recursos-y-representaciones).

- **Qué regla aplicar:** En el formato `http://<dirección o dominio>:<puerto>/<ruta>`, si se omite el puerto se asume **80**; si se omite la ruta, se toma **`/`**. Esta sintaxis identifica el recurso, a diferencia de la línea inicial de petición HTTP (`GET /index.html HTTP/1.1`).
- **Qué distinguir:** Un **recurso** (identificado por una **URI**) de un archivo físico homónimo en disco: tras la URI puede haber un fichero, una consulta a base de datos, un programa o una pasarela a otro sistema. Además, el **tipo MIME** (`Content-Type`) indica cómo interpretar la representación (`text/plain`, `text/html`, `application/xml`, `image/jpeg`), distinto de su tamaño (`Content-Length`).
- **Errata del original:** La enumeración de la página 22 escribe `image/jpg`, mientras que la cabecera de ejemplo utiliza `image/jpeg`. Al interpretar o redactar cabeceras debe emplearse `image/jpeg`.

## Mensajes HTTP/1.x, métodos y códigos

[Ampliar en los apuntes](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#estructura-de-peticion-y-respuesta), [métodos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#metodos-o-verbos) y [códigos y compatibilidad](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#codigos-de-respuesta-y-compatibilidad-historica).

- **Cómo interpretar mensajes:** Un mensaje completo HTTP/1.x sigue el orden estricto: línea inicial → cabeceras `nombre: valor` → **línea en blanco** → cuerpo (cuando procede).
  - En petición: `MÉTODO destino versión` (ej., `GET /index.html HTTP/1.1`).
  - En respuesta: `versión código frase` (ej., `HTTP/1.1 200 OK` o `404 Not found`).
- **Qué distinguir en verbos y códigos:** `GET` pide un recurso; `HEAD` solicita solo las cabeceras sin cuerpo; `POST` envía datos para procesar; `PUT` y `DELETE` crean o eliminan en la tabla introductoria (sin agotar la especificación); `TRACE` refleja la solicitud; `CONNECT` abre un túnel; `OPTIONS` consulta capacidades. En códigos: `2xx` éxito, `3xx` redirección, `4xx` error de petición del cliente y `5xx` error del servidor.
- **Error frecuente y motivo:** Confundir el código `200` con la página mostrada (el navegador dibuja el cuerpo según `Content-Type`, no el número de estado) o tratar los mensajes simples HTTP/0.9 (GET sin cabeceras / respuesta solo con contenido) como el formato habitual con metadatos.
- **Erratas y límites:** En el ejemplo recortado de respuesta, `Content-Length: 80554` corresponde al cuerpo completo del PDF, no al fragmento abreviado; además, la captura de la página 23 contiene una etiqueta de cierre de `head` mal escrita que no debe reproducirse.

## Cabeceras, estado y cookies

[Ampliar en los apuntes](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#cabeceras-estado-y-cookies).

- **Qué distinguir:**
  - **Dirección de cookies:** `Set-Cookie` viaja en la **respuesta** del servidor para fijar el dato; `Cookie` viaja en la **petición** del cliente para devolverlo.
  - **Validación condicional:** `ETag` (respuesta) se empareja con `If-None-Match` (petición); las condiciones por fecha usan `If-Modified-Since` (relacionadas con `304`).
  - **Identificación de software:** `User-Agent` (cliente) frente a `Server` (servidor).
  - **Codificación frente a caracteres:** `Accept-Encoding` declara codificaciones de contenido aceptadas; `Accept-Charset` trata juegos de caracteres. El rótulo «de caracteres» del PDF para `Accept-Encoding` es impreciso.
- **Qué regla aplicar:** Que HTTP sea **sin estado** significa que cada mensaje no arrastra automáticamente memoria de peticiones previas; las cookies aportan continuidad en la capa de aplicación enviando datos explícitos.
- **Error frecuente y motivo:** Deducir del carácter sin estado que toda transacción obliga a cerrar la conexión TCP tras recibir un único recurso. La página 25 usa ese cierre como modelo simplificado, no como consecuencia necesaria de la ausencia de estado. Asimismo, la mención a HTTP/3 como borrador en julio de 2021 refleja la fecha de la diapositiva, no su estado actual.

## Inspección HTTP y lectura de `02200-HTTP.py`

[Ampliar en los apuntes](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#inspeccion-de-http-y-ejemplo-python).

- **Cómo interpretar `02200-HTTP.py`:**
  1. `conexion = http.client.HTTPConnection(sitioWeb)` crea una conexión **HTTP sin cifrar**, aunque después imprima `http.client.HTTP_PORT` (80) y `http.client.HTTPS_PORT` (443).
  2. `conexion.request("GET", "/")` emite la solicitud; `respuesta = conexion.getresponse()` recupera el objeto respuesta.
  3. Comprueba `respuesta.version` solo para `10` (`HTTP/1.0`) y `11` (`HTTP/1.1`), lee `respuesta.headers['Content-type']`, `Date`, `status`, `reason` y convierte `respuesta.getheaders()` en diccionario para `pprint`.
  4. `contenidos = respuesta.read()` lee los bytes del cuerpo y `open("contenidos-"+sitioWeb+".html", "wb")` los escribe en binario sin validarlos.
- **Error frecuente y motivo:** Suponer que imprimir `HTTPS_PORT` activa TLS, que la extensión `.html` transforma una imagen o JSON en HTML, o que `getresponse()` sigue redirecciones `3xx` automáticamente.
- **Qué no está demostrado:** Las capturas de Chrome, `curl` o de ejecución del script muestran salidas históricas concretas, no respuestas garantizadas al ejecutar hoy.

## HTTPS, complementos históricos y scripts

[Ampliar en los apuntes](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#https), [complementos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#recursos-incrustados-y-complementos) y [scripts y DHTML](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#scripts-y-dhtml).

- **Qué distinguir en seguridad y arquitectura:**
  - **HTTPS** (HTTP sobre SSL/TLS, puerto estándar **443**, alternativa citada **4433**) cifra el canal frente a interceptación; ni corrige errores de la aplicación ni traslada lógica del servidor al cliente.
  - **`object` y `embed`** incrustan recursos externos (`data` señala el recurso, `type` su MIME, `<param>` sus parámetros; `embed` pasó de los navegadores a HTML5). El ejemplo de Flash normaliza comillas tipográficas del PDF y no prueba que hoy pueda ejecutarse.
  - **Complementos históricos:** applets Java (`applet` desaprobada, requiere JVM), ActiveX (ligado a Internet Explorer en Windows, amplio acceso local y riesgos), Flash (retirado en diciembre de 2020) y Silverlight (descontinuado el 12 de octubre de 2021). Ahorran comunicaciones tras la descarga, pero exigen instalación, permisos de administración, confianza y plantean riesgos de malware y accesibilidad.
  - **`script` y DHTML:** el navegador aporta el entorno de ejecución (JavaScript/ECMAScript) sin instalar complementos por lenguaje. **DHTML** agrupa históricamente HTML, CSS, JavaScript y DOM; la estandarización del DOM mitigó incompatibilidades entre navegadores.
- **Error frecuente y motivo:** Interpretar que un script visible en el cliente es seguro por poderse leer, o tomar las estadísticas de la página 65 y el ejercicio optativo de Python con complemento (p. 72) como pruebas de vigencia técnica actual.

## Cómo afrontar afirmaciones combinadas y código

- Evalúa **I, II, III y IV por separado** contrastando sujeto, dirección (cliente frente a servidor), condición, puerto o versión antes de mirar las opciones.
- Distingue con rigor las fórmulas de conjunto: **«todas son correctas»** exige cero excepciones; **«todas son falsas»** exige cero verdaderas; **«alguna es incorrecta»** equivale a una o más (no excluye que haya dos o cuatro falsas); **«exactamente una es incorrecta»** exige que tres sean verdaderas y una sola falsa.
- Ante fragmentos de código (`02200-HTTP.py`, mensajes HTTP o `<object>`), revisa primero contexto, orden de ejecución, tipos y límites del ejemplo (como `HTTPConnection`, modo `wb`, líneas en blanco o erratas documentadas) antes de concluir qué efecto producen.

## Autoevaluación

- [Test fácil: 50 preguntas](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-computacion-web--facil)
- [Test medio: 50 preguntas](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-computacion-web--medio)
- [Test difícil: 50 preguntas](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-computacion-web--dificil)
