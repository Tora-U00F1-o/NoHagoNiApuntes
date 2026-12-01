---
asignatura: Software y Estándares para la Web
titulo: Computación en la Web — resumen
resumen: Síntesis de primera lectura sobre sitios estáticos y dinámicos, TCP/IP, HTTP, HTTPS, complementos históricos y scripts.
fuente: 1-Computacion-Web.pdf
---

# Computación en la Web: resumen

Esta unidad explica **dónde se ejecuta la computación web** y **cómo viajan peticiones y respuestas** entre cliente y servidor, a partir del [PDF original](1-Computacion-Web.pdf) y sus [objetivos y contexto](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#objetivos-y-contexto).

## Sitios estáticos, dinámicos y lugar de cálculo

Un **sitio estático** sirve información ya escrita que no varía hasta que el autor la edita, asociada a menor coste y mayor estabilidad sin ser garantía automática. Un **sitio dinámico** calcula la respuesta al solicitarla (CGI, PHP, ASP, JSP, Node.js, servicios web, REST o scripts). La clave separa **qué cambia** de **dónde se calcula**, en [sitios estáticos y dinámicos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#sitios-estaticos-y-dinamicos) y [computación en cliente y servidor](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#computacion-en-el-cliente-y-en-el-servidor) ([páginas 4–12](1-Computacion-Web.pdf#page=4)).

| Criterio | Computación en el cliente | Computación en el servidor |
|---|---|---|
| Lugar y ejecutor | Máquina del usuario vía navegador | Programa servidor antes de responder |
| Momento y alcance | Tras recibir el recurso; ejecuta código recibido | Previo al envío; devuelve resultado calculado |

## Capas TCP/IP y protocolo HTTP

**TCP/IP** distingue direccionamiento (**IP**, Internet), entrega en comunicación establecida (**TCP**, transporte) y **HTTP** (aplicación), según [TCP/IP y sus capas](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#tcp-ip-y-sus-capas) ([páginas 14–15](1-Computacion-Web.pdf#page=14)).

![Modelo TCP/IP con capas de aplicación, transporte, Internet e interfaz de red, y ejemplos de protocolos.](figuras/pagina-015-modelo-tcp-ip.png)

La figura repite ICMP en dos capas sin fundar otra clasificación y no implica que IP resuelva dominios. HTTP sigue el modelo **petición/respuesta** con puerto **80** y ruta `/` por defecto en `http://<dirección>:<puerto>/<ruta>`. Cada **recurso** tiene una **URI** y declara su **tipo MIME** en `Content-Type` (el PDF lista `image/jpg` por errata en p. 22, pero su cabecera usa `image/jpeg`). Véase [HTTP: recursos, direcciones y tipos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#http-recursos-direcciones-y-tipos) ([páginas 17–22](1-Computacion-Web.pdf#page=17)).

## Mensajes, cabeceras, estado y observación

Los mensajes HTTP/1.x completos constan de **línea inicial**, **cabeceras**, **línea en blanco** y **cuerpo** opcional; la captura de la página 23 contiene un cierre de `head` mal escrito no válido como plantilla. Los métodos (`GET`, `POST`, `HEAD`, `PUT`, `DELETE`, `TRACE`, `CONNECT`, `OPTIONS`) y familias (`2xx`–`5xx`) se complementan con los mensajes simples históricos de HTTP/0.9 en [mensajes y métodos HTTP](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#mensajes-y-metodos-http) ([páginas 23–31](1-Computacion-Web.pdf#page=23)).

| Elemento | Petición (cliente) | Respuesta (servidor) |
|---|---|---|
| Línea inicial | Método, destino y versión | Versión, código de estado y frase |
| Estado y caché | `Cookie`, `If-None-Match`, `If-Modified-Since` | `Set-Cookie`, `ETag`, `Cache-Control`, `Expires` |
| Metadatos | `Host`, `User-Agent`, `Accept` | `Server`, `Content-Type`, `Content-Length` |

![El navegador recibe una página y una cookie, y vuelve a enviar la cookie al solicitar otra página del mismo servidor.](figuras/pagina-010-cookies.png)

HTTP es **sin estado**: la continuidad se logra reenviando `Cookie` ([página 10](1-Computacion-Web.pdf#page=10)), sin que ello obligue a cerrar la conexión tras cada recurso ni convierta HTTP/3 (borrador de julio de 2021) en estado actual. Tampoco debe confundirse `Accept-Encoding` (codificaciones de contenido, pese al rótulo «de caracteres») con `Accept-Charset`. El intercambio se observa en la pestaña **Red**, `curl` o [`02200-HTTP.py`](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#lectura-de-02200-http-py), que usa `HTTPConnection` (no HTTPS, aunque imprima 443), no sigue redirecciones y guarda bytes como `.html` ([páginas 32–43](1-Computacion-Web.pdf#page=32)).

## HTTPS, complementos históricos y scripts

**HTTPS** cifra el canal mediante **SSL/TLS** (puerto **443** o alternativa **4433**): protege frente a interceptación, pero **no valida la lógica ni traslada el cálculo** ([HTTPS](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#https), [páginas 45–46](1-Computacion-Web.pdf#page=45)).

Para ejecutar en el cliente, `object` y `embed` usaron complementos históricos hoy obsoletos: **applets Java** (`applet` desaprobada, JVM), **ActiveX** (Internet Explorer y riesgo local), **Flash** (retirado en diciembre de 2020) y **Silverlight** (descontinuado el 12 de octubre de 2021), que ahorraban comunicaciones pero exigían permisos, instalación y confianza ([recursos incrustados y complementos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#recursos-incrustados-y-complementos)). Con **`script`**, el navegador ejecuta JavaScript/ECMAScript y **DHTML** designa históricamente HTML, CSS, JavaScript y DOM estandarizado; la visibilidad del script permite inspeccionarlo, pero **no prueba su inocuidad** ([scripts y DHTML](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web#scripts-y-dhtml), [páginas 52–65](1-Computacion-Web.pdf#page=52)).

## Continuar el estudio

- [Apuntes completos](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web) y [PDF original](1-Computacion-Web.pdf).
- [Claves de examen](?u=software-estandares-web%2Fteoria-computacion-en-el-cliente-computacion-web&vista=examen).
- Autoevaluación: [test fácil](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-computacion-web--facil), [test medio](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-computacion-web--medio) y [test difícil](?cuestionario=software-estandares-web--teoria-computacion-en-el-cliente-computacion-web--dificil).
