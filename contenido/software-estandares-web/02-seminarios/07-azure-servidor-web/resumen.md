---
asignatura: Software y Estándares para la Web
titulo: Azure – Servidor Web — resumen
resumen: Primera lectura de LAMP en Azure, modalidades de publicación, pruebas por capas y requisitos de LaVuelta2026.
fuente: 7-Azure-Servidor-Web.pdf
---

# Azure – Servidor Web — resumen

## Del navegador a LAMP

Un servidor web recibe peticiones **HTTP** y devuelve respuestas. HTTP define cómo se comunican clientes, servidores y proxies. El protocolo es sin estado. Las **cookies** permiten que el navegador reenvíe un dato para que la aplicación relacione dos peticiones. **Apache** es un servidor HTTP modular que sirve archivos estáticos y puede integrar PHP para generar páginas dinámicas.

En la pila de la práctica, **Linux** ejecuta los servicios, **Apache** recibe la petición, **PHP** genera la respuesta dinámica y **MySQL/MariaDB** gestiona los datos cuando la aplicación los necesita. [Servidor web y HTTP](?u=software-estandares-web%2Fseminarios-azure-servidor-web#servidor-web-y-http) · [Apache y LAMP](?u=software-estandares-web%2Fseminarios-azure-servidor-web#apache-y-la-arquitectura-lamp)

## De la máquina virtual al sitio público

La presentación crea una VM con imagen estable de Ubuntu Server. Distingue la región, el tamaño, la IP pública y el par de claves SSH. El archivo `.pem` guarda la clave privada en el equipo local. **SSH** proporciona la terminal remota y **SFTP** permite subir archivos. El recorrido abre el puerto **22** para estos accesos. Para ver la web desde fuera hacen falta Apache activo y una regla entrante separada que permita **HTTP por TCP al puerto 80**.

La configuración **por usuario** habilita `userdir` y asocia `~/public_html` con `/~usuario`. La configuración **dedicada**, la requerida por el enunciado, publica desde `/var/www/html` en la raíz de la IP. En el ejemplo se asigna el grupo `www` al árbol y se agrega `azureuser` a ese grupo. La nueva sesión toma la membresía. En los directorios, `2775` permite escritura de grupo y herencia del grupo. En los archivos, `0664` permite leer y editar a propietario y grupo. [Máquina virtual](?u=software-estandares-web%2Fseminarios-azure-servidor-web#maquina-virtual-ubuntu-en-azure) · [Publicación](?u=software-estandares-web%2Fseminarios-azure-servidor-web#modalidades-de-publicacion)

## Qué demuestra cada prueba

| Comprobación | Evidencia |
|---|---|
| Página predeterminada de Apache | El navegador alcanza el servidor web. |
| `index.html` propio | El archivo se publicó en la ruta probada. |
| `php -v` / `info.php` | La primera prueba comprueba PHP de consola. La segunda comprueba la ejecución mediante Apache. |
| Módulos PHP y servicio del gestor | Permiten revisar por separado el controlador y el servidor de datos. |
| Agenda con sus filas en el navegador | La aplicación web llega al gestor y lee los datos de prueba. |

El recorrido manual muestra paquetes de una versión concreta de PHP. El script adjunto instala paquetes genéricos y el servidor MySQL, prepara servicios y permisos y muestra versiones. Los adjuntos HTML y PHP sirven para hacer las dos primeras pruebas sobre archivos propios. [PHP en Apache](?u=software-estandares-web%2Fseminarios-azure-servidor-web#php-en-apache) · [Prueba de integración](?u=software-estandares-web%2Fseminarios-azure-servidor-web#prueba-de-integracion-con-agenda)

## La entrega de LaVuelta2026

El profesor pide una cuenta de estudiante sin tarjeta de crédito, un servidor dedicado y un **informe PDF** junto con el proyecto completo. Las capturas deben documentar el proceso y acreditar tanto la parte HTML/CSS/JavaScript como la parte PHP y MySQL/MariaDB. Tras las comprobaciones y capturas, el enunciado indica eliminar la VM para evitar consumo de saldo. [Trabajo de LaVuelta2026](?u=software-estandares-web%2Fseminarios-azure-servidor-web#trabajo-de-lavuelta2026)

[Apuntes completos](?u=software-estandares-web%2Fseminarios-azure-servidor-web) · [Claves de examen](?u=software-estandares-web%2Fseminarios-azure-servidor-web&vista=examen) · Test [fácil](?cuestionario=software-estandares-web--seminarios-azure-servidor-web--facil), [medio](?cuestionario=software-estandares-web--seminarios-azure-servidor-web--medio) y [difícil](?cuestionario=software-estandares-web--seminarios-azure-servidor-web--dificil)
