---
asignatura: Software y Estándares para la Web
titulo: Control tipo test: Computación en la Nube y Servidor Web
resumen: Guía rápida con las claves, rankings literales y trampas de las 10 preguntas del control de Seminarios de Computación en la Nube, seguida de 20 preguntas inéditas de práctica estilo examen con explicación.
---

# Control tipo test: Computación en la Nube y Servidor Web

## Contenido

- [Claves rápidas del control de Computación en la Nube](#claves-rapidas-del-control-de-computacion-en-la-nube)
- [Trampas y rankings clave del examen](#trampas-y-rankings-clave-del-examen)
- [20 preguntas nuevas estilo examen](#20-preguntas-nuevas-estilo-examen)

::: cifras
10 | preguntas reales analizadas
3 | rankings y fichas clave
20 | preguntas inéditas estilo test
:::

## Claves rápidas del control de Computación en la Nube {#claves-rapidas-del-control-de-computacion-en-la-nube}

Este control mezcla preguntas de los seminarios **6 (Computación en la nube)** y **7 (Azure – Servidor Web)** con un patrón muy característico: enunciados formulados en negativo y rankings de tecnologías de servidor y nube.

### Trampas y rankings clave del examen {#trampas-y-rankings-clave-del-examen}

::: examen Los 3 rankings literales y el patrón «Ninguna es correcta»
Memoriza exactamente estas tres respuestas de menor cuota/importancia del cuestionario oficial (P2 fue el único fallo del intento):

| Pregunta | Opciones del control | Respuesta correcta exacta |
|---|---|---|
| **Empresa menos importante en la nube** (P2) | AWS, Microsoft Azure, Alibaba Cloud, Oracle Cloud, IBM Cloud | **IBM Cloud** |
| **Servidor Web menos utilizado en el mundo** (P7) | Nginx, Apache, Cloudflare server, LiteSpeed, Microsoft-IIS | **Microsoft-IIS** |
| **Lenguaje menos usado en servidor** (P10) | PHP, Ruby, ASP.NET, Java, JavaScript | **ASP.NET** |

Además, **6 de las 10 preguntas** (P1, P3, P4, P5, P6 y P9) tienen como respuesta correcta **`e) Ninguna de las respuestas anteriores es correcta`**, porque sus opciones `a`, `b` y `c` niegan propiedades verdaderas (con «No…») o proponen conceptos ajenos (metáfora de polimorfismo, IDaaS/HaaS, estándar W3C/ISO/ECMA para PHP).
:::

::: ficha 1. Concepto de nube y niveles de servicio (P4, P9)
- **Qué es «la nube» (P4):** es una metáfora de **Internet** (un conjunto conectado a través del cual se accede a almacenamiento, procesamiento y aplicaciones), **no** de persistencia, polimorfismo ni Orientación a Objetos.
- **Aplicación alojada en la nube accesible por navegador Web (P9):** el término correcto es **SaaS (*Software as a Service*)** —como Gmail o Dropbox—, **no** *Identidad como servicio (IDaaS)*, *Hardware como servicio (HaaS)* ni *Lift-and-shift*.

| Nivel | Qué ofrece al usuario | Qué gestiona el usuario (matriz S6) | Ejemplo del temario |
|---|---|---|---|
| **IaaS** | Infraestructura: servidores, redes y almacenamiento | Aplicaciones, datos, runtime, middleware y **SO** | Azure VM |
| **PaaS** | Plataforma para desarrollar sin gestionar hardware/SO | Solo **aplicaciones y datos** | Google App Engine |
| **SaaS** | Aplicaciones listas para usar desde navegador | **Ninguna capa** de la pila técnica | Gmail, Dropbox |
| **Serverless** | Ejecución por eventos/funciones sin gestionar servidores | Código de la función | — |
:::

::: ficha 2. Proveedores cloud, servidores Web y lenguajes (P1, P2, P7, P10)
- **PHP no es un estándar formal (P1):** no es estándar **W3C**, ni **ISO**, ni **ECMA** (todas incorrectas → `e`).
- **Proveedores cloud citados y ranking (P2):** entre *AWS, Microsoft Azure, Alibaba Cloud, Oracle Cloud e IBM Cloud*, la empresa **menos importante** en el test es **IBM Cloud**.
- **Servidores Web y ranking (P7):** entre *Nginx, Apache, Cloudflare server, LiteSpeed y Microsoft-IIS*, el **menos utilizado en el mundo** es **Microsoft-IIS**.
- **Lenguajes de servidor y ranking (P10):** entre *PHP, Ruby, ASP.NET, Java y JavaScript*, el **menos usado** en computación en el servidor es **ASP.NET**.
:::

::: ficha 3. Azure, Apache, LAMP y MariaDB (P3, P5, P6, P8)
- **Servidor Web Apache (P3):** **sí** soporta páginas estáticas (HTML), **sí** soporta páginas dinámicas (mediante módulos como `mod_php`) y **sí** es **software libre**. Por eso las tres negaciones son falsas (`e`).
- **LAMP (P5):** acrónimo de **Linux, Apache, MySQL/MariaDB y PHP** (también Python/Perl). Es **software libre** y multiplataforma/genérico: **no** es específico de Azure ni está desarrollado por Microsoft (`e`).
- **Microsoft Azure (P6):** **sí** permite usar ECMAScript, **sí** soporta software libre y sus máquinas virtuales **no** tienen que ser obligatoriamente Windows (en el Seminario 7 se despliega sobre **Ubuntu Linux**) (`e`).
- **MariaDB (P8):** **es software libre** (`b`), 100 % compatible con MySQL y se integra perfectamente junto a Apache y PHP en LAMP.
:::

## 20 preguntas nuevas estilo examen {#20-preguntas-nuevas-estilo-examen}

::: test 01 · Sobre la diferencia entre nube *multicloud* y nube *híbrida* en el Seminario 6 se puede decir:
a) *Multicloud* utiliza varias nubes públicas de distintos proveedores para evitar dependencia de uno solo
b) *Híbrida* combina nube pública y nube privada moviendo cargas de trabajo según las necesidades
c) Son criterios complementarios que no significan lo mismo
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: d) Todas las respuestas anteriores son correctas.**
En el Seminario 6, *multicloud* distingue la diversidad de proveedores públicos y *híbrida* la combinación de infraestructura pública y privada (por ejemplo, datos sensibles en privada y aplicaciones en pública).
:::

