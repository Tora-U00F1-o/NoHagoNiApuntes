---
asignatura: Software y Estándares para la Web
titulo: Computación en el Servidor
resumen: Arquitectura cliente-servidor, entrega de recursos estáticos, generación dinámica de respuestas y responsabilidades de las capas de presentación, negocio y datos.
fuente: 1-Computacion-Servidor.pdf
---

# Computación en el Servidor

## Contenido

- [Objetivos y contexto](#objetivos-y-contexto)
- [Arquitectura cliente-servidor](#arquitectura-cliente-servidor)
- [Servidor web estático](#servidor-web-estatico)
- [Servidor web dinámico](#servidor-web-dinamico)
- [Comparación de los dos modelos](#comparacion-de-los-dos-modelos)
- [Arquitectura en capas](#arquitectura-en-capas)
- [Capa de vista o presentación](#capa-de-vista-o-presentacion)
- [Capa de negocio](#capa-de-negocio)
- [Capa de datos](#capa-de-datos)
- [Ejercicio de seguimiento de una petición](#ejercicio-de-seguimiento-de-una-peticion)
- [Repaso](#repaso)
- [Síntesis y cobertura](#sintesis-y-cobertura)

## Objetivos y contexto

El tema explica qué ocurre en el servidor cuando un usuario pide un recurso web. El punto de partida es la arquitectura **cliente-servidor**: el cliente solicita información y el servidor prepara una respuesta. La diferencia entre los modelos estático y dinámico está en cómo se obtiene esa respuesta. Después se organiza el trabajo de una aplicación dinámica en tres responsabilidades: presentación, negocio y datos.

Estos apuntes desarrollan las [27 páginas del original](1-Computacion-Servidor.pdf), de B. Cristina Pelayo García-Bustelo y Juan Manuel Cueva Lovelle. Las páginas citadas son posiciones reales del PDF, empezando en 1. Los índices repetidos acompañan las transiciones del profesor y se reúnen aquí sin duplicar la explicación.

Al terminar debes poder seguir una petición HTTP, explicar qué recibe el navegador al solicitar PHP y asignar cada operación a la capa correspondiente. El tema siguiente, [El lenguaje PHP](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php), concreta el lenguaje que ejecutará el servidor.

## Arquitectura cliente-servidor

La Web sigue un modelo con un servidor y múltiples clientes potenciales. El PDF cita **Apache** e **IIS** como ejemplos de servidores web. Cada cliente puede emitir una petición; la aplicación del servidor localiza el recurso o realiza la computación necesaria y retorna la respuesta. [Páginas 4-6](1-Computacion-Servidor.pdf#page=4).

![Varios clientes conectados a un servidor central mediante intercambios de petición y respuesta HTTP.](figuras/pagina-004-cliente-servidor.png)

**Figura original, [página 4](1-Computacion-Servidor.pdf#page=4).** Las flechas muestran que el mismo servidor puede atender a varios clientes. El intercambio se representa como petición HTTP y respuesta HTTP; la figura todavía no determina cómo se calcula el contenido.

::: proceso
Cliente → Petición HTTP → Servidor web → Respuesta HTTP → Cliente
:::

**Explicación didáctica:** pedir una página no significa que el navegador deba ejecutar el programa que la produce. En el modelo del tema, el navegador solicita un recurso y recibe una respuesta; el servidor resuelve cómo obtenerla. Esta distinción permite entender por qué una dirección terminada en `.php` puede dar lugar a HTML.

## Servidor web estático

Un servidor estático funciona como un **directorio de recursos**: recibe la solicitud HTTP, recupera el recurso que tiene almacenado y lo devuelve. En el ejemplo se pide `aficiones.html`, que convive con `index.html`, `peliculas.html` y `Video.avi`. La sucesión de diapositivas va descubriendo el recurso seleccionado hasta mostrar su envío al cliente. [Páginas 8-12](1-Computacion-Servidor.pdf#page=8).

El procedimiento del ejemplo tiene dos pasos visibles:

1. El navegador pide `aficiones.html`.
2. El servidor localiza ese archivo entre sus recursos y envía la página.

![Petición de aficiones.html y envío del archivo almacenado desde un servidor web estático al navegador.](figuras/pagina-012-servidor-estatico.png)

**Figura original, [página 12](1-Computacion-Servidor.pdf#page=12).** La respuesta contiene el recurso que ya estaba en el servidor. Las páginas 9-11 construyen progresivamente esta misma secuencia.

**Explicación didáctica:** «estático» describe aquí la obtención de la respuesta en el servidor. La figura no está clasificando todos los posibles comportamientos posteriores del navegador. Lo que se estudia es que el servidor recupera un archivo en lugar de ejecutar una aplicación para generar su contenido.

## Servidor web dinámico

Un servidor dinámico también recibe solicitudes HTTP, pero ejecuta código para **generar la respuesta**. Esa computación puede realizar cálculos, leer archivos o acceder a repositorios de información. En el ejemplo, el cliente pide `aficiones.php`; el archivo combina marcado con código PHP y el intérprete del servidor produce el HTML que se devolverá. [Páginas 14-21](1-Computacion-Servidor.pdf#page=14).

La secuencia desarrollada en las páginas 15-20 es:

1. El navegador solicita `aficiones.php`.
2. El servidor identifica ese recurso entre los archivos disponibles.
3. El intérprete ejecuta el código del lado del servidor.
4. El procesamiento produce HTML, con una lista de aficiones como «Lectura» y «Series».
5. El servidor envía la página resultante al navegador.

![Servidor dinámico con archivo PHP, intérprete y HTML generado que retorna al navegador como respuesta.](figuras/pagina-020-servidor-dinamico.png)

**Figura original, [página 20](1-Computacion-Servidor.pdf#page=20).** El archivo de entrada y el resultado son distintos: se solicita PHP, se interpreta en el servidor y se envía el HTML generado. Las flechas verdes representan la intervención del intérprete; las flechas azules, el intercambio con el cliente.

El servidor dinámico contiene la **lógica de negocio**, definida en el PDF como el conjunto de reglas que determina la funcionalidad de la aplicación. Por tanto, su trabajo va más allá de retornar recursos alojados: decide y calcula qué respuesta corresponde a la petición.

::: aviso Notación esquemática de las figuras
Las imágenes escriben `<? código PHP ?>` como indicación de que hay código. Es una representación conceptual, no un programa ejecutable. El tema de PHP presenta la delimitación `<?php ... ?>` y ejemplos concretos.
:::

## Comparación de los dos modelos

| Criterio | Servidor estático | Servidor dinámico |
|---|---|---|
| Entrada | Petición HTTP de un recurso | Petición HTTP de un recurso |
| Operación principal | Localizar y recuperar el recurso | Ejecutar código para obtener la respuesta |
| Ejemplo del profesor | `aficiones.html` | `aficiones.php` |
| Participación de un intérprete | No aparece en la secuencia | Interpreta el código PHP |
| Respuesta del ejemplo | HTML almacenado | HTML producido por el procesamiento |
| Acceso a datos durante el procesamiento | Recuperación del archivo solicitado | Puede incluir archivos y repositorios |
| Reglas de la aplicación | No se desarrollan en el modelo | Constituyen la lógica de negocio |

La distinción no depende de que ambos resultados se vean distintos en pantalla. **Explicación didáctica:** dos respuestas con la misma lista de aficiones pueden tener orígenes diferentes: una lista escrita previamente en HTML o una lista construida por PHP. Hay que seguir el proceso que produjo la respuesta.

## Arquitectura en capas

Una aplicación web dinámica puede organizarse en **vista, negocio y datos**. La petición entra por la presentación; esta se comunica con negocio; negocio solicita las operaciones de datos que necesite y devuelve el resultado a la presentación. [Páginas 23-26](1-Computacion-Servidor.pdf#page=23).

![Arquitectura de tres capas con comunicación entre vista, negocio y datos, y petición y respuesta desde la Web.](figuras/pagina-023-arquitectura-capas.png)

**Figura original, [página 23](1-Computacion-Servidor.pdf#page=23).** Los enlaces son bidireccionales: cada capa pide trabajo a la siguiente y recibe resultados. El cilindro representa los datos persistentes. La petición y la respuesta externas se conectan con la vista.

**Explicación didáctica:** una capa es una responsabilidad dentro de la aplicación. La figura no obliga a colocar cada capa en una máquina física distinta ni describe una tecnología de despliegue. Su utilidad es distinguir qué trabajo corresponde a cada parte.

| Capa | Pregunta que resuelve | Responsabilidad descrita |
|---|---|---|
| Vista o presentación | ¿Cómo interactúa el usuario? | Interfaz, selección de acciones, entrada y presentación de resultados |
| Negocio | ¿Qué debe hacer la aplicación? | Reglas, algoritmos y cambios en el estado de la aplicación |
| Datos | ¿Cómo se conserva y recupera la información? | Gestión de datos persistentes y operaciones de almacenamiento |

## Capa de vista o presentación

La vista contiene la **interfaz de usuario** y constituye el punto de conexión entre este y la aplicación. Permite seleccionar acciones, introducir información y recibir respuestas. El PDF la relaciona habitualmente con HTML, CSS y JavaScript, y también menciona código ejecutable en el servidor, como PHP. [Página 24](1-Computacion-Servidor.pdf#page=24).

**Explicación didáctica:** la responsabilidad de presentación y el lugar de ejecución son criterios diferentes. PHP puede generar el HTML de una vista en el servidor, mientras el navegador interpreta el resultado. Identificar «vista» exclusivamente con código del navegador dejaría fuera ese caso señalado por el profesor.

## Capa de negocio

Esta capa implementa el **funcionamiento de la aplicación y sus reglas de negocio**. Puede usar la información que el usuario introdujo en la presentación, aplicar algoritmos y comunicarse con el acceso a datos. Sus operaciones pueden cambiar el estado de la aplicación y retornan respuestas a la presentación. [Página 25](1-Computacion-Servidor.pdf#page=25).

**Explicación didáctica:** un campo de formulario pertenece a la interfaz; decidir qué hacer con su valor corresponde a negocio; guardar o recuperar ese valor persistente implica a datos. El hecho de que un ejemplo pequeño mezcle todo en un archivo no elimina esas responsabilidades.

## Capa de datos

La capa de datos gestiona los **datos persistentes**, mediante una o varias bases de datos u otros sistemas de almacenamiento. Recibe peticiones generadas desde negocio para crear, modificar, recuperar o eliminar datos. La persistencia permite que la información forme parte del estado almacenado de la aplicación. [Página 26](1-Computacion-Servidor.pdf#page=26).

El PDF no limita esta capa a un producto concreto. El tercer tema, [PHP y MySQL](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql), desarrolla dos alternativas citadas aquí: archivos y sistemas de gestión de bases de datos.

## Ejercicio de seguimiento de una petición

**Ejercicio didáctico basado en las figuras:** explica la diferencia entre pedir `aficiones.html` y `aficiones.php`. Después asigna a una capa la entrada del usuario, la aplicación de reglas y la recuperación de datos.

::: solucion Desarrollo
Con `aficiones.html`, el servidor busca el recurso almacenado y lo entrega. Con `aficiones.php`, interviene el intérprete del servidor para producir el HTML de respuesta. El navegador recibe el resultado de ese procesamiento.

La entrada y la visualización corresponden a presentación. Las reglas que determinan la respuesta corresponden a negocio. La recuperación de información persistente corresponde a datos. El tema no especifica una base de datos real para la lista de aficiones: sería incorrecto afirmar que la figura demuestra una consulta MySQL.
:::

## Repaso

::: pregunta ¿Qué tienen en común los servidores estáticos y dinámicos?
Ambos reciben peticiones HTTP y devuelven respuestas. Se diferencian en la obtención del contenido: recuperación de un recurso o ejecución de código para generarlo.
:::

::: pregunta ¿Qué recibe el navegador cuando pide el PHP de la figura?
El HTML generado por el intérprete del servidor. La figura distingue el archivo PHP de entrada y la respuesta enviada.
:::

::: pregunta ¿Por qué negocio se comunica con datos?
Porque las reglas pueden necesitar información persistente y producir operaciones de creación, modificación, recuperación o eliminación. Negocio solicita esas operaciones y usa sus resultados.
:::

## Síntesis y cobertura

El hilo del tema es **petición, obtención de respuesta y separación de responsabilidades**. El modelo estático entrega un recurso; el dinámico ejecuta código; las capas permiten distinguir la interfaz, las reglas y la persistencia.

Se han revisado el texto y las páginas renderizadas del **PDF completo, páginas 1-27**. Se desarrollan cliente-servidor (4-6), la secuencia estática (8-12), la dinámica y la lógica de negocio (14-21), y las capas (23-26). Se incorporan **cuatro figuras originales**; las diapositivas de construcción progresiva se explican con su estado final. Portadas e índices no aportan teoría adicional. Las aclaraciones y el ejercicio añadido están identificados como didácticos. El documento no contiene código PHP completo ni desarrolla protocolos o despliegues adicionales.

Fuente: [PDF original íntegro](1-Computacion-Servidor.pdf). Continuación: [El lenguaje PHP](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php).
