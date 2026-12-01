---
asignatura: Software y Estándares para la Web
titulo: Computación en el Servidor — resumen
resumen: Síntesis de primera lectura sobre arquitectura cliente-servidor, servidores estáticos y dinámicos y capas de vista, negocio y datos.
fuente: 1-Computacion-Servidor.pdf
---

# Computación en el Servidor: resumen

Esta unidad explica **qué ocurre en el servidor web** cuando un cliente pide un recurso por HTTP y cómo se organiza una aplicación dinámica en capas, según las 27 páginas de [1-Computacion-Servidor.pdf](1-Computacion-Servidor.pdf) y los [objetivos y contexto](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#objetivos-y-contexto).

## Arquitectura cliente-servidor y modelos de servidor

En el modelo **cliente-servidor**, un servidor web como **Apache** o **IIS** atiende peticiones HTTP de múltiples clientes y devuelve respuestas ([arquitectura cliente-servidor](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#arquitectura-cliente-servidor), [páginas 4-6](1-Computacion-Servidor.pdf#page=4)). Pedir una dirección `.php` no implica que el navegador ejecute ese programa: el servidor resuelve cómo obtener la respuesta.

- **Servidor web estático:** actúa como directorio de recursos (`index.html`, `peliculas.html`, `Video.avi`); al recibir la petición de `aficiones.html`, localiza y envía el archivo almacenado ([servidor web estático](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#servidor-web-estatico), [páginas 8-12](1-Computacion-Servidor.pdf#page=8)). Aquí «estático» describe cómo obtiene el servidor la respuesta, sin clasificar comportamientos posteriores en el navegador.
- **Servidor web dinámico:** al solicitar `aficiones.php`, el servidor identifica el archivo y su intérprete ejecuta el código PHP para **generar el HTML de respuesta** (por ejemplo, «Lectura» y «Series») aplicando la **lógica de negocio** ([servidor web dinámico](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#servidor-web-dinamico), [páginas 14-21](1-Computacion-Servidor.pdf#page=14)).

![Servidor dinámico con archivo PHP, intérprete y HTML generado que retorna al navegador como respuesta.](figuras/pagina-020-servidor-dinamico.png)

La figura ([página 20](1-Computacion-Servidor.pdf#page=20)) muestra con flechas azules el intercambio HTTP con el cliente y con flechas verdes la intervención del intérprete; la notación `<? código PHP ?>` es **esquemática y no ejecutable**, y el ejemplo de `aficiones.php` **no demuestra una consulta MySQL**. Dos páginas con idéntico aspecto visual en pantalla pueden proceder de orígenes distintos ([comparación de los dos modelos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#comparacion-de-los-dos-modelos)).

| Criterio | Servidor estático (`aficiones.html`) | Servidor dinámico (`aficiones.php`) |
|---|---|---|
| Operación principal | Localizar y enviar recurso almacenado | Ejecutar código para generar la respuesta |
| Intérprete | No interviene en la secuencia | Interpreta código PHP en el servidor |
| Origen de respuesta | Archivo HTML previo | HTML producido tras aplicar lógica de negocio |

## Arquitectura en tres capas

Para organizar la aplicación dinámica se distinguen tres **responsabilidades lógicas** —no máquinas físicas obligatorias ni tecnologías de despliegue— en la [arquitectura en capas](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#arquitectura-en-capas) ([páginas 23-26](1-Computacion-Servidor.pdf#page=23)):

![Arquitectura de tres capas con comunicación entre vista, negocio y datos, y petición y respuesta desde la Web.](figuras/pagina-023-arquitectura-capas.png)

La petición entra y sale por la **vista**, con enlaces bidireccionales entre capas y un cilindro para los datos persistentes ([página 23](1-Computacion-Servidor.pdf#page=23)). La [vista](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#capa-de-vista-o-presentacion) gestiona la interfaz (HTML, CSS, JavaScript y también HTML generado en servidor con PHP); [negocio](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#capa-de-negocio) aplica reglas y algoritmos; [datos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#capa-de-datos) gestiona la persistencia en archivos o bases de datos. El [ejercicio de seguimiento](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor#ejercicio-de-seguimiento-de-una-peticion) integra estas piezas.

| Capa | Pregunta clave | Responsabilidad principal |
|---|---|---|
| Vista o presentación | ¿Cómo interactúa el usuario? | Interfaz, entrada de datos y salida (cliente o PHP en servidor) |
| Negocio | ¿Qué debe hacer la aplicación? | Reglas, algoritmos y cambios de estado |
| Datos | ¿Cómo se conserva y recupera? | Persistencia (crear, modificar, recuperar, eliminar) |

## Continuar el estudio

- [Apuntes completos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor) y [PDF original](1-Computacion-Servidor.pdf).
- [Claves de examen](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-computacion-servidor&vista=examen).
- Autoevaluación: [test fácil](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-computacion-servidor--facil), [test medio](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-computacion-servidor--medio) y [test difícil](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-computacion-servidor--dificil).