::: test 02 · Sobre la nube privada se puede decir que:
a) Obligatoriamente debe instalarse en servidores físicos propiedad de la organización dentro de su propio edificio
b) No permite mayor control ni personalización que una nube pública
c) Siempre está compartida entre cientos de empresas clientes diferentes
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: e) Ninguna de las respuestas anteriores es correcta.**
Una nube privada está dedicada a una sola organización con mayor control, seguridad y personalización, pero puede alojarse tanto en instalaciones propias como en un proveedor externo.
:::

::: test 03 · En la matriz de responsabilidades del modelo **IaaS** (como una máquina virtual de Azure):
a) El proveedor gestiona únicamente virtualización, servidores, almacenamiento y red
b) El usuario gestiona sistema operativo, middleware, entorno de ejecución (*runtime*), datos y aplicaciones
c) El usuario debe encargarse del mantenimiento físico del cableado eléctrico y refrigeración del centro de datos
d) Solo a y b son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: d) Solo a y b son correctas.**
En IaaS, el hardware, la red física y la capa de virtualización quedan del lado del proveedor cloud, mientras que desde el sistema operativo hacia arriba (parches de Ubuntu, Apache, PHP, código y datos) es responsabilidad del usuario.
:::

::: test 04 · En el modelo **PaaS** (*Platform as a Service*), ¿qué capas quedan bajo responsabilidad del usuario según la matriz del seminario?
a) Únicamente aplicaciones y datos
b) Servidores físicos, almacenamiento y virtualización
c) Sistema operativo y refrigeración del centro de datos
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: a) Únicamente aplicaciones y datos.**
En PaaS (ejemplo del temario: Google App Engine), el proveedor gestiona runtime, middleware, sistema operativo y toda la infraestructura inferior; el desarrollador aporta solo su aplicación y sus datos.
:::

