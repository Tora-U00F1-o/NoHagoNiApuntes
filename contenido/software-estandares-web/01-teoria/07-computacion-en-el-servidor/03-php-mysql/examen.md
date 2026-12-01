---
asignatura: Software y Estándares para la Web
titulo: PHP y MySQL — claves de examen
resumen: Distinciones, reglas de archivos, streams, SQL, MySQLi/PDO, consultas preparadas, errores frecuentes y discrepancias de PHP y MySQL.
fuente: 3-PHP-MySQL.pdf
---

# PHP y MySQL: claves de examen

Guía operativa centrada en distinciones, reglas, interpretación de trazas y límites documentales de los [apuntes completos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql) y del [PDF original](3-PHP-MySQL.pdf).

## Persistencia, apertura de archivos, modos y streams

[Apartado: archivos o SGBD](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#persistencia-archivos-o-sgbd) · [Apartado: modos de apertura](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#modos-de-apertura) · [Apartado: flujos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#flujos-y-destinos-especiales)

- **Qué saber:** El ciclo en archivos es abrir, operar y cerrar. Los streams unifican origen/destino: `php://input` (cuerpo HTTP), `php://output` (respuesta HTTP, no crea archivo `output` en disco), `php://stdin`, `php://stdout`, `php://stderr`, `php://memory` y `php://temp`. `$_SERVER['DOCUMENT_ROOT']` da la raíz física del servidor web, no una URL HTTP.
- **Qué distinguir:**
  - Familias de modo en `fopen`: `r`/`r+` (exigen que exista, conservan contenido), `w`/`w+` (truncan e intentan crear), `x`/`x+` (creación exclusiva: fallan si ya existe) y `a`/`a+` (añaden al final sin truncar e intentan crear). El `+` añade la operación complementaria; `b` indica binario y `t` texto en Windows.
  - `file_get_contents()` (devuelve el contenido en una cadena), `readfile()` (lee y envía directamente a la salida sin devolver cadena de texto) y `file()` (devuelve un array de líneas).
  - `fread($h, $n)` (hasta `$n` bytes), `fgets($h, $n)` (hasta salto de línea, EOF o `$n - 1` bytes) y `fgetc($h)` (un carácter).
- **Qué regla aplicar:** `fopen()` devuelve `false` y emite `E_WARNING` si falla, **no lanza una excepción automáticamente** dentro de `try/catch`; el código debe comprobar `$archivo === false` y lanzar `throw new Exception(...)` explícitamente.
- **Error frecuente y motivo:** Suponer que «si no existe se crea» vale para todo `fopen()` (falso en `r`/`r+`/`rt+`), o leer primero con `feof()` asumiendo que la siguiente llamada a `fgets()` devolverá datos válidos (debe comprobarse `($linea = fgets($archivo)) !== false`).
- **Qué no está demostrado / erratas:** En pp. 14–18 el PDF llama «solo lectura» a `x`, describe `ab` como lectura/escritura y afirma que `rt+` crea el archivo si falta. Además, `fgetss()` quedó obsoleta en PHP 7.3 y eliminada en PHP 8 (p. 39 propone `strip_tags()`).

## CSV, scraper 031, concurrencia y servicios web

[Apartado: CSV](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#csv-como-formato-de-registros) · [Apartado: scraper 031](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#del-html-remoto-a-objetos-y-filas-csv) · [Apartado: concurrencia](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#problemas-de-archivos-y-concurrencia) · [Apartado: servicios web](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#servicios-web-json-xml-y-php-serializado)

- **Qué saber:** CSV requiere `fgetcsv()` y `fputcsv()` para gestionar comillas y separadores internos (no basta dividir por coma). En `flock()`: `LOCK_SH` (lectura compartida), `LOCK_EX` (escritura exclusiva), `LOCK_UN` (liberar) y `LOCK_NB` (sin bloqueo). Para servicios web descargados con `file_get_contents()`: `json_decode()` (JSON), `new SimpleXMLElement()` (XML) y `unserialize()` (PHP serializado).
- **Qué regla aplicar:** `flock()` debe proteger **todo el ciclo** leer-modificar-escribir; bloquear solo el último `fwrite()` o usar `file_get_contents()` + `file_put_contents()` no evita condiciones de carrera entre peticiones concurrentes.
- **Cómo interpretar el scraper `031-Scraper-Vuelta.php`:** Empieza con `declare(strict_types=1);` (exige tipos estrictos en llamadas, pero **no** valida el HTML externo ni convierte parámetros HTTP en entero por sí solo). Valida `etapa` entre 1 y 21 (por defecto 1), descarga con contexto HTTP (`User-Agent` y timeout), analiza con `DOMDocument` y `DOMXPath`, omite filas con menos de 9 `<td>`, construye `Corredor` y, al exportar, envía cabeceras antes que HTML, abre `php://output` y escribe la marca **BOM UTF-8 (`EF BB BF`)** seguida de cabeceras y filas con delimitador `;`.
- **Error frecuente y motivo:** Pensar que el acceso aleatorio a archivos es imposible pese a existir `fseek()`/`rewind()`/`ftell()`, o asumir que `unserialize()` devuelve siempre un array asociativo tras recibir «directamente» un objeto PHP.
- **Qué no está demostrado / erratas:** La p. 40 repite texto de lectura bajo `fputcsv()`; la p. 56 omite que primero se descarga una cadena de bytes antes de `unserialize()`. Las capturas de la Vuelta, meteorología y Flickr no prueban que las URLs o HTML externos sigan vigentes.

## MySQLi, SQL, consultas preparadas y PDO

[Apartado: MySQLi](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#mysqli-conexion-seleccion-y-errores) · [Apartado: consultar y recorrer](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#consultar-y-recorrer) · [Apartado: preparadas](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#consultas-preparadas-y-parametros) · [Apartado: PDO](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#pdo-y-comparacion-con-mysqli)

- **Qué saber:** En el recorrido de petición (p. 68), el navegador pide al servidor web, este invoca a PHP, PHP consulta a MySQL y devuelve HTML al navegador. `mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT)` habilita `mysqli_sql_exception`. En consultas preparadas, `prepare()` compila la plantilla con `?`, `bind_param('sidb', ...)` enlaza cadena, entero, double y BLOB, y `execute()` envía los valores.
- **Qué distinguir:**
  - `bind_param()` (enlaza variables de **entrada** a `?`), `bind_result()` (enlaza **columnas de salida** a variables) y `get_result()` (devuelve un `mysqli_result` para recorrer con `fetch_assoc()`).
  - `num_rows` (filas obtenidas por un `SELECT`, donde `0` filas puede ser consulta válida sin coincidencias) frente a `affected_rows` (filas modificadas por `INSERT`, `UPDATE` o `DELETE`).
  - Sentencias de datos (`UPDATE`, `DELETE`) frente a sentencias de estructura (`ALTER TABLE`, `DROP TABLE`).
  - **MySQLi** (solo MySQL/MariaDB, interfaz dual objetos/procedimental, marcadores `?`) frente a **PDO** (solo objetos, múltiples SGBD mediante drivers como `pdo_mysql`/`pdo_sqlite`, marcadores `?` y `:nombre`).
- **Qué regla aplicar:**
  - Los marcadores `?` o `:nombre` solo sustituyen **valores**; nunca representan nombres de tablas, columnas ni sentencias enteras.
  - Cada llamada a `fetch_assoc()` / `fetch_array()` **avanza el cursor**. Si se llama una vez antes del bucle para comprobar datos, hay que invocar **`data_seek(0)`** (o evitar ese consumo comprobando `num_rows` como hace el ejercicio 240).
  - En PDO con `?`, `execute([...])` exige orden posicional exacto; **PDO abstrae la interfaz, no reescribe SQL** ni simula capacidades ausentes del gestor.
- **Error frecuente y motivo:** Confundir `bind_param` con `bind_result`, omitir `data_seek(0)` perdiendo la primera fila, o creer que usar PDO garantiza portabilidad sin revisar dialecto SQL.
- **Qué no está demostrado / erratas:** La p. 75 dice que todos los campos de `persona` son cadenas (`id` es `INT AUTO_INCREMENT`); p. 78 escribe `mysql_result` en lugar de `mysqli_result`; p. 93 escribe `ssss` cuando el `INSERT` de p. 95 tiene tres columnas (`sss`); p. 100 escribe `$stmt->exec()` en lugar de `$stmt->execute()`.

## XAMPP, permisos, recorridos 200–290, AgendaDAO 295 y Cursos 300

[Apartado: XAMPP](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#xampp-y-organizacion-local) · [Apartado: configuración y permisos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#creacion-de-bases-usuarios-permisos-y-tablas) · [Apartado: ejercicios 200–290](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#recorrido-de-ejercicios-200-a-290) · [Apartado: AgendaDAO](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#agenda-y-patron-dao) · [Apartado: Cursos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#gestion-de-cursos-y-relacion-muchos-a-muchos)

- **Qué distinguir:**
  - `SOURCE C:/.../script.sql;` (comando del **cliente SQL `mysql`**) frente a `mysql -u root -p < C:\...\script.sql` (redirección en la **shell**).
  - Permisos del script 200 (`GRANT ALL PRIVILEGES ON agenda.*`), permisos de datos del 295 (`SELECT, INSERT, UPDATE, DELETE` sobre `agenda.*`) y privilegios globales de la captura de phpMyAdmin (p. 136): **no son alcances equivalentes**.
- **Cómo interpretar los ejemplos clave:**
  - **Recorrido 200–290 y pérdida de precondiciones:** `200` conecta sin BD previa para crear `agenda`; `210` crea `persona`; `220`–`240` insertan, listan y buscan por POST; `250` realiza **borrado en dos fases por `nombre`** (primero lista coincidencias y muestra formulario con `confirmar=SI`; en la segunda petición ejecuta `DELETE FROM persona WHERE nombre = ?`, pudiendo borrar 0 a N filas). Después, `260` añade `telefono`, **`270` elimina la columna `dni`**, **`280` elimina la tabla `persona`** y **`290` elimina la base `agenda`**, rompiendo las precondiciones de scripts anteriores hasta reconstruirlas.
  - **`AgendaDAO` (`295-agenda.php`):** Usa tabla ampliada con `dni VARCHAR(20) UNIQUE`. `buscar()` y `eliminar()` filtran por `dni`; `modificar()` enlaza los campos y pone `$dni` al final para el `WHERE`; `insertar()` captura el código **1062** para avisar de DNI duplicado; `listar()` ordena por `apellidos, nombre`.
  - **`GestionCursos` (`300-Gestion-cursos.php`):** Resuelve una relación **N:M** con `estudiantes`, `cursos` e `inscripciones` (dos claves foráneas). Los datos iniciales cargan 4 estudiantes, 4 cursos y **6 inscripciones**, por lo que el `JOIN` de consulta devuelve **6 filas** (una por inscripción). Las inscripciones se insertan con `bind_param("iis", $idEst, $idCurso, $fecha)` usando `date("Y-m-d")`.
- **Error frecuente y motivo:** Creer que `CREATE TABLE IF NOT EXISTS` en 295 transforma una tabla `persona` básica ya existente en el esquema ampliado, o asumir que «Create» en CRUD significa `CREATE TABLE` en lugar de `INSERT`.
- **Qué no está demostrado / erratas y discrepancias UML-código:**
  - En **295**: el UML dibuja una clase `Persona`, pero el PHP no la define y mezcla HTML en métodos del DAO; el `finally` comprueba `$agenda instanceof Agenda` en lugar de `AgendaDAO` (no cierra); `affected_rows === 0` en `UPDATE` informa «persona inexistente» aunque puede deberse a enviar los mismos valores.
  - En **300**: el UML y la diapositiva mencionan CRUD completo de las tres entidades y «modificar inscripción», pero el PHP **no implementa modificar inscripción**, **no define las clases `Estudiante`, `Curso` e `Inscripcion`** ni métodos separados de conectar/desconectar; el SQL **carece de `UNIQUE(id_estudiante, id_curso)`** y **no declara `ON DELETE CASCADE`** en las claves foráneas; el PHP conecta como `root` sin contraseña y la diapositiva 198 concede `GRANT ... ON agenda.*` en vez de `gestion_cursos.*`.

## Resumen completo de erratas y discrepancias del PDF

[Apartado: erratas y diferencias](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#erratas-y-diferencias-entre-materiales)

| Ubicación | Qué muestra el material | Regla o hecho verificado |
|---|---|---|
| Modos, pp. 14–18 | `x` «solo lectura»; `ab` «L/E»; `rt+` «crea si falta» | `x` crea para escritura; `ab` solo añade en binario; `rt+` falla si no existe |
| Lectura/escritura, pp. 22–32 | Títulos «Escritura» sobre `fread()`; retorno `resource`; fragmento incompleto | `fread()` lee y devuelve cadena/false; `fwrite()` devuelve bytes/false; `fgets()` también corta en `\n` |
| CSV, p. 40 | Texto de lectura repetido bajo `fputcsv()` | `fputcsv()` escribe una fila CSV |
| Servicios, p. 56 | Afirma recibir «directamente» un objeto PHP | Primero descarga cadena de bytes y luego aplica `unserialize()` (no siempre array asociativo) |
| Esquema y MySQLi, pp. 75–78 | `id` descrito como string; `mysql_result`; `personas` / `fetch_array()` incompleto | `id` es `INT AUTO_INCREMENT`; clase real `mysqli_result`; tabla `persona` |
| Preparadas, pp. 86 y 93–95 | Fragmento p. 86 incompleto; `ssss` citado para el ejemplo | El `INSERT` de p. 95 usa tres columnas (`dni`, `nombre`, `apellidos`) → `sss` |
| PDO, p. 100 | `$stmt->exec()` tras `prepare()` | Debe usarse `$stmt->execute()` (`PDO::exec()` es método de la conexión) |
| XAMPP, p. 120 | Diapositiva escribe `CursoPHP.html` | El archivo real entregado es `cursoPHP.html` |
| Agenda 295 | UML con `Persona`; `$agenda instanceof Agenda`; `affected_rows === 0` | No existe clase `Persona`; el objeto es `AgendaDAO`; 0 cambios no prueba inexistencia |
| Cursos 300 | Diap. 198 `GRANT ... ON agenda.*`; UML con modificar inscripción y clases entidad | La base es `gestion_cursos`; faltan modificar inscripción, clases entidad, `UNIQUE` y `CASCADE` |

## Cómo afrontar afirmaciones combinadas y código

- En preguntas con afirmaciones **I, II, III y IV**, evalúa cada una de forma independiente atendiendo a cuantificadores («siempre», «solo», «exige») y a si describe una **regla válida del lenguaje** o una **errata/limitación documentada**.
- Distingue las opciones de conjunto y conteo: **«Todas son correctas»** exige 4 verdaderas; **«Todas son falsas»** exige 0 verdaderas; **«Alguna es incorrecta»** abarca 1, 2, 3 o 4 falsas; **«Exactamente una es incorrecta»** exige 3 verdaderas y 1 falsa.
- En trazas PHP/SQL, verifica primero precondiciones (base/tabla/columnas tras `270`–`290`), modo de apertura de `fopen`, estado del cursor tras `fetch_assoc()`, correspondencia entre marcadores `?` y cadena de tipos, y diferencias reales entre UML y código entregado.

## Autoevaluación

- [Cuestionario fácil (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-php-mysql--facil)
- [Cuestionario medio (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-php-mysql--medio)
- [Cuestionario difícil (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-php-mysql--dificil)
