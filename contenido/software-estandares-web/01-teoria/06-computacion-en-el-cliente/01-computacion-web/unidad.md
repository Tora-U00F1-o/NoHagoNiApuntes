---
asignatura: Software y Estándares para la Web
titulo: Computación en la Web
resumen: Sitios estáticos y dinámicos, computación en cliente y servidor, TCP/IP, HTTP, HTTPS y evolución de las tecnologías del cliente.
fuente: 1-Computacion-Web.pdf
---

# Computación en la Web

## Contenido

- [Objetivos y contexto](#objetivos-y-contexto)
- [Sitios estáticos y dinámicos](#sitios-estaticos-y-dinamicos)
- [Computación en el cliente y en el servidor](#computacion-en-el-cliente-y-en-el-servidor)
- [TCP/IP y sus capas](#tcp-ip-y-sus-capas)
- [HTTP: recursos, direcciones y tipos](#http-recursos-direcciones-y-tipos)
- [Mensajes y métodos HTTP](#mensajes-y-metodos-http)
- [Cabeceras, estado y cookies](#cabeceras-estado-y-cookies)
- [Inspección de HTTP y ejemplo Python](#inspeccion-de-http-y-ejemplo-python)
- [HTTPS](#https)
- [Recursos incrustados y complementos](#recursos-incrustados-y-complementos)
- [Scripts y DHTML](#scripts-y-dhtml)
- [Repaso y ejercicio propuesto](#repaso-y-ejercicio-propuesto)
- [Síntesis, referencias y cobertura](#sintesis-referencias-y-cobertura)

## Objetivos y contexto

Una página web puede limitarse a entregar información ya escrita o participar en una aplicación que calcula resultados, consulta datos y responde a las acciones del usuario. Este tema explica **dónde ocurre esa computación** y **cómo se intercambian sus entradas y resultados**.

Al terminar conviene poder seguir una petición desde el navegador hasta el servidor; distinguir un recurso, su dirección, su tipo y su contenido; leer una petición y una respuesta HTTP; explicar el papel de HTTPS; y reconocer las diferencias entre los complementos históricos y los scripts ejecutados por el navegador.

Los apuntes desarrollan el [PDF original de 73 páginas](1-Computacion-Web.pdf). Las referencias usan la posición real de cada página. Las versiones, estadísticas y capturas se conservan como información del material docente, sin presentarlas como una comprobación del estado actual de los servicios.

## Sitios estáticos y dinámicos

### Información almacenada e información calculada

El PDF sitúa el origen de la Web en 1989 y describe una primera etapa basada en documentos HTML enlazados. En un **sitio estático**, la información permanece como la dejó su autor hasta que este la modifica. Los enlaces permiten recorrer las páginas, pero el modelo descrito no calcula una respuesta personalizada ni consulta una base de datos para cada visita.

Este enfoque puede bastar para una presentación de una organización: quién es, dónde está y qué servicios ofrece. El documento lo asocia con menor coste y mayor estabilidad y seguridad. Son ventajas comparativas del modelo simplificado de las diapositivas, no garantías automáticas de cualquier sitio concreto.

En un **sitio dinámico**, la información se genera automáticamente cuando alguien solicita su visualización. Puede variar con el momento o con la persona que consulta. Una sección de noticias, una consulta de datos o la información meteorológica requieren algún procesamiento para decidir qué mostrar.

| Criterio | Modelo estático del PDF | Modelo dinámico del PDF |
|---|---|---|
| Origen de la respuesta | Información preparada por el autor | Información producida mediante computación |
| Variación entre consultas | La misma mientras el autor no la cambie | Puede depender de usuario, momento y datos |
| Ejemplo | Descripción de una empresa | Consulta meteorológica o de una base de datos |
| Ventaja destacada | Sencillez de mantenimiento y despliegue | Adaptación de la información al cliente |

La **flexibilidad** del sitio dinámico consiste en adaptar la información; la **eficiencia** que destaca el PDF consiste en que el usuario puede interactuar con la aplicación sin almacenar localmente toda su información. La contrapartida es que hay que realizar computación en algún punto de la arquitectura. [Páginas 4–6](1-Computacion-Web.pdf#page=4).

### Formas de producir dinamismo

El documento distingue computación en el cliente, con recursos incrustados o scripts, y computación en el servidor. Para esta última menciona **CGI**, una especificación para ejecutar programas en servidores web, y tecnologías con código o scripts del servidor: PHP, ASP, Java Server Pages y JavaScript con Node.js. También cita servicios web y REST. Aquí se introducen como alternativas; el PDF no desarrolla sus implementaciones.

**Explicación didáctica:** «dinámico» describe que se calcula o modifica información. «Cliente» y «servidor» indican dónde se hace ese trabajo. Son dos preguntas diferentes: qué cambia y quién lo calcula.

## Computación en el cliente y en el servidor

### El servidor web y el intercambio de mensajes

Un **servidor web** es un programa que procesa peticiones HTTP y envía respuestas HTTP. El navegador o agente de usuario actúa como cliente. No hay que identificar necesariamente «servidor» con una máquina física: la definición del tema se refiere al programa que atiende la comunicación.

::: proceso
Navegador → Petición HTTP → Servidor web → Respuesta HTTP → Navegador
:::

En la **computación en el cliente**, el servidor entrega el documento y el navegador ejecuta las instrucciones en la máquina del usuario. En la **computación en el servidor**, este procesa primero la petición y devuelve el resultado. Las ilustraciones de las páginas 8 y 12 muestran varios clientes conectados al mismo servidor; lo que cambia es el lugar donde se efectúa el cálculo.

| Aspecto | Cliente | Servidor |
|---|---|---|
| Momento del cálculo mostrado | A partir de la respuesta recibida | Antes de devolver la respuesta calculada |
| Lugar | Máquina del usuario | Equipo que ejecuta el servicio |
| Responsable de ejecutar | Navegador y sus capacidades | Programa del servidor |
| Relación con la respuesta | Interpreta el HTML y ejecuta el código recibido | Produce el resultado que recibe el navegador |

Las figuras simplifican la respuesta como HTML. Más adelante el propio tema explica que HTTP transporta imágenes y otros tipos de recursos: «respuesta HTTP» no equivale siempre a «página HTML». [Páginas 8–12](1-Computacion-Web.pdf#page=8).

## TCP/IP y sus capas

**TCP/IP** abrevia *Transmission Control Protocol / Internet Protocol*. El tema lo presenta como un conjunto de reglas estandarizadas que permite comunicarse a los equipos de una red. TCP e IP son protocolos distintos: en la explicación del PDF, IP se ocupa del direccionamiento y TCP de la entrega de datos mediante la comunicación establecida.

![Modelo TCP/IP con capas de aplicación, transporte, Internet e interfaz de red, y ejemplos de protocolos.](figuras/pagina-015-modelo-tcp-ip.png)

**Figura original, [página 15](1-Computacion-Web.pdf#page=15).** El esquema sitúa HTTP en aplicación, TCP en transporte e IP en Internet. La interfaz de red aparece debajo. Permite distinguir el protocolo que expresa la solicitud web de los mecanismos que transportan esa solicitud.

| Capa del esquema | Idea que interesa en este tema |
|---|---|
| Aplicación | Intercambios que interpreta el software de aplicación; HTTP es el ejemplo web |
| Transporte | Comunicación y entrega; el tema se apoya en TCP |
| Internet | Direccionamiento mediante IP |
| Interfaz de red | Acceso a la red subyacente |

**Límite de la figura:** contiene listados de protocolos que el PDF no desarrolla e incluso repite ICMP en dos capas. Se conserva como ilustración original; no se usa esa duplicación para deducir una clasificación adicional. Tampoco se deduce que «obtener una dirección» signifique que IP resuelva por sí solo un nombre de dominio. [Páginas 14–15](1-Computacion-Web.pdf#page=14).

## HTTP: recursos, direcciones y tipos

### Protocolo de aplicación y direcciones

**HTTP** significa *HyperText Transfer Protocol*. Define la sintaxis y la semántica con las que clientes, servidores y proxies se comunican. El modelo del tema es **petición/respuesta**: el cliente pide y el servidor responde. El servidor escucha en un puerto, y el documento utiliza **80 como puerto por defecto de HTTP**.

La dirección se presenta de esta forma:

```text title="Esquema de dirección del PDF" origen="página 18"
http://<dirección o dominio>:<puerto>/<ruta>
```

La dirección identifica el destino; el puerto permite alcanzar el proceso servidor; la ruta identifica el recurso solicitado. Si no se escribe un puerto, el ejemplo asume 80. Si no se indica una ruta, se toma `/`, el documento inicial o por defecto. **Esta es una dirección de recurso**, distinta de la línea de petición HTTP que se escribe más adelante. [Páginas 17–19](1-Computacion-Web.pdf#page=17).

### Recursos y representaciones

Un **recurso** es cualquier fuente de contenido web, identificado mediante una URI. Puede corresponder a un archivo del sistema de ficheros, una imagen, una salida calculada a partir de una base de datos o información obtenida de otro servicio.

![Un navegador solicita una URI a un servidor que puede atender archivos, programas, bases de datos y pasarelas hacia otros sistemas.](figuras/pagina-021-recursos-http.png)

**Figura original, [página 21](1-Computacion-Web.pdf#page=21).** El cliente ve una interfaz HTTP común. Detrás del servidor pueden existir archivos, programas, otros servidores, una cámara, información bursátil o el control de un robot. La URI no revela por sí sola cómo se produce el contenido.

El servidor asocia un **tipo MIME** a la representación entregada. El cliente utiliza ese tipo para decidir cómo tratar los datos. El tema muestra `text/plain`, `text/html`, `application/xml` y una respuesta con `Content-Type: image/jpeg` y `Content-Length: 8854`.

**Errata del original:** la lista de la página 22 escribe `image/jpg`, pero su propia cabecera de ejemplo utiliza `image/jpeg`. Los apuntes mantienen esa distinción y utilizan la forma de la cabecera al explicar el ejemplo. [Páginas 20–22](1-Computacion-Web.pdf#page=20).

## Mensajes y métodos HTTP

### Estructura de petición y respuesta

En los ejemplos de HTTP/1.x del PDF, un mensaje completo tiene **línea inicial, cabeceras, una línea en blanco y un cuerpo cuando corresponde**. Las cabeceras son parejas `nombre: valor`; aportan metadatos sobre el intercambio y el contenido.

```plaintext title="Petición HTTP del ejemplo docente" origen="páginas 23 y 27"
GET /index.html HTTP/1.1
Host: www.uniovi.es
User-Agent: Mozilla/5.0
Accept: text/html
Accept-Language: es, en

```

La primera línea contiene método, destino y versión. `Host` identifica el servidor al que se dirige; `Accept` y `Accept-Language` expresan preferencias del cliente. El cuerpo no aparece en esta petición GET ilustrativa.

```plaintext title="Inicio de respuesta HTTP del PDF" origen="página 23"
HTTP/1.1 200 OK
Server: Apache
Content-Length: 80554
Content-Type: text/html; charset=utf-8

```

La respuesta empieza por **versión, código de estado y frase explicativa**. Después vienen los metadatos y, en el ejemplo completo, el HTML. El tamaño 80554 corresponde al cuerpo del ejemplo del PDF, no al bloque recortado que se muestra aquí.

![Petición GET con cabeceras y respuesta 200 con metadatos y un cuerpo HTML.](figuras/pagina-023-mensajes-http.png)

**Figura original, [página 23](1-Computacion-Web.pdf#page=23).** Permite localizar la línea inicial y distinguir las cabeceras del cuerpo. El HTML de la captura contiene un cierre de `head` mal escrito; no debe copiarse como plantilla válida.

### Métodos o verbos

El método indica la operación pedida sobre el recurso. La página 24 reúne los siguientes:

| Método | Finalidad descrita en el documento |
|---|---|
| `GET` | Solicitar un recurso identificado por una URI |
| `POST` | Enviar información para su procesamiento |
| `HEAD` | Obtener las cabeceras de una respuesta sin su cuerpo |
| `PUT` | Crear un recurso, según la descripción abreviada del PDF |
| `DELETE` | Eliminar un recurso |
| `TRACE` | Pedir el reflejo de la solicitud enviada |
| `CONNECT` | Establecer un túnel de comunicación |
| `OPTIONS` | Consultar las opciones o métodos admitidos |

La tabla reproduce el alcance introductorio del original; no constituye una especificación completa de cada método. La distinción principal del tema es que **pedir datos, enviar datos y elegir cómo procesarlos no son lo mismo**. [Páginas 24 y 26–27](1-Computacion-Web.pdf#page=24).

### Códigos de respuesta y compatibilidad histórica

El PDF agrupa los códigos en `2xx` para respuestas satisfactorias, `3xx` para redirecciones, `4xx` para problemas de la petición del cliente y `5xx` para problemas del servidor. Compara `200 OK` con `404 Not found`.

Una **transacción HTTP** es el par formado por petición y respuesta. Las páginas 26 y 31 distinguen mensajes simples y completos por compatibilidad con HTTP/0.9: la petición simple utiliza GET sin cuerpo y la respuesta simple contiene solo el contenido. Esta clasificación es histórica; los mensajes que se estudian con cabeceras y versión corresponden al modelo completo. [Páginas 26–31](1-Computacion-Web.pdf#page=26).

## Cabeceras, estado y cookies

### Cabeceras de petición

| Cabeceras de la página 28 | Información que aportan |
|---|---|
| `Accept`, `Accept-Charset`, `Accept-Language` | Preferencias de representación, caracteres e idioma |
| `Accept-Encoding` | Codificaciones de contenido aceptadas; el rótulo «de caracteres» del PDF es impreciso |
| `Authorization` | Credenciales de autorización |
| `Cache-Control`, `Connection` | Directivas de caché y de conexión |
| `Cookie` | Datos previamente establecidos por el servidor |
| `Content-Length`, `Content-Type` | Longitud y tipo del cuerpo de la petición |
| `Date`, `User-Agent` | Fecha e identificación del agente de usuario |
| `If-Modified-Since`, `If-None-Match` | Condiciones asociadas a fecha o a una etiqueta de versión; el PDF las relaciona con `304` |

### Cabeceras de respuesta

| Cabeceras de la página 30 | Información que aportan |
|---|---|
| `Content-Type`, `Content-Encoding`, `Content-Language` | Tipo, codificación e idioma de la representación |
| `Content-Length`, `Content-Location` | Tamaño y localización alternativa indicada |
| `Cache-Control`, `Expires` | Directivas y vencimiento de caché |
| `ETag` | Identificador de la versión de un recurso |
| `Date`, `Server` | Fecha e identificación del software servidor |
| `Set-Cookie` | Establecimiento de una cookie en el cliente |
| `WWW-Authenticate` | Esquema de autenticación |

No deben intercambiarse `Cookie`, enviada por el cliente, y `Set-Cookie`, enviada por el servidor. Tampoco debe confundirse el tipo del contenido con su tamaño o con el estado del procesamiento.

### Ausencia de estado y cookies

HTTP se explica como un protocolo **sin estado**: una petición no contiene por sí misma la memoria de todas las interacciones anteriores. El documento introduce las cookies para relacionar visitas o intercambios mediante pequeños datos que se devuelven al servidor.

![El navegador recibe una página y una cookie, y vuelve a enviar la cookie al solicitar otra página del mismo servidor.](figuras/pagina-010-cookies.png)

**Figura original, [página 10](1-Computacion-Web.pdf#page=10).** Hay tres pasos: petición inicial, respuesta con cookie y nueva petición que incluye la cookie. La continuidad de la aplicación se representa mediante datos adicionales del intercambio.

::: aviso Dos simplificaciones que conviene separar
La página 25 relaciona cada operación con abrir y cerrar una conexión y afirma que se recoge un único recurso. Se estudia como el modelo simplificado del PDF. **No se deduce del carácter sin estado que toda petición obligue a cerrar la conexión**. Del mismo modo, la mención de HTTP/3 como borrador en julio de 2021 en la página 11 es una referencia temporal de la diapositiva, no una actualización del protocolo.
:::

## Inspección de HTTP y ejemplo Python

### Herramientas de observación

Las páginas 32–38 presentan curl, REDbot, Web-sniffer, RestClient y la pestaña **Red** de las herramientas de desarrollo de Edge, Firefox y Chrome. Su finalidad es hacer visibles peticiones, cabeceras, estados y respuestas que el usuario normalmente percibe solo como una página.

![Herramientas de desarrollo de Chrome con la pestaña de red y una página de la Universidad de Oviedo.](figuras/pagina-038-inspector-red.png)

**Figura original, [página 38](1-Computacion-Web.pdf#page=38).** La página y el inspector se muestran simultáneamente. El objetivo es relacionar un recurso visual con el mensaje que lo transporta; la posición exacta de los menús pertenece a la versión capturada.

### Lectura de `02200-HTTP.py`

Se incluye el [archivo Python original](ejemplos/02200-HTTP.py), que coincide con el ejemplo de las páginas 39–43. Su núcleo es:

```python title="Fragmento de 02200-HTTP.py" origen="archivo original adjunto"
conexion = http.client.HTTPConnection(sitioWeb)
conexion.request("GET", "/")
respuesta = conexion.getresponse()
```

1. El programa solicita al usuario un sitio web y crea una conexión HTTP.
2. Envía `GET` sobre `/` y obtiene un objeto respuesta.
3. Consulta la versión, el estado, la razón, `Content-Type` y `Date`.
4. Convierte las cabeceras en un diccionario para mostrarlas con `pprint`.
5. Lee los bytes del cuerpo y los guarda en `contenidos-<sitioWeb>.html` mediante apertura binaria `wb`.

```python title="Lectura y almacenamiento de la respuesta" origen="archivo original adjunto"
contenidos = respuesta.read()
archivo = open("contenidos-"+sitioWeb+".html", "wb")
archivo.write(contenidos)
archivo.close()
```

**Interpretación:** el navegador no es imprescindible para emitir una petición HTTP. Un programa también puede actuar como cliente y observar los metadatos sin interpretar el cuerpo como una página.

**Límites del ejemplo:** usa `HTTPConnection`, no una conexión HTTPS; imprimir las constantes de los puertos 80 y 443 no cambia el protocolo utilizado. Solo asigna un texto a las versiones 10 y 11, escribe el cuerpo con extensión `.html` aunque el servidor entregue otra representación y no implementa por sí mismo el seguimiento de redirecciones. Las capturas muestran respuestas concretas de su ejecución original, no resultados garantizados de una ejecución posterior. El archivo se conserva sin modificaciones.

## HTTPS

**HTTPS** significa *Hypertext Transfer Protocol Secure*. El documento lo presenta como HTTP sobre un canal cifrado mediante SSL/TLS: **SSL** abrevia *Secure Sockets Layer* y **TLS**, *Transport Layer Security*.

El propósito explicado es que quien intercepte la transferencia no obtenga directamente los datos sensibles en claro, sino un flujo cifrado. El nivel y las capacidades de cifrado dependen de cliente y servidor. El puerto estándar indicado es **443**; la diapositiva menciona también 4433 como alternativa, sin convertirlo en el puerto por defecto.

**Explicación didáctica:** HTTPS responde al problema de protección del canal. Elegir computación en el cliente o en el servidor responde a dónde se ejecuta la lógica. Cambiar de HTTP a HTTPS no traslada por sí solo esa lógica de una máquina a otra. [Páginas 45–46](1-Computacion-Web.pdf#page=45).

## Recursos incrustados y complementos

### `object` y `embed`

Las etiquetas **`object`** y **`embed`** indican recursos externos. Dependiendo del recurso, el navegador puede tratarlo como una imagen, como contenido incrustado o, en los modelos históricos del tema, como un componente que requiere un complemento (*plug-in*).

El PDF explica que `embed` se incorporó al estándar HTML5 después de estar implementado en navegadores. Las páginas 52–55 muestran ejemplos de PDF incrustado, Flash, vídeo QuickTime y un juego Python que depende de un complemento.

```html title="Ejemplo histórico de Flash con parámetros" origen="página 53; comillas tipográficas normalizadas"
<object data="pelicula.swf" type="application/x-shockwave-flash">
  <param name="sonido" value="estereo">
</object>
```

Este fragmento ilustra `data`, `type` y parámetros. No es una instrucción para instalar o activar Flash. Los nombres de archivos de estos fragmentos pertenecen a los ejemplos del PDF; no se han aportado esas películas ni el juego Python.

### Tecnologías históricas

| Tecnología | Funcionamiento descrito | Límite que explicita el PDF |
|---|---|---|
| Applets Java | Componentes Java ejecutados mediante JVM y complemento | `applet` desaprobada y applets sin uso directo en navegadores modernos |
| ActiveX | Componentes Windows descargados y ejecutados por Internet Explorer, con amplias capacidades locales | Incompatibilidad con los navegadores modernos citados y problemas de seguridad |
| Flash | Animaciones o multimedia `.swf` con complemento | Retirada de Flash Player en diciembre de 2020 |
| Silverlight | Contenido multimedia mediante un complemento de Microsoft | Descontinuado el 12 de octubre de 2021 |

Estas fechas y caracterizaciones se atribuyen a las [páginas 56–59](1-Computacion-Web.pdf#page=56). El tema combina la explicación histórica con avisos de obsolescencia; la presencia de código no demuestra que esas aplicaciones se puedan ejecutar en el navegador usado hoy.

### Ventajas y problemas del modelo de complementos

Las páginas 60–61 destacan como ventajas descargar un componente y ejecutar después el trabajo localmente, reducir carga del servidor y disminuir comunicaciones durante el cálculo. Como inconvenientes aparecen la dependencia de la capacidad del cliente, la instalación del complemento correcto, los permisos de administración, la confianza en el distribuidor, el riesgo de malware y las barreras de accesibilidad.

La página 61 repite la lista con la marca visual «Prohibido». Se conserva ese contexto docente: explica por qué se estudia el mecanismo sin proponerlo como forma ordinaria de desarrollar las prácticas.

## Scripts y DHTML

Con **`script`**, el navegador interpreta y ejecuta código fuente incluido o enlazado desde HTML, habitualmente JavaScript y su relación con ECMAScript. No requiere instalar el complemento de cada lenguaje del modelo anterior: el navegador proporciona el entorno de ejecución.

::: aviso Visibilidad del código y seguridad
La página 63 afirma que el código visible «evita» introducir aspectos maliciosos. La visibilidad permite inspección, pero **no demuestra por sí sola que un script sea inocuo**. Se registra esta limitación para no convertir la frase del original en una garantía de seguridad.
:::

**DHTML**, *Dynamic HTML*, designa en el documento la combinación de HTML, CSS, JavaScript y DOM para modificar páginas interactivamente. Las soluciones particulares de cada navegador produjeron incompatibilidades; el tema presenta la estandarización del DOM como la vía para superarlas y marca DHTML como denominación histórica u obsoleta. [Páginas 63–65](1-Computacion-Web.pdf#page=63).

La figura de estadísticas de la página 65 sirve para ilustrar el uso relativo de tecnologías en el momento de la captura. No se extrapolan sus porcentajes al presente.

## Repaso y ejercicio propuesto

::: pregunta ¿Puede HTTP entregar algo que no sea un archivo HTML?
Sí. El tema contempla archivos de texto, imágenes, vídeo, sonido y datos producidos por programas o servicios. La cabecera `Content-Type` informa del tipo de representación.
:::

::: pregunta ¿Por qué una cookie no contradice que HTTP sea sin estado?
Porque la continuidad se expresa mediante datos que la aplicación hace viajar en nuevos mensajes. No se obtiene automáticamente por recordar el protocolo todas las peticiones anteriores.
:::

::: pregunta ¿Qué diferencia hay entre el cuerpo y el código de estado?
El código informa del resultado de procesar la petición; el cuerpo transporta una representación cuando corresponde. Una página visible es el resultado de interpretar contenido, no el código `200` por sí mismo.
:::

**Ejercicio original optativo, página 72:** desarrollar una aplicación Python ejecutada en el cliente mediante un complemento, alojarla en un servidor y documentar advertencias, peligros, versiones y capturas. Se conserva como propuesta histórica del PDF. No se ha ejecutado ni instalado el complemento; el propio tema explica los problemas y la obsolescencia de ese modelo.

**Ejercicio de lectura resuelto:** en `02200-HTTP.py`, ¿qué instrucción solicita el recurso y cuál guarda su contenido? La primera es `conexion.request("GET", "/")`; las instrucciones `respuesta.read()` y `archivo.write(contenidos)` leen y guardan los bytes, respectivamente. Son operaciones diferentes: emitir una petición no significa haber almacenado ya su cuerpo.

## Síntesis, referencias y cobertura

La arquitectura web combina **recursos identificados**, **mensajes HTTP** y **programas que realizan computación**. El cliente puede ejecutar instrucciones después de recibir contenido; el servidor puede calcularlo antes de enviarlo. Las cabeceras describen el intercambio, los estados expresan el resultado y HTTPS protege el canal según el modelo del tema. Los complementos históricos y los scripts representan formas diferentes de ejecutar trabajo en el cliente.

Referencias citadas por el PDF, conservadas para localizar el material:

- [W3C: protocolos](https://www.w3.org/Protocols/) y [tecnologías de script](https://www.w3.org/standards/webdesign/script).
- [Python](https://www.python.org/) y [programación web del cliente con Python](https://wiki.python.org/moin/WebClientProgramming).
- [Referencia de `object`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/object) y [de `embed`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/embed), enlazadas en el original.
- Bibliografía de la página 70: Richard Blum, *PHP, MySQL, JavaScript. All-in-One For Dummies*, Wiley, 2018, 800 páginas. El libro se cita, pero no se ha usado como fuente teórica adicional.

**Cobertura:** se han revisado las 73 páginas, incluido el código Python, los esquemas, las capturas de herramientas y la bibliografía. Las páginas repetidas de índice se agrupan sin duplicar la teoría. Se integran cinco figuras originales y el archivo Python aportado. Las aclaraciones se identifican y las discrepancias sobre HTTP, tipos MIME, conexiones y seguridad se explican junto a su contexto. No se han añadido resultados de servicios externos ni se han ejecutado los ejemplos de red.