::: test 05 · Sobre la seguridad y conectividad física de la nube descrita en el Seminario 6 se puede decir:
a) El esquema de seguridad presentado fracciona, duplica y cifra la información al enviarla a distintos servidores
b) La conectividad internacional de los centros de datos se apoya en rutas físicas como cables submarinos
c) El acceso al almacenamiento en la nube puede ampliarse particionando y balanceando datos entre nuevos servidores
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: d) Todas las respuestas anteriores son correctas.**
El Seminario 6 muestra tanto los mapas de ubicaciones y cables submarinos (base física de la nube) como el esquema de fragmentación, duplicación y cifrado junto al escalado automático del almacenamiento.
:::

::: test 06 · En la arquitectura en capas del hardware y software de infraestructura de la nube (página 24 del Seminario 6), sobre el hardware escalable se sitúan:
a) `Grid Service`, `Storage Service` y `Queue Service`
b) Únicamente `Microsoft-IIS` y `ASP.NET`
c) Exclusivamente páginas HTML estáticas sin almacenamiento
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: a) `Grid Service`, `Storage Service` y `Queue Service`.**
La figura distingue la capa inferior de hardware escalable de la capa de infraestructura software formada por esos tres bloques de servicio.
:::

::: test 07 · Sobre la gestión económica de los recursos en Azure for Students tratada en los seminarios:
a) El crédito disponible nunca se consume si se deja una máquina virtual encendida en ejecución continua
b) Se recomienda apagar o eliminar las máquinas virtuales y grupos de recursos cuando no se utilicen para no agotar el crédito
c) Una máquina virtual apagada no tiene ningún coste posible en discos ni IPs bajo ningún concepto
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: b) Se recomienda apagar o eliminar las máquinas virtuales y grupos de recursos cuando no se utilicen para no agotar el crédito.**
El profesor advierte expresamente sobre vigilar el consumo del crédito de estudiante y eliminar los recursos creados al terminar la práctica/despliegue.
:::

::: test 08 · Sobre los puertos estándar de red utilizados al desplegar y administrar un servidor web Linux en Azure:
a) El protocolo HTTP usa por defecto el puerto `80`
b) El protocolo HTTPS usa por defecto el puerto `443`
c) El protocolo SSH para administración remota usa por defecto el puerto `22`
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: d) Todas las respuestas anteriores son correctas.**
Para conectar por consola y subir archivos (SSH/SFTP) se habilita el puerto `22`, mientras que para servir páginas web públicas en la VM de Azure deben abrirse las reglas de entrada para `80` (HTTP) y/o `443` (HTTPS).
:::

::: test 09 · Sobre el acceso remoto seguro a una máquina virtual Ubuntu en Azure mediante SSH y SFTP se puede decir:
a) La autenticación puede realizarse mediante un par de claves criptográficas (archivo `.pem` privado en el cliente y clave pública en la VM)
b) SFTP permite transferir archivos de forma cifrada sobre el protocolo SSH
c) Herramientas como Bitvise o clientes `ssh`/`sftp` de consola permiten conectarse indicando usuario, IP pública y clave
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: d) Todas las respuestas anteriores son correctas.**
En el Seminario 6 se recorre la descarga del archivo `.pem`, la conexión por SSH y la transferencia de archivos con SFTP/Bitvise sin exponer contraseñas en claro.
:::

