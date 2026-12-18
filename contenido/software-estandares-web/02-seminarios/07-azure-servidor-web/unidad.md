---
asignatura: Software y Estándares para la Web
titulo: Azure – Servidor Web
resumen: HTTP, Apache y LAMP en Ubuntu, desde la preparación de una máquina virtual en Azure hasta las pruebas y evidencias del despliegue de LaVuelta2026.
fuente: 7-Azure-Servidor-Web.pdf
---

# Seminario 7. Azure – Servidor Web

## Contenido

1. [Objetivos](#objetivos)
2. [Servidor web y HTTP](#servidor-web-y-http)
3. [Apache y la arquitectura LAMP](#apache-y-la-arquitectura-lamp)
4. [Máquina virtual Ubuntu en Azure](#maquina-virtual-ubuntu-en-azure)
5. [Acceso remoto y transferencia](#acceso-remoto-y-transferencia)
6. [Instalación y acceso HTTP](#instalacion-y-acceso-http)
7. [Modalidades de publicación](#modalidades-de-publicacion)
8. [PHP en Apache](#php-en-apache)
9. [MySQL o MariaDB](#mysql-o-mariadb)
10. [Prueba de integración con Agenda](#prueba-de-integracion-con-agenda)
11. [Script y archivos adjuntos](#script-y-archivos-adjuntos)
12. [Trabajo de LaVuelta2026](#trabajo-de-lavuelta2026)
13. [Ejercicios resueltos](#ejercicios-resueltos)
14. [Síntesis y referencias](#sintesis-y-referencias)

## Objetivos

El seminario continúa [Computación en la nube](?u=software-estandares-web%2Fseminarios-computacion-nube). La máquina virtual pasa a alojar un servidor que responde a navegadores. El objetivo es explicar qué hace cada capa, cómo se comparte el directorio web con la cuenta de despliegue y qué demuestra cada prueba, desde una página estática hasta una aplicación que consulta MySQL.

La secuencia y las versiones se estudian según las diapositivas. La página 15 avisa de que la interfaz de Azure puede cambiar. Las instrucciones de despliegue y evaluación pertenecen al trabajo del alumnado.

## Servidor web y HTTP

Un **servidor web** es el programa que recibe y procesa peticiones HTTP y devuelve respuestas. HTTP define cómo se expresan y se interpretan los mensajes entre clientes, servidores y posibles intermediarios como proxies. El navegador inicia la interacción. El servidor responde con el resultado del procesamiento.

![Un navegador envía una petición HTTP a través de Internet y recibe una respuesta del servidor web.](figuras/pagina-004-peticion-http.png)

**Figura original, página 4.** Las flechas muestran el sentido de cada mensaje. [Ver página 4](7-Azure-Servidor-Web.pdf#page=4).

### Estado y cookies

HTTP es **sin estado**. El protocolo por sí mismo no conserva el contexto de la petición anterior. Una aplicación puede correlacionar peticiones mediante una **cookie**: el servidor envía un dato con su respuesta y el navegador puede volver a enviarlo en una petición posterior, como ilustra la secuencia del PDF. El servidor aplica el significado de ese dato.

![El navegador pide una página, recibe la página y una cookie y devuelve la cookie al pedir otra página.](figuras/pagina-005-cookies.png)

**Figura original, página 5.** La cookie viaja en la segunda petición y permite asociarla a la interacción previa. [Ver páginas 5](7-Azure-Servidor-Web.pdf#page=5) [y 6](7-Azure-Servidor-Web.pdf#page=6).

### Versiones y comunicación segura

Las diapositivas citan HTTP/1.1 con la referencia de 1999, HTTP/2 con la de 2015 y una referencia de julio de 2021 que presenta HTTP/3 como borrador. Son indicaciones históricas de la fuente. HTTPS aparece como la modalidad para comunicación web segura. La práctica ilustrada usa HTTP para la comprobación inicial. El gráfico de servidores de la página 7 es una captura comparativa de W3Techs.

## Apache y la arquitectura LAMP

Apache es un servidor HTTP de código abierto para distintos sistemas operativos. Su núcleo se amplía con módulos. La diapositiva presenta `mod_php` para páginas dinámicas en PHP y cita módulos asociados a Perl, Python, Ruby y Mono como ejemplos de esa modularidad. En este seminario, Apache puede servir un HTML guardado en disco y entregar también una respuesta generada por PHP.

### Capas de la pila

| Componente de la práctica | Responsabilidad |
|---|---|
| Linux (Ubuntu Server) | Sistema operativo de la máquina virtual. |
| Apache | Recibe las peticiones HTTP y sirve las respuestas. |
| MySQL o MariaDB | Gestiona los datos de la aplicación. |
| PHP | Ejecuta el código del lado servidor y puede consultar el gestor de datos. |

El esquema habitual desarrolla **Linux, Apache, MySQL y PHP**. La lista amplia de la diapositiva cita MariaDB o MongoDB para almacenamiento y Perl o Python como alternativas de lenguaje. El trabajo de instalación acota el gestor a **MySQL/MariaDB** y usa PHP. La página 13 compara el uso de lenguajes del lado servidor mediante otra captura de W3Techs.

![Arquitectura LAMP con navegador cliente, Apache, PHP y MySQL en el lado servidor GNU/Linux.](figuras/pagina-012-arquitectura-lamp.png)

**Figura original, página 12.** El navegador intercambia peticiones y respuestas con Apache. La ruta dinámica puede pasar por PHP y MySQL antes de volver al navegador. [Ver páginas 9–13](7-Azure-Servidor-Web.pdf#page=9).

## Máquina virtual Ubuntu en Azure

Desde la suscripción de estudiante, las diapositivas recorren **Máquinas virtuales → Crear → Máquina virtual**. Se da un nombre a la VM, se elige región, una imagen estable de Ubuntu Server y un tamaño capaz de sostener Apache, PHP y la base de datos. El ejemplo recomienda **Standard B2ms, 2 vCPU y 8 GB de RAM**. Si no aparece el tamaño buscado, la diapositiva propone comprobar otra región. Las capturas muestran el resto de parámetros por defecto, revisión de la configuración y creación. [Ver páginas 15–29](7-Azure-Servidor-Web.pdf#page=15).

### Identidad y puerto SSH

El flujo usa autenticación por **clave pública SSH** y habilita la entrada SSH en el **puerto 22**. Si Azure genera el par, se descarga localmente el `.pem` con la clave privada durante el alta. Conviene distinguir el **nombre** que identifica el recurso en el portal, la **IP pública** a la que se dirige el cliente y el **archivo privado** que utiliza para autenticarse. `azureuser` es la cuenta del ejemplo. Algunas diapositivas la llaman «root», pero los comandos distinguen esa cuenta de `root` y recurren a `sudo` para las operaciones administrativas.

![Diálogo de Azure que permite descargar la clave privada al crear un par de claves SSH.](figuras/pagina-030-descarga-pem.png)

**Figura original, página 30.** El botón del ejemplo combina la descarga local y la creación del recurso. La captura avisa de que esa descarga no se puede repetir desde el recurso de clave. [Ver páginas 26–33](7-Azure-Servidor-Web.pdf#page=26).

## Acceso remoto y transferencia

### Clientes de terminal

SSH abre una terminal remota para administrar Ubuntu. SFTP mueve archivos usando el acceso SSH. Ambos emplean en el ejemplo el mismo host, usuario y clave. En Windows, el PDF muestra `icacls archivo.pem /inheritance:r` para retirar permisos heredados del archivo. En macOS y Linux muestra `chmod 400 archivo.pem`, que deja lectura al propietario. Los comandos se escriben en la máquina local. En el siguiente bloque se normaliza el guion de `-i` y se añade el espacio que falta en la línea de SSH de la página 48.

```bash title="SSH y SFTP" origen="PDF, páginas 35–39 y 48–51; IP parametrizada"
ssh -i archivo.pem azureuser@IP_PUBLICA
sftp -i archivo.pem azureuser@IP_PUBLICA
```

En el prompt `sftp>`, `help` muestra los comandos y `put index.html` copia el archivo local al directorio remoto seleccionado. Subir el archivo a la VM y dejarlo en la ruta publicada son dos operaciones que deben verificarse. [Ver páginas 34–39](7-Azure-Servidor-Web.pdf#page=34) [y 47–51](7-Azure-Servidor-Web.pdf#page=47).

### Bitvise en Windows

Bitvise ofrece ambas funciones en una interfaz gráfica. En el perfil se indica la IP pública en **Host**, el 22 en **Port**, el usuario en **Username** y `publickey` como método. Se importa el `.pem` con **Client key manager** y se selecciona la identidad importada (la diapositiva menciona Global1 o Profile1). **New terminal console** abre SSH y **New SFTP Window** muestra el equipo local y el remoto para arrastrar archivos y comprobar la ruta y los permisos. [Ver páginas 40–46](7-Azure-Servidor-Web.pdf#page=40).

## Instalación y acceso HTTP

### Estado de Apache

La instalación manual separa la actualización de los índices de paquetes, la actualización de paquetes instalados, la instalación de Apache y la consulta de su servicio. Esos pasos se muestran después de acceder a Ubuntu por SSH.

```bash title="Instalación manual de Apache" origen="PDF, páginas 54–57"
sudo apt-get update
sudo apt upgrade
sudo apt-get install apache2 -y
sudo systemctl status apache2 --no-pager
```

Un servicio activo es una comprobación interna de la VM. Para que la página se vea desde un navegador externo, hace falta además que la red permita las peticiones HTTP. [Ver páginas 54–57](7-Azure-Servidor-Web.pdf#page=54).

### Regla de red y página predeterminada

El grupo de seguridad de red de la VM se modifica para permitir **HTTP de entrada por TCP al puerto 80**. El puerto 22 se usa para la administración y SFTP. Abrir la IP pública en el navegador permite contrastar la ruta externa con la comprobación local de Apache. La página predeterminada demuestra que el navegador alcanza Apache en ese recorrido. Luego hay que validar el archivo propio.

![Panel del grupo de seguridad de red con el servicio HTTP seleccionado y el puerto TCP de destino 80.](figuras/pagina-060-regla-http.png)

**Figura original, página 60.** El panel selecciona un servicio entrante. Esa regla actúa sobre el tráfico de red. [Ver páginas 58–61](7-Azure-Servidor-Web.pdf#page=58).

## Modalidades de publicación

### Sitios por usuario

El ejemplo multiusuario pone `index.html` en la carpeta `public_html` del directorio personal. La página 64 muestra la creación de la carpeta, la activación del módulo `userdir` con `sudo a2enmod userdir` y el reinicio de Apache. Después se transfiere el HTML y se abre `http://IP_PUBLICA/~usuario`. La captura aplica `chmod 777 public_html`, que concede escritura a todos. Es una elección de la demostración, más amplia que los permisos de lectura y acceso que requiere servir el archivo. [Ver páginas 63–67](7-Azure-Servidor-Web.pdf#page=63).

### Sitio dedicado y permisos

El sitio único de la práctica publica desde **`/var/www/html`**, el *document root* que muestra el PDF, y se comprueba desde la raíz de la IP. Para dar capacidad de edición a `azureuser` se crea el grupo `www`, se añade la cuenta con `sudo usermod -a -G www azureuser` y se abre una sesión nueva. `groups` permite comprobar si esa sesión reconoce el grupo. La propiedad y los modos se ajustan sobre `/var/www`, que incluye el directorio publicado.

| Operación | Efecto en la práctica |
|---|---|
| `sudo chown -R root:www /var/www` | Propietario `root` y grupo `www` para el árbol existente. |
| Directorios con modo `2775` | Edición y acceso para el grupo. El bit setgid hace que lo creado bajo el directorio herede su grupo. |
| Archivos con modo `0664` | Lectura y escritura del propietario y grupo, lectura para otros y sin bits de ejecución. |

**Explicación didáctica.** Heredar el grupo y heredar un conjunto de permisos son cosas distintas. El bit setgid se ocupa del grupo. Los cambios de modo del ejemplo se aplican recursivamente a los elementos existentes, distinguiendo directorios (`find -type d`) y archivos (`find -type f`). La escritura en el árbol se concede a los miembros de `www`. Con esos permisos y la sesión actualizada, SFTP puede dejar el archivo en la ruta publicada.

![Comandos para asignar el grupo www y aplicar modos separados a directorios y archivos bajo /var/www.](figuras/pagina-073-permisos-www.png)

**Figura original, página 73.** La diapositiva distingue propiedad, permisos de directorio y permisos de archivo. [Ver páginas 69–77](7-Azure-Servidor-Web.pdf#page=69).

## PHP en Apache

### Paquetes y módulo web

La ruta manual de las diapositivas incorpora `software-properties-common`, añade el repositorio `ppa:ondrej/php`, actualiza los índices y consulta las versiones disponibles con `apt search php8`. A continuación muestra los paquetes `php8.6`, `libapache2-mod-php8.6` y `php8.6-mysql`. La captura enlazada en la página 80 menciona PHP 8.4 y la secuencia escrita usa 8.6. Esas versiones identifican ejemplos de la fuente. El criterio a retener es que intérprete, módulo de Apache y extensión de base de datos deben corresponder a la versión escogida.

La página 84 muestra `a2dismod php*`, `a2enmod php8.6` y el reinicio de `apache2`. El asterisco expresa la intención de desactivar módulos PHP previos. La comprobación de la **versión de consola** se hace con `php -v`. La ejecución **a través de Apache** se comprueba publicando `info.php` en el document root y abriendo `http://IP_PUBLICA/info.php`. La salida de `phpinfo()` incluye configuración del entorno y se usa aquí como diagnóstico. [Ver páginas 79–87](7-Azure-Servidor-Web.pdf#page=79).

### Extensiones de datos

| Módulo | Función que distingue el PDF |
|---|---|
| `mysqli` | Interfaz PHP para MySQL, con estilos orientado a objetos y procedimental. |
| `pdo_mysql` | Controlador de MySQL para la interfaz PDO. |
| `mysqlnd` | Controlador nativo de MySQL para PHP. |

El paquete de extensión se instala del lado PHP. El gestor de base de datos corre como un servicio aparte. Un HTML visible prueba la publicación estática, una salida de `phpinfo()` prueba el procesamiento de PHP por la web y la prueba de Agenda añade la conexión y consulta al gestor.

## MySQL o MariaDB

### Instalación y comprobaciones

El PDF ofrece `sudo apt install mysql-server -y` o `sudo apt install mariadb-server -y`. Se coteja la versión con `mysql --version` o `mariadb --version` y el servicio con `sudo systemctl status mysql` o `sudo systemctl status mariadb`, según el instalado. Se corrige el acento de «`--versión`» en la transcripción del primer comando.

```bash title="Módulos de PHP para MySQL" origen="PDF, página 94; comillas normalizadas"
php -m | grep -E "mysqli|pdo_mysql|mysqlnd"
```

`php -m` lista los módulos cargados en la consola. La tubería lleva su salida a `grep`, cuyo patrón extendido selecciona líneas que coinciden con cualquiera de los tres nombres. Este filtro permite contrastar las extensiones, pero la consulta de una aplicación web comprueba la integración.

### Cuentas del gestor

En el ejemplo de MySQL se abre la consola administrativa con `sudo mysql` y se ejecuta `SELECT User, Host FROM mysql.user;`. `User` y `Host` permiten distinguir la cuenta y el origen al que se asocia. La tabla del PDF presenta a `root` de MySQL como administrador, a `mysql.sys` y `mysql.session` para uso interno y a `mysql.infoschema` para el diccionario de datos. Esta lista pertenece al gestor. El usuario SSH y los miembros del grupo Linux `www` se administran en Ubuntu.

![Tabla de cuentas de MySQL que distingue un administrador, dos cuentas internas y una del diccionario de datos.](figuras/pagina-096-cuentas-mysql.png)

**Figura original, página 96.** Cada fila describe el cometido de una cuenta predefinida del ejemplo. [Ver páginas 89–96](7-Azure-Servidor-Web.pdf#page=89).

## Prueba de integración con Agenda

### Esquema y datos de prueba

Las páginas 97–102 muestran la carga de `295-agenda.sql` y la posterior publicación de `295-agenda.php`. El SQL crea la base `agenda` con `utf8mb4` y colación `utf8mb4_unicode_ci`. La tabla `persona` tiene una clave primaria entera autoincremental. Nombre, apellidos y DNI se declaran obligatorios, con DNI único. Los restantes campos mostrados guardan teléfono, dirección, ciudad, código postal y país. Después se insertan dos filas de ejemplo y se usa `SELECT * FROM persona;` para verlas en el cliente SQL.

La diapositiva muestra el esquema y fragmentos del SQL. Los archivos completos de Agenda ya están en los materiales de [El lenguaje PHP](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php), en la carpeta de ejercicios SEW. Las [páginas 97–102](7-Azure-Servidor-Web.pdf#page=97) recogen el recorrido de prueba.

### Permisos SQL y evidencia web

En la página 99 se muestran dos bloques para la misma cuenta de aplicación en `localhost`. Un bloque concede `SELECT`, `INSERT`, `UPDATE` y `DELETE` sobre `agenda.*`; el otro muestra un alcance global `*.*` con capacidad de delegación mediante `WITH GRANT OPTION`. El primero se ciñe a las operaciones de Agenda. Son dos alcances para comparar. Repetir `CREATE USER` con el mismo usuario y host en una sola secuencia vuelve a intentar crear la misma cuenta.

Tras poner `295-agenda.php` en `/var/www/html`, la URL de prueba del ejercicio es `http://IP_PUBLICA/295-agenda.php`. Ver las filas de ejemplo mediante esa página proporciona evidencia de acceso a los datos desde la ruta web. El listado de la consola solo demuestra la consulta desde el cliente SQL. [Ver páginas 97–102](7-Azure-Servidor-Web.pdf#page=97).

## Script y archivos adjuntos

| Adjunto | Finalidad |
|---|---|
| [index.html](ejemplos/index.html) | Saludo estático para contrastar transferencia y publicación. El adjunto declara `UTF 8`; las diapositivas 65 y 75 muestran la grafía correcta `UTF-8`. |
| [info.php](ejemplos/info.php) | Llama a `phpinfo()` para observar si Apache ejecuta PHP al pedirlo por HTTP. |
| [InstalarApachePHPMySQL.sh](ejemplos/InstalarApachePHPMySQL.sh) | Automatiza instalación, servicios, permisos y comprobaciones de versión. |

### Lectura del instalador

1. Activa `set -e`, que en la secuencia lineal del ejemplo detiene el script ante un comando que termina con error. Actualiza Ubuntu e instala `apache2`.
2. Instala los paquetes genéricos de PHP, módulo de Apache, CLI y extensiones. Además de `php-mysql`, aparecen cURL, mbstring, XML, ZIP, GD, Intl, SOAP y BCMath. Después instala específicamente `mysql-server`.
3. Habilita Apache y MySQL para el arranque y actúa sobre la sesión actual de los servicios: reinicia Apache e inicia MySQL.
4. Usa `groupadd -f www`, agrega `azureuser` al grupo, cambia propietario y grupo en `/var/www` y aplica los modos `2775` y `0664` por tipo. Finalmente, imprime versiones y pide desconectar y volver a entrar por SSH antes de usar la membresía.

Los paquetes genéricos del script siguen los repositorios configurados, a diferencia de la versión explícita del recorrido manual. `set -e` no revierte operaciones ya realizadas. Con `-f`, `groupadd` no falla si el grupo ya existe, y los `find` vuelven a aplicar los modos al árbol presente cada vez que se ejecutan. El script tampoco cambia el grupo de seguridad de Azure ni copia los archivos de prueba: imprime las URL que se comprobarán una vez publicados. La página 108 escribe `instalarApachePHPMySQL.sh` con minúscula inicial. El adjunto se llama `InstalarApachePHPMySQL.sh` y Linux distingue las mayúsculas. [Ver páginas 104–108](7-Azure-Servidor-Web.pdf#page=104).

## Trabajo de LaVuelta2026

### Evidencias e informe

El enunciado de las páginas 110 y 123 pide usar una cuenta de estudiante de Azure **sin tarjeta de crédito**, crear una VM con Ubuntu e instalar **Apache dedicado a un sitio**, PHP y MySQL o MariaDB compatibles. El objeto de la entrega es el **proyecto completo LaVuelta2026**. Se debe comprobar tanto el funcionamiento de HTML, CSS y JavaScript como el de PHP con MySQL/MariaDB.

El informe **PDF** acompaña la entrega del proyecto e incluye el proceso y capturas que demuestren las dos partes del despliegue. Una pantalla con el saludo estático o la versión de PHP es evidencia parcial. El enunciado pide comprobar las funcionalidades del proyecto.

### Cierre y evaluación

Una vez realizadas las comprobaciones y capturadas las pantallas, el profesor pide **eliminar la VM para evitar consumir saldo**. Su advertencia incluye que dejarla parada puede seguir generando consumo y menciona el uso de scripts para repetir el proceso con mayor rapidez. La página 124 anuncia un test del Campus Virtual sobre los dos seminarios de nube y preguntas en el segundo parcial y los finales. [Ver el cierre](7-Azure-Servidor-Web.pdf#page=103), [el informe](7-Azure-Servidor-Web.pdf#page=110) y [la evaluación](7-Azure-Servidor-Web.pdf#page=123).

## Ejercicios resueltos

::: pregunta ¿Qué has probado si la terminal SSH abre y la IP pública por HTTP no carga?
La autenticación y el acceso por el puerto 22 funcionan para esa sesión. La prueba HTTP requiere contrastar el estado de `apache2` y la entrada TCP al 80. Son comprobaciones en capas distintas.
:::

::: pregunta ¿Qué evidencia falta si se ven el HTML propio y la página de phpinfo?
El HTML prueba la publicación estática y `phpinfo()` la ejecución web de PHP. Una consulta servida por Agenda, o una función equivalente del proyecto, añade evidencia de la conexión y el acceso a datos desde la aplicación.
:::

::: pregunta ¿Por qué un SFTP abierto antes del cambio de grupo puede fallar al copiar a /var/www/html?
La sesión puede conservar la membresía anterior. Hay que reconectar y comprobar `groups`, además de revisar grupo y permisos del directorio de destino.
:::

## Síntesis y referencias

::: proceso
Preparar la VM → Acceder por SSH → Instalar y comprobar Apache → Habilitar y probar HTTP → Publicar HTML → Activar y probar PHP → Probar la aplicación con datos → Documentar el despliegue y cerrar el entorno
:::

Se revisaron las 125 posiciones del [PDF original](7-Azure-Servidor-Web.pdf) y se incorporaron siete figuras. Las páginas 4–13 desarrollan HTTP, Apache y LAMP; 15–51, la VM y el acceso; 53–77, Apache y las modalidades de publicación; 79–108, PHP, el gestor de datos, Agenda y el instalador; 110–124, despliegue, recapitulación, bibliografía, referencias y evaluación. Los índices finales vuelven a mencionar Amazon Linux, pero el recorrido desarrollado en esta fuente es Azure con Ubuntu.

Las [lecturas recomendadas](7-Azure-Servidor-Web.pdf#page=114) son obras sobre Azure (Jack Hyman), Apache (Daniel López Ridruejo, Andrew Ford y Ken Coar con Rich Bowen) y PHP/MySQL (Luis Miguel Cabezas Granado con Francisco José González Lozano, y Jon Duckett). Las [referencias de la presentación](7-Azure-Servidor-Web.pdf#page=121) incluyen W3Techs, W3C, Apache HTTP Server y PHP.

- [Resumen](?u=software-estandares-web%2Fseminarios-azure-servidor-web&vista=resumen) · [Claves de examen](?u=software-estandares-web%2Fseminarios-azure-servidor-web&vista=examen)
- Test [fácil](?cuestionario=software-estandares-web--seminarios-azure-servidor-web--facil), [medio](?cuestionario=software-estandares-web--seminarios-azure-servidor-web--medio) y [difícil](?cuestionario=software-estandares-web--seminarios-azure-servidor-web--dificil)
