---
asignatura: Software y Estándares para la Web
titulo: Azure – Servidor Web — claves de examen
resumen: Distinciones y criterios para razonar sobre acceso, configuración, permisos y evidencias en el servidor LAMP del seminario.
fuente: 7-Azure-Servidor-Web.pdf
---

# Azure – Servidor Web — claves de examen

## Distingue protocolo, servicio y aplicación

- **HTTP sin estado y cookies.** En una pregunta sobre dos visitas, localiza primero en qué respuesta se recibe la cookie y en qué petición se devuelve. La correlación la hace la aplicación a partir del dato que recibe.
- **Apache y PHP.** Apache atiende HTTP. Un recurso PHP añade ejecución del lado servidor. MySQL/MariaDB entra en juego si el código usa datos del gestor.
- **Capturas y texto.** Las referencias de versiones de HTTP son datos de la presentación y los rankings son capturas. Las variantes amplias de LAMP de la diapositiva deben distinguirse del trabajo, que pide PHP y MySQL o MariaDB.

[HTTP y cookies](?u=software-estandares-web%2Fseminarios-azure-servidor-web#estado-y-cookies) · [Capas de la pila](?u=software-estandares-web%2Fseminarios-azure-servidor-web#capas-de-la-pila)

## Localiza la capa que explica el síntoma

| Situación | Razonamiento |
|---|---|
| SSH funciona, pero la web no responde. | El 22 y la autenticación sirven para esa sesión. Examina el estado de `apache2` y la entrada TCP al 80. |
| Apache está activo, pero falla el navegador externo. | El estado interno y la accesibilidad de red son comprobaciones distintas. Verifica la regla entrante y el destino probado. |
| SFTP lista archivos, pero no puede copiarlos al document root. | Una conexión autenticada puede carecer de escritura en la ruta. Comprueba sesión, grupo y permisos. |
| Se ve el HTML propio, pero falla `info.php`. | La ruta estática está comprobada. Revisa la ubicación del PHP y su integración con Apache. |
| `info.php` funciona, pero Agenda falla al consultar. | La ejecución web de PHP está comprobada. Quedan por contrastar el controlador, el servicio, la cuenta, el esquema y los datos. |

[Acceso SSH y SFTP](?u=software-estandares-web%2Fseminarios-azure-servidor-web#acceso-remoto-y-transferencia) · [HTTP de entrada](?u=software-estandares-web%2Fseminarios-azure-servidor-web#regla-de-red-y-pagina-predeterminada) · [Prueba de Agenda](?u=software-estandares-web%2Fseminarios-azure-servidor-web#prueba-de-integracion-con-agenda)

## Relaciona URL, ruta y permisos

`/~usuario` corresponde al modelo con `userdir` y `public_html`. La raíz de la IP corresponde al sitio dedicado del ejemplo, con document root en `/var/www/html`. Para diagnosticar un error de publicación identifica primero cuál de las dos URL se ha pedido y en qué carpeta quedó el archivo transferido.

En un caso de permisos, distingue crear el grupo, agregar la cuenta, volver a iniciar sesión, asignar el grupo al árbol y conceder escritura donde corresponda. `2775` añade setgid al modo de los directorios. La herencia de grupo no garantiza por sí sola el modo de todo archivo nuevo. `0664` deja escribir a dueño y grupo, y leer a otros. La cuenta SSH `azureuser`, el propietario del árbol `root` y el administrador `root` de MySQL pertenecen a contextos diferentes.

[Sitios por usuario](?u=software-estandares-web%2Fseminarios-azure-servidor-web#sitios-por-usuario) · [Sitio dedicado y permisos](?u=software-estandares-web%2Fseminarios-azure-servidor-web#sitio-dedicado-y-permisos) · [Cuentas del gestor](?u=software-estandares-web%2Fseminarios-azure-servidor-web#cuentas-del-gestor)

## Interpreta comandos y resultados

- **`php -v`, `php -m` y `info.php`.** Identifica versión de consola, módulos de consola y ejecución por HTTP, respectivamente. El patrón de `grep -E` filtra nombres de controladores usando alternativas. Un resultado positivo del filtro no ejecuta la aplicación.
- **Versión de SQL, estado y datos.** `--version` comprueba la versión del programa. `systemctl status` consulta el servicio del gestor elegido. `SELECT * FROM persona;` comprueba los datos desde la sesión SQL abierta. La lista de Agenda en el navegador añade la integración web.
- **Privilegios.** Lee conjuntamente el tipo de operación, el ámbito (`agenda.*` o `*.*`) y la capacidad de delegar (presencia de `WITH GRANT OPTION`). La página 99 repite la misma creación de usuario al presentar los dos alcances.
- **Instalador.** `enable` prepara el arranque y `start`/`restart` afecta al servicio actual. `set -e` detiene la secuencia del ejemplo al fallar, sin transacción de desinstalación. El script adjunto lleva inicial mayúscula y el recorrido manual y el automático seleccionan versiones de modo distinto.

[Paquetes y módulos](?u=software-estandares-web%2Fseminarios-azure-servidor-web#paquetes-y-modulo-web) · [Permisos SQL](?u=software-estandares-web%2Fseminarios-azure-servidor-web#permisos-sql-y-evidencia-web) · [Script](?u=software-estandares-web%2Fseminarios-azure-servidor-web#lectura-del-instalador)

## Evalúa qué falta para acreditar el despliegue

Una captura del portal acredita el recurso. Una página de saludo acredita la ruta estática. Busca evidencias del funcionamiento de HTML/CSS/JS y de PHP con datos **del proyecto completo**, recogidas con el proceso en el informe PDF. El enunciado sitúa la eliminación de la VM después de comprobar y capturar, y anuncia evaluación de los dos seminarios de nube.

En una pregunta con afirmaciones I–IV, verifica cada afirmación por separado. Una cadena con el estado interno correcto puede carecer de evidencia externa y una prueba de consola puede carecer de evidencia de integración web. Identifica el conjunto exacto de afirmaciones verdaderas antes de elegir una respuesta.

[Informe y evaluación](?u=software-estandares-web%2Fseminarios-azure-servidor-web#trabajo-de-lavuelta2026)

[Apuntes completos](?u=software-estandares-web%2Fseminarios-azure-servidor-web) · [Resumen](?u=software-estandares-web%2Fseminarios-azure-servidor-web&vista=resumen) · Test [fácil](?cuestionario=software-estandares-web--seminarios-azure-servidor-web--facil), [medio](?cuestionario=software-estandares-web--seminarios-azure-servidor-web--medio) y [difícil](?cuestionario=software-estandares-web--seminarios-azure-servidor-web--dificil)