::: test 10 · Sobre la arquitectura modular de Apache HTTP Server presentada en el Seminario 7 se puede decir:
a) Su núcleo puede ampliarse con módulos como `mod_php` para ejecutar páginas dinámicas en PHP
b) No permite trabajar en sistemas GNU/Linux como Ubuntu
c) Solo funciona como cliente navegador y no como servidor HTTP
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: a) Su núcleo puede ampliarse con módulos como `mod_php` para ejecutar páginas dinámicas en PHP.**
Apache es multiplataforma, software libre y extensible por módulos (el seminario cita `mod_php` y módulos para Perl, Python, Ruby o Mono).
:::

::: test 11 · ¿Qué componentes forman la pila **LAMP** desplegada en el Seminario 7?
a) Linux, Apache, MySQL/MariaDB y PHP (o Python/Perl)
b) LiteSpeed, Azure, MongoDB y Python exclusivamente
c) Localhost, ActiveX, Microsoft-IIS y PowerShell
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: a) Linux, Apache, MySQL/MariaDB y PHP (o Python/Perl).**
En la práctica del seminario se instala sobre **Ubuntu** (Linux) el servidor **Apache**, el gestor **MariaDB/MySQL** y el intérprete **PHP**, todo ello software libre.
:::

::: test 12 · En un servidor Apache sobre Ubuntu, ¿qué diferencia existe entre `/var/www/html` y `~/public_html` (módulo `userdir`)?
a) `/var/www/html` es el directorio raíz público general del sitio web por defecto en el servidor
b) `~/public_html` permite que cada usuario del sistema publique contenido web accesible como `/~usuario` si se habilita `userdir`
c) Ambos permiten servir páginas HTML y PHP si están correctamente configurados los permisos y módulos
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: d) Todas las respuestas anteriores son correctas.**
El Seminario 7 compara precisamente la publicación dedicada/general bajo `/var/www/html` con la publicación por usuario en `public_html`.
:::

::: test 13 · En Ubuntu, ¿con qué comando de `systemd` se comprueba el estado, se reinicia o se recarga el servidor Apache (`apache2`) tras cambiar su configuración?
a) `sudo systemctl status apache2` y `sudo systemctl restart apache2` (o `reload`)
b) `sudo apt remove apache2`
c) `ping localhost`
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: a) `sudo systemctl status apache2` y `sudo systemctl restart apache2` (o `reload`).**
`systemctl` gestiona el ciclo de vida de los servicios en Ubuntu (`apache2`, `mariadb`), permitiendo verificar si están activos y aplicar cambios de configuración.
:::

::: test 14 · Sobre el grupo de sistema `www-data` y los permisos de archivos en Apache sobre Ubuntu se puede decir:
a) Es el usuario/grupo con el que habitualmente se ejecuta el proceso del servidor web Apache en Ubuntu/Debian
b) Asignar correctamente permisos y grupo `www-data` evita errores `403 Forbidden` o fallos de escritura controlada desde PHP
c) Conviene evitar dar permisos excesivos como `777` de forma indiscriminada en producción
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: d) Todas las respuestas anteriores son correctas.**
El control adecuado de propietario/grupo (`www-data`) y permisos de lectura/ejecución en directorios es uno de los puntos clave del despliegue del Seminario 7.
:::

::: test 15 · Para verificar rápidamente que Apache está ejecutando el intérprete PHP en el servidor desplegado en el Seminario 7, suele utilizarse una página de prueba con:
a) `<?php phpinfo(); ?>`
b) `<script>console.log("PHP")</script>`
c) `SELECT * FROM apache;`
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: a) `<?php phpinfo(); ?>`.**
`phpinfo()` muestra la versión de PHP, módulos cargados (`mysqli`, `pdo_mysql`, etc.) y configuración del servidor cuando PHP se interpreta correctamente; además debe eliminarse tras comprobarlo en producción para no exponer información interna.
:::

