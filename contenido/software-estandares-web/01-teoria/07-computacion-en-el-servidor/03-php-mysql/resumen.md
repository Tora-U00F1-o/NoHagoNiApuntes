---
asignatura: Software y Estándares para la Web
titulo: PHP y MySQL — resumen
resumen: Síntesis de primera lectura sobre persistencia en archivos y flujos, CSV, servicios web, MySQLi y PDO, consultas preparadas, XAMPP, DAO y cursos.
fuente: 3-PHP-MySQL.pdf
---

# PHP y MySQL: resumen

La unidad aborda cómo conservar datos en el servidor mediante **archivos** y **SGBD** con PHP ([objetivos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#objetivos-y-fuentes), [p. 4](3-PHP-MySQL.pdf#page=4)). Elegir entre ambos atiende a **funcionalidad, capacidad, rendimiento y seguridad**, sin asumir que toda consulta SQL supere siempre a cualquier lectura de archivo ([persistencia](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#persistencia-archivos-o-sgbd)).

| Criterio | Archivos planos | SGBD |
|---|---|---|
| Organización y búsqueda | Líneas interpretadas en PHP; suele requerir recorrido | Tablas y consultas gestionadas por el SGBD |
| Volumen y acceso | Lento al crecer; acceso secuencial salvo puntero | Acceso aleatorio rápido en grandes volúmenes |
| Simultaneidad y permisos | Cuellos de botella y permisos poco granulares | Accesos concurrentes y sistema de privilegios |

## Archivos, modos de apertura y flujos

El ciclo básico es **abrir, operar y cerrar** ([apertura](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#apertura-de-archivos-y-rutas), [p. 11](3-PHP-MySQL.pdf#page=11)). `fopen()` devuelve un manejador o `false` con `E_WARNING` si falla (no lanza excepción por sí solo; debe comprobarse). `$_SERVER['DOCUMENT_ROOT']` entrega la raíz física pública del servidor web, no una URL HTTP.

| Modo | Operación | Si existe | Si no existe |
|---|---|---|---|
| `r` / `r+` | Lectura / L+E | Conserva contenido, puntero al inicio | Falla |
| `w` / `w+` | Escritura / L+E | Trunca el contenido previo | Intenta crear |
| `x` / `x+` | Creación exclusiva (escritura / L+E) | Falla | Intenta crear |
| `a` / `a+` | Añadir al final / leer y añadir | Conserva contenido, escribe al final | Intenta crear |

Pueden combinarse con **`b`** (binario) o **`t`** (texto en Windows). Erratas de pp. 14–18: `x` es creación exclusiva para escritura (no solo lectura), `ab` añade en binario sin lectura (`+`), y `rt+` exige existencia previa ([modos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#modos-de-apertura)).

Los **flujos (`stream`)** unifican archivos, red, memoria y consola: `php://input` (cuerpo HTTP), `php://output` (respuesta HTTP), `php://stdin`, `php://stdout`, `php://stderr`, `php://memory` y `php://temp` ([flujos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#flujos-y-destinos-especiales), [p. 19](3-PHP-MySQL.pdf#page=19)).

| Función | Comportamiento y distinción esencial |
|---|---|
| `fread()` / `fgets()` / `fgetc()` | Leen bytes, una línea (hasta `\n`, EOF o límite) o un carácter |
| `fwrite()` (`fputs()`) / `fclose()` | Escriben bytes en el flujo y cierran el manejador devolviendo booleano |
| `file_get_contents()` / `file_put_contents()` | Abren, leen o escriben todo y cierran (no protegen concurrencia) |
| `readfile()` / `file()` | `readfile()` escribe directo a salida; `file()` devuelve array de líneas |
| `rewind()` / `fseek()` / `ftell()` / `unlink()` | Mueven o consultan el puntero del flujo y eliminan el archivo |

Las pp. 23–24 titulan «Escritura» sobre `fread()` y las pp. 22–32 tipan erróneamente el retorno como `resource`. **`fgetss()` fue eliminada en PHP 8**; se sustituye por `strip_tags()` ([funciones](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#funciones-que-conviene-distinguir), [p. 39](3-PHP-MySQL.pdf#page=39)).

## CSV, concurrencia y servicios web

`fgetcsv()` analiza filas respetando comillas y delimitadores (`;`), mientras **`fputcsv()` escribe** filas (pese al texto repetido de lectura en p. 40). El scraper 031 activa `declare(strict_types=1)` (sin validar por sí solo HTML ni parámetros HTTP), descarga con contexto HTTP, extrae datos mediante `DOMDocument` y `DOMXPath`, crea objetos `Corredor` y exporta por `php://output` con marca BOM UTF-8 (`EF BB BF`) ([CSV](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#csv-y-scraper-de-la-vuelta), [p. 42](3-PHP-MySQL.pdf#page=42)).

Leer-concatenar-reescribir sufre condiciones de carrera. **`flock()`** (`LOCK_SH`, `LOCK_EX`, `LOCK_UN`, `LOCK_NB`) debe proteger todo el ciclo completo, no solo `fwrite()` ([concurrencia](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#problemas-de-archivos-y-concurrencia), [p. 51](3-PHP-MySQL.pdf#page=51)). Los servicios web (100–103) descargan texto con `file_get_contents()` y lo interpretan con `json_decode()`, `SimpleXMLElement` o `unserialize()` (tras recibir cadena, no siempre array asociativo) ([servicios web](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#servicios-web-json-xml-y-php-serializado), [p. 56](3-PHP-MySQL.pdf#page=56)).

## MySQLi, consultas preparadas y PDO

El navegador nunca consulta SQL directamente: el servidor web delega en PHP y este consulta a MySQL/MariaDB ([arquitectura](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#camino-de-una-peticion-con-base-de-datos)).

![Secuencia numerada de mensajes entre navegador, servidor web, motor PHP y servidor MySQL.](figuras/pagina-068-procesos-php-mysql.png)

*Figura original ([p. 68](3-PHP-MySQL.pdf#page=68)): recorrido de seis pasos entre navegador, servidor web, PHP y MySQL.*

Con **MySQLi**, `mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT)` activa `mysqli_sql_exception`. `$db->query()` devuelve **`mysqli_result`** (no `mysql_result`, p. 78) en `SELECT`. Hay que distinguir **`num_rows`** (filas devueltas) de **`affected_rows`** (modificadas), datos (`UPDATE`, `DELETE`) de estructura (`ALTER`, `DROP`), y recordar que `fetch_assoc()` avanza el cursor: tras comprobar una fila hace falta `data_seek(0)` o usar `num_rows` ([consultar](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#consultar-y-recorrer), [p. 91](3-PHP-MySQL.pdf#page=91)).

Las **consultas preparadas** (`prepare()`, `bind_param('s|i|d|b', ...)`, `execute()`) previenen la inyección SQL parametrizando solo **valores** con `?`, nunca tablas ni columnas. Tres columnas (`dni`, `nombre`, `apellidos`) requieren `'sss'` (errata `'ssss'` en p. 93). Los resultados se leen con `get_result()` o `bind_result()` ([preparadas](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#consultas-preparadas-y-parametros)).

| Aspecto | MySQLi | PDO |
|---|---|---|
| Gestores | Solo MySQL / MariaDB | Varios SGBD con drivers (`pdo_mysql`, `pdo_sqlite`, etc.) |
| Estilo | Orientado a objetos y procedimental | Exclusivamente orientado a objetos |
| Marcadores | Posicionales (`?`) | Posicionales (`?`) y con nombre (`:nombre`) |
| Portabilidad | Ligada a MySQL | Abstrae la API, **no reescribe el dialecto SQL** |

![Comparación original de PDO y MySQLi: gestores, orientación, consultas preparadas, parámetros con nombre y portabilidad.](figuras/pagina-104-pdo-mysqli.png)

*Figura original ([p. 104](3-PHP-MySQL.pdf#page=104)): comparativa PDO y MySQLi (en p. 100, tras `prepare()` va `execute()`, no `$stmt->exec()`).*

## XAMPP, permisos, DAO y gestión de cursos

En XAMPP (`cursoPHP.html`, frente a `CursoPHP.html` en p. 120), se distingue `SOURCE` (cliente SQL) de `<` (shell), y permisos sobre `agenda.*` frente a privilegios globales en phpMyAdmin ([permisos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#creacion-de-bases-usuarios-permisos-y-tablas), [p. 124](3-PHP-MySQL.pdf#page=124)). En `persona`, `id` es `INT AUTO_INCREMENT` (pese a p. 75). Los ejercicios 200–290 incluyen borrado en dos fases por `nombre` (250) y alteraciones que destruyen precondiciones de scripts previos ([recorrido 200–290](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#recorrido-de-ejercicios-200-a-290)).

En **295 (`AgendaDAO`)**, el esquema amplía `persona` con `dni UNIQUE`, pero el PHP omite la clase `Persona` del UML, mezcla HTML en métodos, comprueba `$agenda instanceof Agenda` en `finally` (en vez de `AgendaDAO`) e interpreta `affected_rows === 0` tras `UPDATE` como inexistencia ([AgendaDAO](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#diferencias-entre-el-diseno-y-la-implementacion-entregada)). En **300 (`GestionCursos`)**, una relación **N:M** une `estudiantes`, `cursos` e `inscripciones` (6 filas en el `JOIN` inicial), pero el PHP omite modificar inscripción y clases entidad del UML, faltan `UNIQUE(id_estudiante, id_curso)` y `ON DELETE CASCADE`, conecta como `root` sin clave y la diapositiva 198 concede `GRANT ... ON agenda.*` en lugar de `gestion_cursos.*` ([cursos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#crud-y-correspondencia-con-el-codigo)).

## Continuar el estudio

- [Apuntes completos de la unidad](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql)
- [Claves de examen y errores frecuentes](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql&vista=examen)
- Cuestionarios: [Fácil](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-php-mysql--facil) · [Medio](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-php-mysql--medio) · [Difícil](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-php-mysql--dificil)
- [PDF original (214 páginas)](3-PHP-MySQL.pdf)
