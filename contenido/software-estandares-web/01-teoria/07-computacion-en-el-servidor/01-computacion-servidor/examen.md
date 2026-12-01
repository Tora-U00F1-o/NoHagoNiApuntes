---
asignatura: Software y Estándares para la Web
titulo: Computación en el Servidor — claves de examen
resumen: Distinciones, responsabilidades de capas, seguimiento de peticiones HTTP/PHP, errores frecuentes y límites de Computación en el Servidor.
fuente: 1-Computacion-Servidor.pdf
---

# Computación en el Servidor: claves de examen

Guía práctica para repasar distinciones conceptuales, trazas de petición y respuesta, asignación de capas y límites documentales de [la unidad](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor), sin presuponer preguntas concretas de evaluación.

## Arquitectura cliente-servidor y petición HTTP

[Ampliar en los apuntes](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#arquitectura-cliente-servidor) y [objetivos y contexto](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#objetivos-y-contexto).

- **Qué saber:** Un servidor web —el PDF cita **Apache** e **IIS**— puede atender a múltiples clientes potenciales mediante el intercambio `Cliente → Petición HTTP → Servidor web → Respuesta HTTP → Cliente` ([páginas 4–6](1-Computacion-Servidor.pdf#page=4)).
- **Qué distinguir:** **Solicitar un recurso `.php`** frente a **ejecutarlo en el cliente**. Pedir `aficiones.php` no traslada la ejecución de PHP al navegador: el servidor resuelve cómo obtener la respuesta y el cliente recibe el resultado HTTP.
- **Error frecuente y motivo:** Pensar que una URL terminada en `.php` obliga al navegador a entender código PHP o que la figura de cliente-servidor (página 4) ya decide si la respuesta se lee de disco o se calcula. La figura solo representa petición y respuesta HTTP entre clientes y servidor.

## Servidor estático frente a servidor dinámico

[Ampliar en los apuntes](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#servidor-web-estatico), [servidor dinámico](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#servidor-web-dinamico) y [comparación de los dos modelos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#comparacion-de-los-dos-modelos).

- **Qué saber:** El servidor estático funciona como **directorio de recursos** (`index.html`, `peliculas.html`, `Video.avi`, `aficiones.html`): localiza el archivo almacenado y lo devuelve. El servidor dinámico ejecuta código con un **intérprete** (calculando, leyendo archivos o accediendo a repositorios) para generar la respuesta aplicando la **lógica de negocio**, es decir, las reglas que determinan la funcionalidad de la aplicación.
- **Qué distinguir:**
  - **Salida visible idéntica frente a proceso de obtención:** Dos páginas que muestren exactamente «Lectura» y «Series» pueden venir de un `aficiones.html` previamente escrito o de un `aficiones.php` generado al vuelo; la diferencia está en si intervino ejecución en servidor, no en el aspecto visual en pantalla.
  - **Archivo de entrada `.php` frente a respuesta devuelta:** En el servidor dinámico entra una petición a `aficiones.php`, pero al navegador retorna el **HTML generado** por el intérprete, no el código fuente PHP sin ejecutar.
- **Qué regla aplicar:** En este tema, «estático» clasifica **cómo obtiene el servidor la respuesta**, no todo lo que pueda hacer después el navegador con el documento recibido.
- **Cómo interpretar la figura del servidor dinámico y `aficiones.html` / `aficiones.php`:** En la figura de la [página 20](1-Computacion-Servidor.pdf#page=20), las **flechas azules** representan el intercambio HTTP con el cliente (petición de `aficiones.php` y envío del HTML generado) y las **flechas verdes** representan la intervención del intérprete sobre el archivo PHP. En el [ejercicio de seguimiento](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#ejercicio-de-seguimiento-de-una-peticion), `aficiones.html` sigue dos pasos (petición y entrega del recurso almacenado), mientras que `aficiones.php` pasa por petición, localización, interpretación PHP, generación del HTML y envío al navegador.
- **Error frecuente y motivo:** Confundir el código PHP del servidor con lo que recibe el navegador, o creer que el servidor estático solo almacena archivos `.html` (el propio ejemplo lista `Video.avi` junto a `index.html`, `peliculas.html` y `aficiones.html`).
- **Qué no está demostrado / límites:** La notación `<? código PHP ?>` que aparece en las figuras es **esquemática y conceptual**, no un programa PHP ejecutable (`<?php ... ?>` y su sintaxis real se introducen en el tema siguiente). Asimismo, la figura de `aficiones.php` **no demuestra una consulta MySQL** ni concreta ningún motor de base de datos.

## Arquitectura en tres capas y reparto de responsabilidades

[Ampliar en los apuntes](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#arquitectura-en-capas), [vista](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#capa-de-vista-o-presentacion), [negocio](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#capa-de-negocio) y [datos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#capa-de-datos).

- **Qué saber:** La aplicación dinámica se divide en tres capas lógicas ([páginas 23–26](1-Computacion-Servidor.pdf#page=23)):
  1. **Vista o presentación:** interfaz de usuario (conexión con la Web), selección de acciones, entrada de información y muestra de resultados.
  2. **Negocio:** funcionamiento de la aplicación, reglas de negocio, algoritmos, cambios de estado y comunicación con datos.
  3. **Datos:** gestión de **datos persistentes** (crear, modificar, recuperar o eliminar) en bases de datos u otros sistemas de almacenamiento como archivos.
- **Qué distinguir:**
  - **Capa lógica frente a máquina física o despliegue:** Cada capa representa una responsabilidad funcional, no obliga a instalar vista, negocio y datos en tres servidores físicos separados ni define una tecnología de despliegue.
  - **Vista en navegador frente a vista generada en servidor:** Aunque la vista se asocia habitualmente con HTML, CSS y JavaScript, el PDF incluye también código ejecutable en servidor como PHP generando el HTML de la interfaz. Responsabilidad de presentación y lugar de ejecución son criterios distintos.
  - **Archivo único mezclando código frente a separación lógica:** Que un ejemplo pequeño mezcle formulario, reglas y acceso en un mismo fichero no borra la distinción entre las tres responsabilidades.
- **Cómo interpretar la figura de tres capas:** En la [página 23](1-Computacion-Servidor.pdf#page=23), la petición y respuesta externas desde la Web conectan únicamente con la **vista**; los enlaces entre vista, negocio y datos son **bidireccionales** (cada capa solicita trabajo a la siguiente y recibe resultados); el **cilindro** simboliza los datos persistentes.
- **Qué regla aplicar:** Para clasificar una operación en el examen o en el [ejercicio de seguimiento](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#ejercicio-de-seguimiento-de-una-peticion): mostrar un campo de formulario o presentar una lista al usuario va a **vista**; decidir qué hacer con los datos introducidos o aplicar reglas va a **negocio**; crear, modificar, recuperar o eliminar información persistente va a **datos**.
- **Error frecuente y motivo:** Excluir a PHP de la capa de vista por ejecutarse en el servidor, hacer que la vista se salte a negocio para atacar directamente al almacenamiento en el esquema de tres capas, o reducir la capa de datos exclusivamente a MySQL (el tema cita «una o varias bases de datos u otros sistemas de almacenamiento», remitiendo al tercer tema para archivos y SGBD).
- **Qué no está demostrado / límites:** La unidad no contiene código PHP completo ni especifica protocolos, despliegues físicos ni el sistema de almacenamiento concreto detrás de `aficiones.php`.

## Cómo afrontar afirmaciones combinadas y casos

- Evalúa **I, II, III y IV de forma independiente** antes de mirar las alternativas, comprobando: sujeto (cliente frente a servidor), modelo (estático frente a dinámico), capa exacta (vista, negocio o datos) y límites de las figuras (`<? código PHP ?>`, ausencia de MySQL probado en `aficiones.php`).
- Verifica las relaciones lógicas entre opciones: **«todas son correctas»** exige que las cuatro se cumplan sin excepciones; **«todas son falsas»** exige cero verdaderas; **«alguna es incorrecta»** significa al menos una falsa (pueden ser 1, 2, 3 o 4); **«exactamente una es incorrecta»** exige exactamente tres verdaderas y una falsa.
- Ante un caso de seguimiento de petición o asignación de capas, distingue siempre **qué ve el usuario** (HTML final) de **cómo se generó** (recurso guardado vs intérprete) y **qué responsabilidad lógica cumple** cada parte.

## Autoevaluación

- [Test fácil: 50 preguntas](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-computacion-servidor--facil)
- [Test medio: 50 preguntas](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-computacion-servidor--medio)
- [Test difícil: 50 preguntas](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-computacion-servidor--dificil)