::: test 16 · Sobre el comando `sudo mysql_secure_installation` tras instalar MariaDB en Ubuntu se puede decir:
a) Permite reforzar la seguridad inicial de MariaDB eliminando usuarios anónimos, bases de prueba y acceso remoto de `root`
b) Sirve exclusivamente para instalar el navegador Chrome en la máquina virtual
c) Convierte MariaDB en una base de datos propietaria de Oracle incompatible con MySQL
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: a) Permite reforzar la seguridad inicial de MariaDB eliminando usuarios anónimos, bases de prueba y acceso remoto de `root`.**
Es el paso estándar de endurecimiento tras instalar `mariadb-server` antes de crear la base de datos y el usuario específico de la aplicación (como la aplicación Agenda del seminario).
:::

::: test 17 · Si instalas Apache correctamente en una máquina virtual de Azure y funciona con `curl http://localhost` dentro de la propia VM, pero no responde desde tu navegador externo, la causa más habitual es:
a) Que falta abrir una regla de entrada para el puerto `80` (HTTP) en el Grupo de Seguridad de Red (NSG) de Azure
b) Que Azure prohíbe usar Apache sobre sistemas operativos Linux
c) Que HTTP funciona siempre sobre el puerto `22` en navegadores
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: a) Que falta abrir una regla de entrada para el puerto `80` (HTTP) en el Grupo de Seguridad de Red (NSG) de Azure.**
Por defecto una VM recién creada en Azure suele dejar abierto solo el puerto `22` (SSH); el tráfico web externo queda bloqueado en el firewall de red de Azure hasta añadir la regla para HTTP (`80`) o HTTPS (`443`).
:::

::: test 18 · Sobre las ventajas principales atribuidas a la computación en la nube en el Seminario 6 se puede decir:
a) Escalabilidad bajo demanda para adaptarse a picos de carga o crecimiento de datos
b) Almacenamiento masivo, gran capacidad de procesamiento y acceso ubicuo desde distintas plataformas
c) Reducción de costes iniciales frente a comprar y mantener infraestructura física propia sobredimensionada
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: d) Todas las respuestas anteriores son correctas.**
Estas ventajas resumen por qué el modelo cloud resulta útil para aplicaciones conectadas a múltiples dispositivos, usuarios y sensores.
:::

::: test 19 · En el contexto de Apache y LAMP del Seminario 7, ¿qué ocurre cuando un cliente solicita un archivo `.html` frente a un archivo `.php` en el mismo servidor Apache?
a) El archivo `.html` se entrega directamente como recurso estático y el `.php` pasa primero por el módulo/intérprete PHP para generar la respuesta
b) Ambos archivos se envían siempre sin interpretar y el navegador ejecuta el código PHP
c) Apache solo puede servir `.php` si se desactiva el soporte de archivos `.html`
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: a) El archivo `.html` se entrega directamente como recurso estático y el `.php` pasa primero por el módulo/intérprete PHP para generar la respuesta.**
Un mismo servidor Apache con `mod_php` atiende tanto páginas estáticas guardadas en disco como scripts PHP dinámicos.
:::

::: test 20 · Sobre la compatibilidad entre MariaDB y MySQL vista en los seminarios y la asignatura se puede decir:
a) MariaDB mantiene compatibilidad con MySQL, sus clientes SQL y las extensiones `mysqli` y `PDO` de PHP
b) MariaDB es software libre y se utiliza como base de datos por defecto en distribuciones Linux y en XAMPP
c) Una aplicación PHP diseñada con consultas SQL estándar sobre MySQL puede ejecutarse sobre MariaDB sin cambiar la lógica de negocio
d) Todas las respuestas anteriores son correctas
e) Ninguna de las respuestas anteriores es correcta
---
**Correcta: d) Todas las respuestas anteriores son correctas.**
Esto conecta directamente la pregunta P8 del control de Nube (*MariaDB es software libre*) con la práctica de LAMP en Azure y con el temario de Computación en el Servidor.
:::
