---
asignatura: Software y Estándares para la Web
titulo: Computación en la nube
resumen: Tipos de nube, infraestructura y niveles de servicio, con el procedimiento del seminario para Azure, máquinas Linux, SSH y SFTP.
fuente: 6-Computacion-nube.pdf
---

# Computación en la nube

## Contenido

1. [Introducción y objetivos](#introduccion-y-objetivos)
2. [La nube y los dispositivos conectados](#la-nube-y-los-dispositivos-conectados)
3. [Proveedores e infraestructura mundial](#proveedores-e-infraestructura-mundial)
4. [Seguridad y tipos de nube](#seguridad-y-tipos-de-nube)
5. [Estructura física y capas de infraestructura](#estructura-fisica-y-capas-de-infraestructura)
6. [Niveles de servicio y responsabilidades](#niveles-de-servicio-y-responsabilidades)
7. [Competencia y beneficios de AWS](#competencia-y-beneficios-de-aws)
8. [Cuenta de Azure para estudiantes](#cuenta-de-azure-para-estudiantes)
9. [Creación de una máquina virtual Linux](#creacion-de-una-maquina-virtual-linux)
10. [Conexión SSH desde Windows](#conexion-ssh-desde-windows)
11. [Conexión SSH desde macOS y Linux](#conexion-ssh-desde-macos-y-linux)
12. [Transferencia de archivos con SFTP](#transferencia-de-archivos-con-sftp)
13. [SSH y SFTP con Bitvise](#ssh-y-sftp-con-bitvise)
14. [Crédito, eliminación y documentación](#credito-eliminacion-y-documentacion)
15. [Preguntas y ejercicios resueltos](#preguntas-y-ejercicios-resueltos)
16. [Síntesis y evaluación del seminario](#sintesis-y-evaluacion-del-seminario)
17. [Referencias y cobertura](#referencias-y-cobertura)

## Introducción y objetivos

**Cloud Computing** se traduce como **computación en la nube**. El PDF utiliza «nube» como metáfora de Internet, un conjunto conectado a través del cual se accede a almacenamiento, procesamiento y aplicaciones. El seminario enlaza esa visión con la infraestructura física, los tipos de despliegue y los niveles de servicio, y termina con un procedimiento de creación y acceso a una máquina Linux en Azure.

Los objetivos son distinguir nube pública, privada, multicloud e híbrida; reconocer IaaS, PaaS, SaaS y Serverless; interpretar qué gestiona el usuario en cada modelo; y comprender el flujo cuenta de estudiante, máquina virtual, autenticación, conexión y transferencia de archivos. También se estudia qué evidencias pide el profesor en el informe y su advertencia sobre consumo del crédito.

Los pasos y capturas se explican **tal como aparecen en el material**. No se han creado cuentas o recursos, ejecutado conexiones ni realizado los trabajos del Campus Virtual al preparar estos apuntes. El documento mezcla capturas de distintas fechas y versiones: no es una comprobación del estado actual del portal, de las tarifas o de las condiciones comerciales.

[Ver introducción](6-Computacion-nube.pdf#page=4).

## La nube y los dispositivos conectados

La presentación atribuye a la nube almacenamiento permanente de información, gran capacidad de procesamiento y **escalabilidad** para adaptarse a los datos generados por personas, dispositivos y sensores. Asocia su disponibilidad con confianza y fiabilidad y destaca seguridad y costes bajos como ventajas del modelo.

El esquema de dispositivos sitúa aplicaciones, almacenes de datos, vídeos y fotografías en el centro. A su alrededor aparecen un electrodoméstico, sensores, un satélite, un edificio inteligente y un teléfono. Su interés está en relacionar la nube con fuentes y consumidores de información diversos: no se limita a un ordenador que almacena archivos de manera remota.

![Esquema de aplicaciones y datos conectados con electrodoméstico, sensores, satélite, edificio inteligente y teléfono.](figuras/pagina-006-dispositivos-conectados.png)

**Figura original, página 6.** Las conexiones entre el centro y los dispositivos representan el intercambio de información que motiva las necesidades de procesamiento y almacenamiento.

La figura de la página 13 reúne **almacenamiento masivo, capacidad de procesamiento, interacción en tiempo real y acceso desde distintas plataformas**. Son capacidades que el seminario utiliza para explicar por qué la nube es útil. **Explicación didáctica:** una ventaja descrita a este nivel no equivale a una garantía incondicional para cualquier aplicación; la presentación no detalla los compromisos de cada servicio.

[Ver características](6-Computacion-nube.pdf#page=5), [ver ventajas gráficas](6-Computacion-nube.pdf#page=13).

## Proveedores e infraestructura mundial

### Proveedores citados

La imagen de la página 7 reúne numerosos logotipos como ilustración de la variedad de proveedores. La página 8 concreta cinco y les atribuye las siguientes características:

| Proveedor | Caracterización del PDF |
|---|---|
| Amazon Web Services, AWS | Dominio en infraestructura y servicios globales. |
| Microsoft Azure | Integración con entornos empresariales y soluciones híbridas. |
| Google Cloud Platform, GCP | Inteligencia artificial y análisis de datos. |
| IBM Cloud | Soluciones híbridas y empresariales. |
| Oracle Cloud | Servicios de bases de datos. |

Estas descripciones pertenecen a la presentación: no se han contrastado como clasificación de mercado vigente. No implican que cada proveedor ofrezca exclusivamente esos servicios.

### Centros de datos y comunicaciones

Las páginas 9 y 10 muestran mapas de ubicaciones de Azure y Google. La nube tiene una base geográfica: servidores distribuidos y redes que los conectan. Los mapas se estudian como capturas del material, sin convertir sus puntos en un inventario actual de regiones.

![Mapa original con rutas de cables submarinos que conectan continentes y zonas de servicio.](figuras/pagina-011-cables-submarinos.png)

**Figura original, página 11.** Las rutas muestran que la conectividad internacional tiene soporte físico. Las regiones y los servicios no se relacionan solo mediante una «nube» abstracta.

La página 12 reproduce una noticia sobre una financiación de la Comisión Europea por **20 millones de euros** para reforzar la seguridad de cables submarinos en Europa. Se conserva como ejemplo incluido por el profesor, sin actualizar la noticia ni reconstruir el texto pequeño que no permite una lectura fiable completa.

[Ver proveedores y mapas, páginas 7 a 12](6-Computacion-nube.pdf#page=7).

## Seguridad y tipos de nube

### Seguridad según la presentación

La página 14 describe un esquema donde la información se **fracciona y duplica**, se envía de forma **cifrada** a distintos servidores y se busca asegurar la confidencialidad. La duplicación y distribución se presentan junto con el uso de cifrado como componentes de la explicación.

**Límite del documento:** no se detallan algoritmos, gestión de claves, permisos ni una arquitectura concreta. La afirmación de confidencialidad se recoge como objetivo del esquema, no como una garantía de que cualquier almacenamiento en la nube aplique automáticamente ese diseño.

### Pública, privada, multicloud e híbrida

| Tipo | Definición y finalidad del PDF | Ejemplo o condición |
|---|---|---|
| Pública | Infraestructura compartida ofrecida por proveedores; se vincula a escalabilidad rápida y costes bajos. | Almacenar archivos en Google Drive. |
| Privada | Infraestructura dedicada a una sola organización, con mayor control, seguridad y personalización según la fuente. | Puede estar en instalaciones propias o en un proveedor externo. |
| Multicloud | Utilización de varias nubes públicas de proveedores distintos. | Se plantea para evitar dependencia de un proveedor. |
| Híbrida | Combinación de nube pública y privada, moviendo cargas según las necesidades. | Datos sensibles en la privada y aplicaciones en la pública, en el ejemplo. |

La ubicación física no es el único criterio para distinguirlas: una nube privada puede estar alojada externamente y seguir dedicada a una organización. **Explicación didáctica:** multicloud destaca la diversidad de proveedores públicos; híbrida destaca la combinación pública y privada. Son descripciones de dimensiones diferentes, tal como muestran los ejemplos del seminario.

![Esquema de nube híbrida que une componentes de nube pública y privada.](figuras/pagina-019-nube-hibrida.png)

**Figura original, página 19.** La combinación permite relacionar la distribución de aplicaciones y datos con sus necesidades. Las páginas 15 a 18 muestran las otras categorías y sus iconos.

[Ver tipos de nube, páginas 15 a 19](6-Computacion-nube.pdf#page=15).

## Estructura física y capas de infraestructura

### Instalaciones y contenedores físicos

La infraestructura incluye servidores, conexiones, alimentación eléctrica y refrigeración. La página 21 representa una instalación modular organizada en contenedores de servidores conectados a una estructura común de red, energía y agua. La página 22 muestra uno de esos módulos.

![Instalación modular con filas de contenedores, servidores, alimentación, distribución de agua y refrigeración.](figuras/pagina-021-infraestructura-fisica.png)

**Figura original, página 21.** Sus rótulos describen un ejemplo de instalación de 24.000 m² y 400 contenedores; cada contenedor de 67,5 m³ alberga 2.500 servidores. También cita 300 MW de alimentación, repartidos en 200 MW de computación y 100 MW de refrigeración y pérdidas, con baterías y generadores de respaldo. Son magnitudes del ejemplo reproducido, no dimensiones de todos los centros de datos.

**Aclaración de vocabulario:** «contenedor» en estas páginas es el módulo físico mostrado en la fotografía y el esquema. El PDF no desarrolla aquí una tecnología de contenedores de software.

### Hardware y software de infraestructura

La capa inferior es el **hardware escalable**: el dibujo repite servidores para representar la capacidad de ampliación. Encima aparece una **capa de infraestructura software** con tres bloques: **Grid Service, Storage Service y Queue Service**. La figura los identifica, pero no desarrolla sus interfaces o algoritmos.

![Dos capas: infraestructura software con Grid Service, Storage Service y Queue Service sobre hardware escalable.](figuras/pagina-024-capas-hardware-y-software.png)

**Figura original, página 24.** El esquema conecta servicios de infraestructura y recursos físicos, distinguiendo lo que se ofrece por software del soporte que lo ejecuta.

La ampliación del almacenamiento se explica con servidores ya existentes y uno nuevo. El texto indica que los datos se **particionan y balancean automáticamente** para ajustarse al servidor incorporado. No se trata únicamente de añadir una caja al dibujo: la distribución de los datos se adapta a la nueva capacidad.

![Almacenamiento distribuido que incorpora un nuevo servidor y redistribuye los datos entre servicios.](figuras/pagina-025-almacenamiento-escalable.png)

**Figura original, página 25.** La flecha y la incorporación de un servicio de almacenamiento ilustran la adaptación al crecimiento; el documento no precisa el algoritmo de particionado o balanceo.

[Ver estructura y almacenamiento, páginas 21 a 25](6-Computacion-nube.pdf#page=21).

## Niveles de servicio y responsabilidades

### IaaS, PaaS, SaaS y Serverless

Los niveles de servicio describen **qué se ofrece y qué gestiona quien lo utiliza**. No deben confundirse con pública, privada, multicloud e híbrida, que clasifican la organización o combinación de las nubes.

| Nivel | Qué ofrece o permite según el PDF | Ejemplo citado |
|---|---|---|
| IaaS | Infraestructura como servicio: servidores, redes y almacenamiento. | Azure VM. |
| PaaS | Plataforma para desarrollar aplicaciones sin gestionar hardware. | Google App Engine. |
| SaaS | Aplicaciones listas para usar. | Gmail y Dropbox. |
| Serverless | Ejecutar funciones sin gestionar servidores, con escalado automático. | AWS Lambda. |

![Comparación visual de IaaS, PaaS, SaaS y Serverless con sus símbolos y nombres.](figuras/pagina-026-niveles-de-servicio.png)

**Figura original, página 26.** Las páginas 27 a 30 desarrollan las definiciones y ejemplos. Serverless se relaciona con aplicaciones móviles, sitios web, comercio electrónico y procesamiento de datos en tiempo real. «Sin gestionar servidores» describe el papel del usuario; no afirma que la ejecución carezca de soporte físico.

### Reparto de gestión

La tabla gráfica de la página 31 compara software gestionado por el usuario con IaaS, PaaS y SaaS. Sus filas son aplicaciones, datos, entorno de ejecución, middleware, sistema operativo, virtualización, servidores, almacenamiento y red.

| Modelo del esquema | Gestiona el usuario | Gestiona el proveedor |
|---|---|---|
| Packaged Software | Las nueve capas. | Ninguna de las capas representadas como delegada. |
| IaaS | Aplicaciones, datos, runtime, middleware y sistema operativo. | Virtualización, servidores, almacenamiento y red. |
| PaaS | Aplicaciones y datos. | Runtime, middleware, sistema operativo y las capas inferiores. |
| SaaS | Ninguna capa de la pila se marca como gestionada por el usuario. | Toda la pila representada. |

![Matriz original que muestra qué capas gestiona el usuario o el proveedor en software propio, IaaS, PaaS y SaaS.](figuras/pagina-031-responsabilidades-por-servicio.png)

**Figura original, página 31.** La distinción se explica por capas y rótulos, además del color. La figura no incluye una columna Serverless ni pretende enumerar todas las obligaciones posibles de un cliente de SaaS.

La página 32 sitúa la nube en el centro de una red de actores y recursos: proveedor IaaS, recursos de computación y almacenamiento, centro secundario, redes privadas e Internet, clientes y usuarios remotos, además de personal de ingeniería y gestión. Refuerza que adoptar nube relaciona tecnología, comunicaciones y organización; no explica una API adicional que deba implementarse.

[Ver niveles y matriz de gestión](6-Computacion-nube.pdf#page=26), [ver actores y conexiones](6-Computacion-nube.pdf#page=32).

## Competencia y beneficios de AWS

Las páginas 34 y 35 introducen la competencia entre proveedores mediante la expresión «guerra de nubes» y la pregunta por el ganador. La página 37 responde **Amazon Web Services**, con la precisión temporal «de momento». No aporta una cuota de mercado ni un método de comparación; se conserva como la valoración del material.

La página 38 enumera cinco beneficios: **pago por uso**, **escalabilidad instantánea**, **fiabilidad, redundancia y seguridad**, **acceso programático a servicios** y **experiencia de AWS**, que la fuente cifra en más de veinte años. En el cuarto punto cita APIs JSON, REST o SOAP, paquetes y bibliotecas para numerosos lenguajes y una curva de aprendizaje reducida.

**Precisión didáctica:** «JSON, REST o SOAP» es la enumeración de la diapositiva; no convierte JSON, que designa un formato de datos, en la misma clase de concepto que un estilo o protocolo de acceso. El PDF no desarrolla código de esas APIs ni una comparativa actual que permita recomendar un proveedor por esos cinco puntos.

[Ver AWS y beneficios](6-Computacion-nube.pdf#page=37).

## Cuenta de Azure para estudiantes

Las páginas 40 a 45 muestran el acceso a **Azure para estudiantes**, preguntas frecuentes, recursos, registro con la cuenta de la Universidad de Oviedo y llegada al portal. Las capturas anuncian **100 USD de crédito**, servicios gratuitos y ausencia de tarjeta de crédito; se estudian como las condiciones reflejadas en el material.

En el trabajo 1, el profesor pide utilizar el correo universitario **`UOxxxxx@uniovi.es`** y la modalidad de estudiante. Indica que esa modalidad no solicita tarjeta y que una petición de tarjeta significa, para el recorrido del seminario, que se ha accedido por otro camino. También advierte de que la verificación puede ser instantánea o tardar hasta aproximadamente una semana, según sus ejemplos.

El crédito se destina a computación y almacenamiento. La fuente insiste en administrarlo porque agotarlo afecta a la continuidad de la cuenta gratuita. Estas indicaciones no son una confirmación de las condiciones comerciales actuales ni de que el lector concreto reúna sus requisitos.

El informe debe documentar la creación de la cuenta mediante capturas, resultados e incidencias. Si ya existe una cuenta, la página 90 no exige reconstruir su creación, pero sí explicar los motivos de haberla creado y la experiencia con ella. El documento anuncia trabajo con Azure en el siguiente seminario sin fijar una fecha de calendario.

[Ver registro y portal, páginas 40 a 45](6-Computacion-nube.pdf#page=40), [ver trabajo 1](6-Computacion-nube.pdf#page=89).

## Creación de una máquina virtual Linux

### Acceso y datos de la instancia

La secuencia del PDF comienza por la guía de inicio rápido, abre el portal de Azure, entra en **Máquinas virtuales** y utiliza **Crear → Máquina virtual**. El formulario distingue suscripción, grupo de recursos y detalles de la instancia. Las capturas muestran la suscripción de estudiante y una máquina llamada **MiUbuntu**.

![Formulario de creación de una máquina virtual con suscripción de estudiante, grupo de recursos, nombre y región.](figuras/pagina-051-crear-maquina-virtual.png)

**Figura original, página 51.** El nombre y los demás valores identifican la instancia del ejemplo. La página 52 propone una ubicación cercana y señala que puede cambiarse si no se encuentra el tamaño deseado.

### Imagen, tamaño y autenticación

El recorrido abre **Ver todas las imágenes**, selecciona una imagen de **Ubuntu Server** y vuelve al formulario. La indicación docente es utilizar la imagen más reciente, aunque las capturas muestran una versión concreta del momento en que se tomaron. No se deduce de la captura cuál sería hoy la más reciente.

Después se elige el **tamaño** de la máquina. La página 57 muestra una configuración con CPU y memoria, junto con una estimación mensual. Ese precio pertenece a la captura y no se utiliza como tarifa vigente o coste garantizado para la práctica.

Para la autenticación, el material selecciona **clave pública SSH**, nombre de usuario **`azureuser`** y generación de un par de claves; la captura muestra **`MiUbuntu_key`** como nombre y el formato RSA seleccionado. El puerto de entrada que indica el seminario es **SSH, 22**.

![Configuración de autenticación con clave pública SSH, usuario azureuser y generación de un par de claves.](figuras/pagina-058-autenticacion-ssh.png)

**Figura original, página 58.** La máquina conserva la parte pública correspondiente y el acceso del ejemplo utiliza el archivo privado descargado. Los nombres se deben relacionar con la instancia creada, no copiar como si identificaran cualquier máquina.

### Validación, creación y descarga de la clave

Las páginas 60 a 62 indican dejar el resto de parámetros por defecto en ese recorrido, pulsar **Revisar y crear**, esperar la validación y revisar las características antes de crear. Se trata de la configuración mostrada por el profesor; el PDF no comprueba que los valores por defecto de otro momento sean iguales.

La página 63 muestra la descarga del archivo **`.pem`** al equipo local y la creación del recurso. Las páginas 64 a 66 muestran el despliegue y la máquina creada, sus propiedades y su aparición en el listado.

![Diálogo de Azure que permite descargar la clave privada y crear el recurso.](figuras/pagina-063-descargar-clave-pem.png)

**Figura original, página 63.** La descarga enlaza el proceso de aprovisionamiento con los comandos posteriores que usan el archivo mediante `-i`. No se aporta el archivo privado real en estos apuntes.

**Explicación didáctica:** para comprender la conexión deben distinguirse cuatro elementos del ejemplo: dirección pública de la VM, usuario remoto, archivo de clave del equipo local y puerto SSH. Crear la VM no demuestra todavía que se haya comprobado el acceso.

[Ver recorrido de creación, páginas 47 a 66](6-Computacion-nube.pdf#page=47).

## Conexión SSH desde Windows

El material abre **Símbolo del sistema**, muestra la ayuda de `icacls` y `ssh` y usa el archivo `.pem` para autenticar al usuario remoto. La página 67 contiene el siguiente procedimiento; se presenta sin el indicador `C:\>` y con el guion ASCII de las opciones:

```bat title="Conexión SSH desde Windows" origen="PDF, página 67; guion normalizado"
icacls archivo.pem /inheritance:r
ssh -i archivo.pem azureuser@IP_maquinaUBUNTU
```

`archivo.pem` representa el archivo local descargado y `IP_maquinaUBUNTU` la dirección pública de la VM. `-i` selecciona la identidad usada para conectar; `azureuser` es el usuario del ejemplo. No son valores de acceso utilizables sin sustituirlos por los de una máquina propia.

**Límite del procedimiento:** el PDF explica que `icacls` cambia permisos y muestra `/inheritance:r`, pero no desarrolla un diagnóstico completo de las listas de acceso. No se presenta esa única línea como garantía de resolver cualquier error de permisos de una clave en Windows.

La captura de la página 68 muestra una sesión establecida, el saludo de Ubuntu, información del sistema y la ejecución de `ls -al`. Son evidencias de la sesión del profesor, no una prueba realizada al generar esta unidad. Los mensajes de actualizaciones que aparecen en la terminal se conservan como salida de esa captura, sin ejecutarlos como instrucciones de esta tarea.

[Ver comando y sesión Windows, páginas 67 y 68](6-Computacion-nube.pdf#page=67).

## Conexión SSH desde macOS y Linux

La página 69 contiene comandos dentro de una captura, no en texto extraíble. Desde el directorio que contiene la clave muestra:

```bash title="Conexión SSH desde macOS" origen="captura del PDF, página 69; IP parametrizada"
chmod 400 MiUbuntu_key.pem
ssh -i MiUbuntu_key.pem azureuser@IP_maquinaUBUNTU
```

La primera línea limita los permisos del archivo; la segunda conecta con la identidad indicada. **Explicación didáctica:** el modo `400` deja lectura al propietario y no concede permisos al grupo ni a otros. La IP concreta de la captura se sustituye por un marcador descriptivo para no confundir la sesión de ejemplo con un destino disponible para el lector.

![Terminal macOS con chmod 400, conexión mediante ssh y bienvenida de Ubuntu.](figuras/pagina-069-conexion-ssh-macos.png)

**Figura original, página 69.** El resultado muestra el usuario remoto y el indicador de la máquina. El profesor indica que desde Linux se usan los mismos comandos. La salida de esta captura corresponde a Ubuntu 20.04.3 y una fecha de 2021, mientras que la sesión Windows muestra otra versión y una fecha de 2025: son ejemplos de momentos diferentes, no resultados de una única instalación.

**Errata tipográfica conservada y aclarada:** algunas líneas impresas de las páginas 67 y 70 utilizan un guion largo ante `i`. En los bloques de comandos se escribe **`-i`** con guion ASCII, como en las terminales, para representar la opción de la herramienta.

[Ver sesión macOS y nota sobre Linux](6-Computacion-nube.pdf#page=69).

## Transferencia de archivos con SFTP

### Conectar y distinguir la sesión

SSH proporciona la sesión de terminal que muestra el seminario. Para transferir archivos, el recorrido abre una sesión **SFTP** con la misma identidad y usuario:

```bash title="Conexión SFTP" origen="PDF, páginas 70 y 72; destino parametrizado"
sftp -i archivo.pem azureuser@IP_maquinaUBUNTU
```

En Windows se abre Símbolo del sistema; en macOS, la terminal de las capturas. La página 71 muestra ayuda de SFTP en Windows y la 72 la muestra en macOS. El indicador **`sftp>`** permite reconocer que los comandos posteriores se introducen dentro de esa sesión.

### Navegar, transferir y comprobar

Las capturas enseñan `help`, `pwd`, `ls` y `put`. La ayuda también distingue operaciones locales como `lcd`, `lls` y `lpwd` de la navegación remota. La finalidad del ejemplo es subir un archivo y comprobar que aparece en el directorio de la máquina.

```text title="Transferencia del ejemplo macOS" origen="captura del PDF, página 74"
sftp> pwd
Remote working directory: /home/azureuser
sftp> put MANIFIESTO.pdf
Uploading MANIFIESTO.pdf to /home/azureuser/MANIFIESTO.pdf
sftp> ls
MANIFIESTO.pdf
```

Se omite la línea de progreso de la transferencia, sin alterar el sentido de la secuencia. El archivo `MANIFIESTO.pdf` es el nombre del ejemplo del profesor; no se ha facilitado como recurso independiente ni hace falta su contenido para entender `put`.

![Sesión SFTP que consulta el directorio, sube MANIFIESTO.pdf con put y lo lista en la máquina remota.](figuras/pagina-074-transferencia-sftp.png)

**Figura original, página 74.** El destino remoto y el listado final documentan la transferencia del ejemplo. La página 73 muestra la misma idea desde Windows con otro archivo. No se necesitan las IP de esas capturas para comprender el procedimiento.

| Comando de las capturas | Función |
|---|---|
| `help` | Mostrar los comandos disponibles de SFTP. |
| `pwd` | Consultar el directorio de trabajo remoto. |
| `ls` | Listar archivos remotos. |
| `put nombreArchivo` | Subir un archivo local al destino remoto. |
| `lpwd`, `lcd`, `lls` | Consultar, cambiar y listar la ubicación local, según la ayuda mostrada. |

**Explicación didáctica:** una sesión SSH que abre correctamente no demuestra por sí sola una transferencia SFTP. Por eso el trabajo pide comprobar ambos accesos y documentarlos mediante capturas.

[Ver SFTP y transferencias, páginas 70 a 74](6-Computacion-nube.pdf#page=70).

## SSH y SFTP con Bitvise

El PDF ofrece **Bitvise SSH Client** como alternativa gráfica para Windows. Las páginas 75 y 76 presentan la descarga y el cliente. La página 77 especifica la configuración:

| Campo | Valor del recorrido |
|---|---|
| Host | Dirección pública de la máquina creada en Azure. |
| Port | `22`. |
| Username | `azureuser`, según el usuario de la VM del ejemplo. |
| Initial method | `publickey`. |
| Client key manager | Importar el archivo `miUbuntu_key.pem` del ejemplo. |
| Client key | Seleccionar la clave importada; la diapositiva cita `Global1` o `Profile1`. |

El nombre de archivo aparece con distinta capitalización entre capturas y texto. **Explicación didáctica:** se debe usar el nombre real de la clave local correspondiente, en lugar de tratar esas grafías como archivos diferentes que el profesor haya entregado.

![Cliente Bitvise con administrador de claves, importación de la identidad y selección de la clave de cliente.](figuras/pagina-078-bitvise-clave.png)

**Figura original, página 78.** La captura muestra la relación entre importar una clave y seleccionarla como identidad de la conexión.

Después se abre **New SFTP Window**. La ventana presenta archivos locales y remotos y permite transferirlos. La página 80 exige comprobar tanto el acceso como la transferencia efectiva.

![Ventana SFTP de Bitvise con panel local, panel remoto y transferencia entre ellos.](figuras/pagina-080-bitvise-transferencia.png)

**Figura original, página 80.** El ejemplo relaciona los paneles con los archivos del cliente y de la VM. La configuración de Bitvise y el uso de la consola son alternativas del mismo temario; no implican conexiones realizadas durante esta incorporación.

[Ver configuración y uso de Bitvise, páginas 75 a 80](6-Computacion-nube.pdf#page=75).

## Crédito, eliminación y documentación

### Conservar evidencias del trabajo

El **trabajo 1** pide documentar la cuenta de estudiante con sus capturas, resultados e incidencias, o explicar la experiencia previa si ya existía. El **trabajo 2** exige crear una máquina Linux en Azure, comprobar su funcionamiento con **SSH y SFTP** e incorporar capturas al **informe de despliegue**.

La página 88 sitúa ese informe como un apartado de la documentación del proyecto en PDF que se subirá al Campus Virtual. Debe reunir los trabajos solicitados en los **dos seminarios de computación en la nube**. Solo se dispone aquí del documento del seminario 6: no se reconstruye el contenido de otro seminario no facilitado.

### Advertencia del profesor sobre el crédito

Las páginas 90 y 92 insisten en no dejar máquinas activas ni paradas que consuman crédito. La página 92 afirma que las máquinas «Detenidas» o «Paradas» consumen el saldo de los **100 dólares** y marca como **obligatorio destruir las máquinas virtuales** una vez terminados los trabajos para la documentación.

![Aviso docente sobre consumo del crédito y captura del botón de eliminación de una máquina virtual.](figuras/pagina-092-eliminar-maquina.png)

**Figura original, página 92.** Se conserva la advertencia y la referencia visual a la eliminación que pide el trabajo.

::: aviso Alcance de la advertencia y de estos apuntes
El PDF no distingue todos los estados de asignación ni desglosa los posibles costes de otros recursos asociados. La frase sobre máquinas paradas se recoge como advertencia del profesor, sin convertirla en una descripción exhaustiva de la facturación de Azure. No se han creado, detenido o eliminado recursos al redactar esta unidad, ni comprobado tarifas o crédito de una cuenta real.
:::

**Explicación didáctica:** el objetivo del trabajo no termina al obtener una captura de la VM creada. La secuencia documental incluye la conexión, la transferencia, las incidencias y el cierre de recursos que el enunciado exige. Estos apuntes describen esa secuencia; no sustituyen las evidencias del estudiante.

[Ver evaluación e informe](6-Computacion-nube.pdf#page=88), [ver trabajos y advertencia, páginas 89 a 92](6-Computacion-nube.pdf#page=89).

## Preguntas y ejercicios resueltos

::: pregunta ¿Una nube privada tiene que estar en las instalaciones propias?
No. El PDF la define por estar dedicada a una organización y admite alojamiento propio o en un proveedor externo. «Privada» no equivale necesariamente a «servidores dentro del edificio de la empresa».
:::

::: pregunta ¿IaaS y nube pública son dos alternativas de la misma clasificación?
No. IaaS describe el nivel de servicio, mientras que pública describe la infraestructura compartida ofrecida por un proveedor. El seminario presenta ambas clasificaciones por separado.
:::

::: practica Identificar responsabilidades
**Ejercicio didáctico.** Un equipo utiliza una VM de Azure y gestiona su aplicación, datos y sistema operativo. ¿Qué modelo y reparto de gestión representa la matriz?

**Resolución:** IaaS. En la matriz de la página 31, el usuario gestiona aplicaciones, datos, runtime, middleware y sistema operativo; el proveedor gestiona virtualización, servidores, almacenamiento y red. Que el hardware se delegue no significa que el equipo deje de gestionar la aplicación.
:::

::: practica Comprobar una transferencia
**Ejercicio didáctico.** Una captura solo muestra el saludo de Ubuntu tras ejecutar `ssh`. ¿Demuestra el trabajo completo de conexión y transferencia?

**Resolución:** demuestra la sesión SSH del ejemplo, pero no documenta SFTP ni la subida de un archivo. El seminario muestra una sesión `sftp`, el uso de `put` y un listado remoto posterior; el trabajo 2 pide comprobar SSH y SFTP con capturas.
:::

::: practica Distinguir multicloud e híbrida
**Ejercicio didáctico.** Un caso utiliza dos nubes públicas de proveedores diferentes y otro combina una nube privada para datos con una pública para aplicaciones. ¿Cómo los clasifica el PDF?

**Resolución:** el primero ejemplifica multicloud y el segundo nube híbrida. La diferencia se justifica por las definiciones de las páginas 18 y 19, sin necesitar una comparación comercial entre proveedores.
:::

## Síntesis y evaluación del seminario

La nube relaciona dispositivos y aplicaciones con recursos de almacenamiento y procesamiento escalables, apoyados en centros de datos y comunicaciones físicas. Los tipos de nube describen su organización; los niveles de servicio describen lo que se ofrece y el reparto de gestión. El ejemplo de Azure VM permite conectar esas ideas con un servicio de infraestructura concreto.

El procedimiento práctico comprende cuenta de estudiante, creación y configuración de la VM, descarga de la clave, conexión SSH, transferencia SFTP y documentación. Las capturas sirven para comprender la secuencia, conservando las diferencias de versión y los límites del original.

La evaluación anunciada en la página 88 tiene **tres componentes**: un test del Campus Virtual tras finalizar los dos seminarios de nube; un informe de despliegue dentro de la documentación del proyecto; y preguntas sobre nube en los exámenes de teoría. El PDF no indica fechas concretas ni contiene el enunciado del segundo seminario. El libro recomendado no se ha facilitado y su contenido no se inventa.

[Ver resumen del profesor](6-Computacion-nube.pdf#page=82), [ver evaluación](6-Computacion-nube.pdf#page=88).

## Referencias y cobertura

### Fuente, lectura y recursos citados

- [Seminario 6: Computación en la nube](6-Computacion-nube.pdf), Dr. Juan Manuel Cueva Lovelle, Universidad de Oviedo, **93 páginas**.
- Jack Hyman. **Microsoft Azure for Dummies**, segunda edición, John Wiley & Sons, 2023, 384 páginas, según la página 84.
- Referencias de la página 86: [AWS](https://aws.amazon.com/es/), [Microsoft Azure](https://azure.microsoft.com/es-es/), [Google Cloud](https://cloud.google.com/), [IBM Cloud](https://www.ibm.com/cloud-computing/), [Oracle Cloud](https://cloud.oracle.com) y [Cloud Computing en Wikipedia](https://en.wikipedia.org/wiki/Cloud_computing).
- Recorrido de estudiante: [preguntas frecuentes enlazadas por el PDF](https://docs.microsoft.com/es-es/azure/education-hub/azure-dev-tools-teaching/program-faq#azure-for-students), [Azure para estudiantes](https://azure.microsoft.com/es-es/free/students/) y [portal Azure](https://portal.azure.com/#home).
- Recursos del procedimiento: [inicio rápido de VM Linux](https://docs.microsoft.com/es-es/azure/virtual-machines/linux/quick-create-portal?WT.m_id=UI_empg), [tamaños de máquinas virtuales](https://docs.microsoft.com/es-es/azure/virtual-machines/sizes) y [descarga de Bitvise](https://www.bitvise.com/ssh-client-download).

Los enlaces se conservan como referencias de las diapositivas. No se han consultado para ampliar teoría ni para verificar el estado actual de productos, precios o servicios. La página 53 coloca un enlace sobre tamaños junto a la selección de imágenes; se señala esa diferencia de contexto sin sustituir silenciosamente el enlace original.

### Comprobación de cobertura

Se han revisado el texto y las páginas renderizadas de **las 93 páginas**. Se amplían especialmente tablas, diagramas, terminales y configuración que no aparecen en la extracción textual.

| Páginas | Incorporación |
|---|---|
| 1-5 | Portada, esquema, introducción y características. |
| 6-14 | Dispositivos, proveedores, mapas, cables, noticia, ventajas y seguridad. |
| 15-19 | Pública, privada, multicloud e híbrida. |
| 20-25 | Esquema, instalación modular, contenedor, hardware, software y almacenamiento. |
| 26-32 | IaaS, PaaS, SaaS, Serverless, matriz de responsabilidades y actores. |
| 33-38 | Competencia y beneficios de AWS. |
| 39-45 | Registro de estudiante, preguntas frecuentes, cuenta universitaria y portal. |
| 46-57 | Inicio rápido, acceso a VM, nombre, región, selección de imagen y tamaño. |
| 58-66 | Clave SSH, puerto 22, validación, creación, descarga y recurso desplegado. |
| 67-69 | Comandos y terminales SSH en Windows, macOS y nota sobre Linux. |
| 70-74 | Ayuda SFTP, conexión y subida de archivos en Windows y macOS. |
| 75-80 | Bitvise, configuración, clave y transferencia gráfica. |
| 81-86 | Síntesis, lectura recomendada y referencias. |
| 87-93 | Evaluación, dos trabajos, crédito, eliminación y cierre. |

Se integran **dieciséis figuras originales** y se transcriben los comandos relevantes con su procedencia. Los marcadores de IP, los guiones normalizados y la omisión de la línea de progreso se explican junto a los ejemplos. Las capturas conservan la evidencia gráfica; no se distribuyen claves ni archivos de ejemplo no facilitados. Se añaden aclaraciones y tres ejercicios didácticos, sin ejecutar el procedimiento. La lectura de algunos textos pequeños de la noticia está limitada; las versiones, tarifas, disponibilidad, condiciones de estudiante y facturación se mantienen como información del PDF.

La unidad incluye [resumen](?u=software-estandares-web%2Fseminarios-computacion-nube&vista=resumen), [claves de examen](?u=software-estandares-web%2Fseminarios-computacion-nube&vista=examen) y tres autoevaluaciones de 50 preguntas: [fácil](?cuestionario=software-estandares-web--seminarios-computacion-nube--facil), [medio](?cuestionario=software-estandares-web--seminarios-computacion-nube--medio) y [difícil](?cuestionario=software-estandares-web--seminarios-computacion-nube--dificil). Los bancos explícitos se conservan en `scripts/sew-banks/` para regenerar los CSV sin reemplazar las guías. Son repaso propio, no el test del Campus ni pruebas de despliegue realizadas por el lector.
