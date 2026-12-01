---
asignatura: Software y Estándares para la Web
titulo: PHP y MySQL
resumen: Persistencia con archivos y flujos, CSV, servicios web, MySQLi y PDO, consultas preparadas, XAMPP, una agenda con DAO y una aplicación de gestión de cursos.
fuente: 3-PHP-MySQL.pdf
---

# PHP y MySQL

## Contenido

- [Objetivos y fuentes](#objetivos-y-fuentes)
- [Persistencia: archivos o SGBD](#persistencia-archivos-o-sgbd)
- [Apertura de archivos y rutas](#apertura-de-archivos-y-rutas)
- [Flujos y destinos especiales](#flujos-y-destinos-especiales)
- [Lectura, escritura y cierre](#lectura-escritura-y-cierre)
- [Operaciones completas y funciones auxiliares](#operaciones-completas-y-funciones-auxiliares)
- [CSV y scraper de la Vuelta](#csv-y-scraper-de-la-vuelta)
- [Problemas de archivos y concurrencia](#problemas-de-archivos-y-concurrencia)
- [Servicios web: JSON, XML y PHP serializado](#servicios-web-json-xml-y-php-serializado)
- [MySQL, MariaDB y arquitectura](#mysql-mariadb-y-arquitectura)
- [MySQLi: conexión, selección y errores](#mysqli-conexion-seleccion-y-errores)
- [SQL y conjuntos de resultados](#sql-y-conjuntos-de-resultados)
- [Consultas preparadas y parámetros](#consultas-preparadas-y-parametros)
- [Buscar, insertar y liberar recursos](#buscar-insertar-y-liberar-recursos)
- [PDO y comparación con MySQLi](#pdo-y-comparacion-con-mysqli)
- [XAMPP y organización local](#xampp-y-organizacion-local)
- [Creación de bases, usuarios, permisos y tablas](#creacion-de-bases-usuarios-permisos-y-tablas)
- [Recorrido de ejercicios 200 a 290](#recorrido-de-ejercicios-200-a-290)
- [Agenda y patrón DAO](#agenda-y-patron-dao)
- [Gestión de cursos y relación muchos a muchos](#gestion-de-cursos-y-relacion-muchos-a-muchos)
- [CRUD y correspondencia con el código](#crud-y-correspondencia-con-el-codigo)
- [Ejercicios de razonamiento y repaso](#ejercicios-de-razonamiento-y-repaso)
- [Erratas y diferencias entre materiales](#erratas-y-diferencias-entre-materiales)
- [Bibliografía y cobertura](#bibliografia-y-cobertura)

## Objetivos y fuentes

Una aplicación necesita conservar información además de calcular respuestas. Este tema desarrolla dos soluciones: **archivos** y **sistemas de gestión de bases de datos**, con PHP como lenguaje de acceso. Su título completo en el original es «Computación en el servidor: Archivos y Sistemas de Gestión de Bases de Datos. PHP y MySQL».

Los apuntes se basan en las [214 páginas del PDF](3-PHP-MySQL.pdf), de B. Cristina Pelayo García-Bustelo y Juan Manuel Cueva Lovelle, y contrastan sus ejemplos con los [144 archivos originales compartidos](../02-lenguaje-php/ejemplos.md). Las páginas citadas son posiciones reales del PDF. No se han ejecutado programas, creado usuarios ni modificado bases de datos al preparar estos apuntes: las instrucciones de configuración del documento se explican como materia docente.

El objetivo es poder elegir entre archivo y SGBD, seguir el ciclo de un recurso, comprender consultas preparadas y sus resultados y reconocer la relación entre datos, acceso y presentación en los dos ejemplos integrados.

## Persistencia: archivos o SGBD

Incluso un blog necesita almacenar sus entradas. El PDF plantea aplicaciones con millones de registros y usuarios, y pide seleccionar el almacenamiento atendiendo a **funcionalidad, capacidad, rendimiento y seguridad**. No basta con que el programa pueda escribir datos: también debe recuperarlos y atender el tipo de uso previsto. [Páginas 4-5](3-PHP-MySQL.pdf#page=4).

En un archivo plano puede guardarse una línea por pedido. PHP permite leerlo y escribirlo con operaciones semejantes a las de otros lenguajes. En un SGBD, la información se consulta y modifica mediante las operaciones del gestor. El PDF presenta las ventajas de este último después de estudiar los límites de los archivos. [Páginas 9, 54 y 61](3-PHP-MySQL.pdf#page=54).

| Criterio del tema | Archivos planos | SGBD |
|---|---|---|
| Organización del ejemplo | Líneas o contenido que interpreta la aplicación | Tablas y operaciones del gestor |
| Búsqueda | Puede exigir recorrer y analizar contenido | Consultas expresadas al SGBD |
| Volumen y acceso | El tratamiento de archivos grandes puede resultar lento | El PDF destaca acceso más rápido y aleatorio |
| Simultaneidad | Requiere coordinar accesos; pueden aparecer cuellos de botella | El gestor admite accesos simultáneos |
| Permisos | Difícil aplicar niveles finos a datos dentro del archivo | Sistema de privilegios y permisos |

**Explicación didáctica:** el documento compara modelos de almacenamiento para aplicaciones. No demuestra que cualquier consulta sea siempre más rápida que cualquier lectura de archivo; los criterios deben relacionarse con la operación concreta.

## Apertura de archivos y rutas

El ciclo básico es **abrir, operar y cerrar**. Para leer, primero se debe conseguir acceso al archivo; para escribir, el modo elegido determina si debe existir, puede crearse o se pierde su contenido previo. [Páginas 11-18](3-PHP-MySQL.pdf#page=11).

`fopen($filename, $mode, ...)` devuelve un **manejador de archivo o flujo**, que se guarda en una variable para las operaciones posteriores. Si falla, devuelve `false` y emite una advertencia `E_WARNING`; la advertencia por sí sola no detiene la ejecución. El código debe comprobar el resultado.

`$_SERVER['DOCUMENT_ROOT']` contiene la ruta física de la raíz pública del servidor web. El PDF muestra `C:/xampp/htdocs` en XAMPP y `/var/www/html` en Linux como ejemplos de configuración, no como rutas universales. Permite construir una ruta desde la configuración del servidor, sin confundirla con una dirección HTTP.

### Modos de apertura

| Modo | Operación | Posición o efecto inicial | Si no existe |
|---|---|---|---|
| `r` | Lectura | Principio | Falla |
| `r+` | Lectura y escritura | Principio, conserva contenido | Falla |
| `w` | Escritura | Trunca el contenido previo | Intenta crear |
| `w+` | Lectura y escritura | Trunca el contenido previo | Intenta crear |
| `x` | Creación exclusiva y escritura | Falla si el archivo ya existe | Intenta crear |
| `x+` | Creación exclusiva, lectura y escritura | Falla si ya existe | Intenta crear |
| `a` | Escritura para añadir | Escribe al final, conserva lo anterior | Intenta crear |
| `a+` | Lectura y escritura para añadir | Añade sin truncar | Intenta crear |

Se pueden combinar con **`b`**, modo binario, y **`t`**, modo de texto que el documento relaciona con Windows. La tabla precisa la página 14: esta denomina a `x` «creación y solo lectura», pero el modo de creación exclusiva corresponde a **escritura**.

::: aviso Comentarios que no coinciden con el modo
Las páginas 16 y 18 describen `ab` como lectura/escritura, pero no lleva `+`: abre para añadir en binario. También dicen que `rt+` crea el archivo si no existe; la familia `r` exige que exista. No se copian esos comentarios como reglas de apertura. La afirmación «si no existe se crea» depende del modo, no de `fopen()` en general.
:::

Los argumentos opcionales permiten buscar mediante `include_path` y aportar un **contexto**. Un nombre con prefijo de protocolo puede referirse a un recurso remoto o a un flujo, no necesariamente a un archivo del disco. La configuración, el protocolo y los permisos condicionan el acceso.

## Flujos y destinos especiales

Un **stream o flujo** ofrece una forma uniforme de tratar orígenes y destinos: archivo local, recurso remoto, red, memoria y entrada/salida. Las mismas funciones de apertura, lectura, escritura y cierre pueden operar sobre estos recursos según sus capacidades. [Páginas 17-20](3-PHP-MySQL.pdf#page=17).

![Tabla original de streams especiales para cuerpo HTTP, respuesta, consola y almacenamiento temporal.](figuras/pagina-019-flujos-especiales.png)

**Figura original, [página 19](3-PHP-MySQL.pdf#page=19).** Se conserva la tabla visual y se desarrolla su contenido a continuación para poder estudiarlo sin depender de la imagen.

| Flujo | Finalidad de la tabla |
|---|---|
| `php://input` | Leer el cuerpo de una petición HTTP |
| `php://output` | Escribir en la respuesta HTTP |
| `php://stdin` | Leer de la entrada estándar de consola |
| `php://stdout` | Escribir en la salida estándar |
| `php://stderr` | Escribir mensajes en la salida de errores |
| `php://memory` | Mantener datos temporalmente en memoria |
| `php://temp` | Mantener datos en memoria o en un archivo temporal |

```php title="Salida mediante stream" origen="adaptación de la página 20"
$fp = fopen('php://output', 'w');
fwrite($fp, '<p>Hola a todos</p>');
fclose($fp);
```

Para el texto del ejemplo, produce una salida equivalente a `echo '<p>Hola a todos</p>';` o `print '<p>Hola a todos</p>';`. No está creando un archivo llamado `output` en el directorio: escribe en el flujo de salida de la respuesta.

## Lectura, escritura y cierre

### Leer bytes y líneas

**`fread($handle, $length)`** lee hasta un número de bytes desde la posición del flujo. La lectura puede terminar por alcanzar ese límite o el final. El ejemplo usa `filesize()` para pedir el tamaño completo de un archivo local. Las páginas 23 y 24 están tituladas «Escritura», aunque su código usa `fread()` y realiza una **lectura**. [Páginas 22-24](3-PHP-MySQL.pdf#page=22).

**`fgets($handle, $length)`** obtiene una línea, con límite opcional. Hay que considerar el salto de línea, el final o el límite de `length - 1` bytes. La enumeración de la página 25 omite el salto de línea, aunque lo denomina lectura de una línea. [Páginas 25-26](3-PHP-MySQL.pdf#page=25).

```php title="Leer texto comprobando cada lectura" origen="adaptación didáctica del ejercicio 011"
$archivo = fopen('011-prueba.txt', 'r');
if ($archivo === false) {
    throw new Exception('No se pudo abrir el archivo.');
}
while (($linea = fgets($archivo)) !== false) {
    echo '<p>' . htmlspecialchars($linea) . '</p>';
}
fclose($archivo);
```

El bucle usa el resultado de la lectura; evita asumir que una comprobación previa con `feof()` garantiza que la siguiente lectura devuelve una línea. `htmlspecialchars()` se usa aquí para mostrar el texto como contenido, siguiendo el tratamiento de salida que también aparece en los ejemplos del PDF. El [original 011](../02-lenguaje-php/Ejercicios-PHP/SEW/011-CodigoPHP.php) se mantiene separado y sin cambios.

### Escribir y cerrar

**`fwrite()`** escribe una cadena en el flujo; **`fputs()` es un alias**. Su argumento opcional de longitud limita los bytes escritos. El resultado representa bytes escritos o fallo, por lo que las firmas que lo etiquetan como `resource` en las diapositivas no deben usarse como tipos de retorno fiables. **`fclose()`** cierra el manejador y devuelve un booleano de resultado. [Páginas 28-32](3-PHP-MySQL.pdf#page=28).

```php title="Añadir texto y cerrar" origen="adaptación de las páginas 29 y 32"
$archivo = fopen('prueba.txt', 'at');
if ($archivo === false) {
    throw new Exception('No se pudo abrir el archivo.');
}
fwrite($archivo, "texto a añadir\n");
fclose($archivo);
```

La adaptación corrige comillas y paréntesis y declara el texto que falta en uno de los fragmentos. **Explicación didáctica:** un `try/catch` no transforma automáticamente toda advertencia de `fopen()` en excepción. El ejemplo de la página 24 comprueba `false` y hace `throw new Exception(...)` explícitamente. Hay que distinguir diagnóstico de la función y control de flujo de la aplicación.

## Operaciones completas y funciones auxiliares

### Leer o escribir de una vez

**`file_get_contents()`** lee contenido y devuelve una cadena, con opciones de contexto, desplazamiento y longitud máxima. Reúne apertura, lectura y cierre y se utiliza también con URLs. **`file_put_contents()`** escribe datos y reúne apertura, escritura y cierre. [Páginas 34-37](3-PHP-MySQL.pdf#page=34).

El ejemplo carga `personas.txt` en `$actual`, concatena una nueva línea y escribe de nuevo el contenido completo. **Explicación didáctica:** leer-concatenar-reescribir conserva lo leído en una ejecución aislada; no garantiza por sí solo que dos peticiones simultáneas no sobrescriban sus cambios.

La página 35 explica **`mixed`** como aceptación de valores heterogéneos y advierte que reduce la precisión de las declaraciones de tipos. Que un parámetro se describa como `mixed` no demuestra que la operación concreta tenga un uso significativo para cualquier objeto o recurso imaginable. La página 34 menciona mapeado y mejora de rendimiento: se conserva como descripción del documento, sin convertirlo en garantía universal.

### Funciones que conviene distinguir

| Función | Resultado o efecto |
|---|---|
| `file_get_contents()` | Obtiene contenido en una cadena para procesarlo |
| `readfile()` | Lee el archivo y lo escribe en la salida; no equivale a devolver su contenido como cadena |
| `file()` | Devuelve un array con las líneas |
| `fgetc()` | Obtiene un carácter desde el flujo |
| `file_exists()` | Comprueba existencia |
| `filesize()` | Tamaño en bytes |
| `unlink()` | Elimina el archivo; puede fallar por inexistencia o permisos |
| `rewind()` | Restablece el puntero al comienzo |
| `fseek()` | Cambia la posición del puntero; el documento ejemplifica desplazamientos desde el inicio |
| `ftell()` | Informa de la posición actual |

Estas funciones se reúnen en las [páginas 48-50](3-PHP-MySQL.pdf#page=48). El [ejercicio 012](../02-lenguaje-php/Ejercicios-PHP/SEW/012-CodigoPHP.php) demuestra `readfile()` con HTML; los ejercicios [013-JSON](../02-lenguaje-php/Ejercicios-PHP/SEW/013-CodigoPHP.php) y [014-XML](../02-lenguaje-php/Ejercicios-PHP/SEW/014-CodigoPHP.php) combinan lectura y análisis de datos locales.

La [página 39](3-PHP-MySQL.pdf#page=39) indica expresamente que **`fgetss()`** quedó obsoleta en PHP 7.3 y fue eliminada en PHP 8. Su finalidad era leer una línea eliminando etiquetas PHP y HTML; propone `strip_tags()` para quitar etiquetas de una cadena. Se conserva como información de migración del material y no se usa `fgetss()` en los ejemplos adaptados.

## CSV y scraper de la Vuelta

### CSV como formato de registros

CSV representa campos separados por un carácter, que puede ser coma o, como en el ejemplo, **`;`**. `fgetcsv()` lee y analiza una línea en campos; `fputcsv()` escribe una fila a partir de sus valores. El formato debe tratar comillas y separadores contenidos en los datos: una línea no debe analizarse simplemente separándola por cada coma. [Páginas 40-41](3-PHP-MySQL.pdf#page=40).

La clasificación de `etapa7.csv` tiene ocho columnas: **Puesto, Corredor, Dorsal, Equipo, Tiempo, Diferencia, Bonificacion y Penalizacion**. La página 40 repite bajo `fputcsv()` una descripción propia de lectura; su efecto es **escritura**.

### Del HTML remoto a objetos y filas CSV

El [scraper 031 original](../02-lenguaje-php/Ejercicios-PHP/SEW/031-Scraper-Vuelta.php) combina clases, lectura remota, DOM, XPath y exportación. La **clase `Corredor`** guarda los ocho valores y `toArray()` los prepara para el CSV. La **clase `ScraperVuelta`** descarga HTML, busca filas, crea objetos, muestra hasta 15 corredores por defecto y permite exportar la clasificación. [Páginas 42-47](3-PHP-MySQL.pdf#page=42).

![Interfaz original del scraper con selección de etapa, clasificación y enlace de descarga CSV.](figuras/pagina-042-scraper-vuelta.png)

**Figura original, [página 42](3-PHP-MySQL.pdf#page=42).** Es una ejecución capturada por el profesor. No demuestra que el sitio externo conserve su estructura o que una ejecución futura produzca los mismos datos.

::: proceso
Número de etapa → Descarga de HTML → DOMDocument → DOMXPath → Objetos Corredor → Vista o CSV
:::

El código aportado valida `etapa` como entero entre 1 y 21 y usa 1 como alternativa. Construye la URL y configura un contexto HTTP con `User-Agent` y tiempo de espera. Si la descarga falla, lanza una excepción. `DOMDocument::loadHTML()` construye el árbol y `DOMXPath` busca `//tr[contains(@class,'rankingTables__row')]`.

Dentro de cada fila, obtiene `./td` y un descendiente con la clase del nombre del corredor. El archivo omite filas con menos de nueve celdas, extrae el puesto de la primera y otros campos de posiciones posteriores; `trim()` y `preg_replace('/\s+/', ' ', ...)` normalizan el texto. **Explicación didáctica:** el selector y los índices dependen del HTML del proveedor. Descargar correctamente no basta para garantizar que se encuentren corredores.

### Exportar como respuesta HTTP

La descarga se decide antes de emitir HTML. Envía `Content-Type: text/csv; charset=UTF-8` y `Content-Disposition: attachment; filename="..."`, abre **`php://output`**, escribe la marca BOM UTF-8 `EF BB BF`, la fila de títulos y cada `toArray()` con `fputcsv(..., ';')`. Cierra el flujo y termina esa respuesta. El documento explica el BOM por el reconocimiento de UTF-8 en aplicaciones como Excel.

`declare(strict_types=1);` aparece al comienzo del script. **Aclaración didáctica:** activa el modo estricto correspondiente a las declaraciones de tipos, pero no valida el HTML externo ni convierte un parámetro HTTP en entero por sí solo. El programa hace una validación de entrada adicional.

## Problemas de archivos y concurrencia

El profesor destaca lentitud con archivos grandes, dificultad de búsqueda, acceso secuencial, cuellos de botella con accesos simultáneos y problemas de permisos y seguridad. La afirmación de que el acceso aleatorio implica cargar todo el archivo describe el enfoque de procesamiento plano estudiado; no anula la existencia de `fseek()` que el mismo tema presenta. [Página 54](3-PHP-MySQL.pdf#page=54).

Para coordinar el acceso, **`flock()`** establece bloqueos después de abrir. La [página 51](3-PHP-MySQL.pdf#page=51) enumera:

| Constante | Significado |
|---|---|
| `LOCK_SH` | Bloqueo compartido, asociado a lectura |
| `LOCK_EX` | Bloqueo exclusivo, asociado a escritura |
| `LOCK_UN` | Liberación del bloqueo |
| `LOCK_NB` | Solicitud sin espera bloqueante al intentar obtenerlo |

**Explicación didáctica:** coordinar una modificación exige proteger la operación relevante completa, no solo el último `fwrite()`. Si dos ejecuciones leen antes de bloquear, pueden calcular resultados a partir de una versión antigua del archivo. Esa dificultad ayuda a entender por qué el documento introduce a continuación los SGBD.

## Servicios web: JSON, XML y PHP serializado

Con `file_get_contents($url)` PHP obtiene la representación que devuelve otro servidor. Después necesita interpretarla según el formato. [Páginas 56-57](3-PHP-MySQL.pdf#page=56).

| Representación | Conversión del material | Ejemplos originales |
|---|---|---|
| JSON | `json_decode($datos)` | [100 meteorología](../02-lenguaje-php/Ejercicios-PHP/SEW/100-CodigoPHP.php) y [103 Flickr](../02-lenguaje-php/Ejercicios-PHP/SEW/103-CodigoPHP.php) |
| XML | `new SimpleXMLElement($datos)` | [101 meteorología](../02-lenguaje-php/Ejercicios-PHP/SEW/101-CodigoPHP.php) |
| PHP serializado | `unserialize($datos)` | [102 Flickr](../02-lenguaje-php/Ejercicios-PHP/SEW/102-CodigoPHP.php) |

**Precisión sobre la página 56:** el texto dice que se recibe «directamente» un objeto PHP, pero la propia secuencia comienza con una cadena descargada que se deserializa. El resultado de `unserialize()` depende de lo serializado; no es siempre un array asociativo. No debe aplicarse indiscriminadamente a contenido externo desconocido: aquí se describe una representación concreta del ejercicio original.

Las URLs, claves de ejemplo, formatos y condiciones de los servicios pertenecen al material aportado. No se han hecho llamadas a esos proveedores ni se afirma que el código remoto siga funcionando sin configuración. El concepto evaluable es la distinción **descargar, interpretar y recorrer**, no la memorización de una respuesta meteorológica concreta.

## MySQL, MariaDB y arquitectura

El PDF presenta **MySQL** como SGBD relacional, desarrollado en C/C++, con una historia asociada a MySQL AB, Sun Microsystems y Oracle y un modelo de licencia dual GPL/comercial. Presenta **MariaDB** como derivación impulsada por Michael «Monty» Widenius y vinculada a la Fundación MariaDB. [Páginas 62-64](3-PHP-MySQL.pdf#page=62).

Las listas de empresas usuarias, la motivación atribuida a la adquisición de MySQL, las afirmaciones generales de compatibilidad y las versiones «MySQL 26.10.0.1» y «MariaDB 13.1.2» se conservan como afirmaciones del PDF, **sin verificación externa ni garantía de versiones o compatibilidad actuales**. La clasificación de DB-Engines de la página 64 es una captura, no una comparación experimental del tema.

### Camino de una petición con base de datos

![Servidor PHP que produce HTML y se comunica con un repositorio MySQL durante el procesamiento.](figuras/pagina-067-arquitectura-php-mysql.png)

**Figura original, [página 67](3-PHP-MySQL.pdf#page=67).** Amplía el servidor dinámico del primer tema: el intérprete puede consultar al SGBD antes de devolver el resultado. La figura no sitúa al navegador ejecutando consultas directamente.

![Secuencia numerada de mensajes entre navegador, servidor web, motor PHP y servidor MySQL.](figuras/pagina-068-procesos-php-mysql.png)

**Figura original, [página 68](3-PHP-MySQL.pdf#page=68).** Las seis flechas siguen este recorrido: navegador a servidor web, servidor web a PHP, PHP a MySQL, resultado de MySQL a PHP, resultado de PHP al servidor web y respuesta al navegador. El esquema diferencia la petición HTTP de la consulta al gestor.

## MySQLi: conexión, selección y errores

**MySQLi**, MySQL Improved, ofrece interfaz procedimental y orientada a objetos. El PDF enumera consultas preparadas, múltiples sentencias, transacciones y opciones de depuración; también menciona soporte empotrado como característica de su listado, sin desarrollar una configuración de ese tipo. [Página 70](3-PHP-MySQL.pdf#page=70).

Una instancia de **`mysqli`** representa una conexión. Puede recibir host, usuario, contraseña y base de datos. Otra posibilidad es conectar primero al servidor y elegir después con **`select_db()`**. Las páginas 72-73 comparan comprobar `connect_errno` y `connect_error` con usar excepciones.

```php title="Conectar con control de errores" origen="adaptación de las páginas 72-73 y del ejercicio 200"
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
$db = null;
try {
    $db = new mysqli('localhost', 'DBUSERSEW', 'DBPSWDSEW', 'agenda');
    $db->set_charset('utf8mb4');
    echo '<p>Conexión establecida</p>';
} catch (mysqli_sql_exception $e) {
    echo '<p>Error MySQL: ' . htmlspecialchars($e->getMessage()) . '</p>';
} finally {
    if ($db instanceof mysqli) {
        $db->close();
    }
}
```

Las credenciales son **valores docentes del material**, no configuración de este visor. El bloque supone que `agenda` y el usuario ya existen. El ejercicio 200 conecta sin seleccionar una base porque su finalidad es crearla; son precondiciones diferentes. La adaptación usa `utf8mb4`, presente en los scripts posteriores de la fuente.

`mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT)` establece el modo de notificación usado por los ejemplos con `try/catch`. `finally` permite cerrar la conexión cuando se haya creado, incluso tras un fallo posterior. Los mensajes de excepción mostrados forman parte de la demostración local del profesor.

## SQL y conjuntos de resultados

### Operaciones SQL citadas

| Sentencia | Finalidad |
|---|---|
| `SELECT` | Recuperar datos |
| `INSERT INTO` | Insertar filas |
| `UPDATE` | Modificar valores de filas |
| `DELETE` | Eliminar filas |
| `CREATE DATABASE`, `ALTER DATABASE` | Crear o modificar la base |
| `CREATE TABLE`, `ALTER TABLE` | Crear o modificar la estructura de una tabla |
| `DROP TABLE` | Eliminar una tabla |
| `CREATE INDEX`, `DROP INDEX` | Crear o eliminar un índice |

La lista corresponde a la [página 79](3-PHP-MySQL.pdf#page=79); los ejercicios añaden `DROP DATABASE`. **Explicación didáctica:** modificar datos con `UPDATE` y modificar estructura con `ALTER TABLE` son operaciones distintas. Lo mismo ocurre entre borrar filas con `DELETE` y eliminar una tabla con `DROP TABLE`.

### Consultar y recorrer

**`$db->query($sql)`** ejecuta una sentencia. Para un `SELECT` correcto, el resultado es un **`mysqli_result`** que permite acceder a filas; no toda sentencia SQL devuelve un conjunto de resultados. **`num_rows`** cuenta filas del resultado, mientras **`affected_rows`** informa de filas afectadas por una modificación. [Páginas 77-78 y 95](3-PHP-MySQL.pdf#page=77).

**`fetch_array()`** obtiene una fila con índices numéricos, asociativos o ambos, según el modo. **`fetch_assoc()`** devuelve una fila asociativa, con nombres de columna como claves. Cada llamada avanza la lectura: no es una consulta que pueda repetirse sin efecto sobre el cursor.

```php title="Consultar personas" origen="adaptación del ejercicio 230, páginas 154-155"
$resultado = $db->query('SELECT * FROM persona');
echo '<p>Número de filas: ' . $resultado->num_rows . '</p>';
while ($fila = $resultado->fetch_assoc()) {
    echo '<p>' . htmlspecialchars($fila['apellidos']) . ', '
        . htmlspecialchars($fila['nombre']) . '</p>';
}
$resultado->free();
```

Este fragmento presupone una conexión abierta y la tabla creada. La adaptación normaliza `persona` frente a `personas`, comillas y la llamada incompleta a `fetch_array` de la diapositiva abreviada. Un resultado con **cero filas** puede ser una consulta válida sin coincidencias; no equivale a un fallo SQL.

## Consultas preparadas y parámetros

### Separar instrucciones y datos

Si el programa concatena directamente una entrada del usuario en la sentencia, esa entrada puede alterar su estructura: es la **inyección SQL**. El PDF ilustra una condición que se hace siempre verdadera al cerrar el literal y añadir una condición `OR`. El aprendizaje principal no depende de la puntuación exacta del ataque esquemático. [Páginas 80-87](3-PHP-MySQL.pdf#page=80).

Una **consulta preparada** separa la estructura de los valores. El programa escribe la sentencia con marcadores **`?`**, la prepara, asocia variables y la ejecuta. El contenido de un valor enlazado no pasa a ser instrucciones SQL por contener comillas u otros símbolos.

::: proceso
SQL con marcadores → prepare → bind_param → execute → Recuperar resultado o contar modificaciones
:::

**`prepare()`** devuelve una sentencia preparada. **`bind_param()`** enlaza las variables y declara sus tipos en una cadena. El número y orden deben corresponder a los marcadores. **`execute()`** ejecuta con esos valores.

| Letra | Tipo del enlace | Ejemplo del tema |
|---|---|---|
| `s` | Cadena | Nombre o DNI |
| `i` | Entero | Identificador o edad |
| `d` | Double | Salario |
| `b` | BLOB o datos binarios | Imagen, PDF, vídeo o archivo comprimido |

La página 84 muestra `bind_param("sidb", $departamento, $edad, $salario, $foto)`. El primer valor corresponde al primer marcador y así sucesivamente. El listado de BLOB indica la clase de datos; no desarrolla aquí un procedimiento completo de transferencia de archivos grandes.

**Aclaración didáctica:** el marcador representa un **valor**, no una tabla, un nombre de columna ni toda una sentencia. La separación protege los datos parametrizados; no valida automáticamente todas las decisiones de una aplicación ni justifica concatenar otras entradas dentro del SQL.

## Buscar, insertar y liberar recursos

### Búsqueda por nombre

El formulario de la página 85 emplea GET, mientras el ejercicio completo **240** usa POST. En ambos casos debe coincidir el método del formulario con el array que lee el receptor. [Páginas 85-91 y 158-160](3-PHP-MySQL.pdf#page=158).

```php title="Búsqueda preparada" origen="adaptación del ejercicio 240; supone conexión abierta"
$nombre = $_POST['nombre'];
$stmt = $db->prepare('SELECT * FROM persona WHERE nombre = ?');
$stmt->bind_param('s', $nombre);
$stmt->execute();
$resultado = $stmt->get_result();
if ($resultado->num_rows === 0) {
    echo '<p>Búsqueda sin resultados</p>';
}
while ($fila = $resultado->fetch_assoc()) {
    echo '<p>' . htmlspecialchars($fila['nombre']) . ' '
        . htmlspecialchars($fila['apellidos']) . '</p>';
}
$resultado->free();
$stmt->close();
```

El ejemplo supone que el formulario ya ha enviado el campo. **`get_result()`** obtiene el conjunto de resultados de la sentencia preparada; el documento también menciona **`bind_result()`** para asociar columnas de salida a variables. No deben confundirse con `bind_param()`, que corresponde a entradas.

![Formulario de búsqueda y respuesta con varias personas coincidentes en la base de datos.](figuras/pagina-090-resultados-busqueda.png)

**Figura original, [página 90](3-PHP-MySQL.pdf#page=90).** Un nombre puede dar varias coincidencias: el resultado es de 0 a N filas, no necesariamente una única persona.

La página 91 usa `fetch_assoc()` para comprobar si hay una fila y luego **`data_seek(0)`** para volver al inicio. Esa primera llamada ya consume una fila; si se omite el reposicionamiento, se perdería al recorrer el resto. El ejercicio completo 240 comprueba `num_rows`, por lo que no necesita ese consumo previo.

### Inserción

El formulario 220 manda `dni`, `nombre` y `apellidos`. La sentencia utiliza tres marcadores y la cadena de tipos **`sss`**. El identificador se genera en la tabla. [Páginas 93-95 y 149-151](3-PHP-MySQL.pdf#page=149).

```php title="Insertar una persona" origen="adaptación del ejercicio 220; supone campos recibidos"
$dni = $_POST['dni'];
$nombre = $_POST['nombre'];
$apellidos = $_POST['apellidos'];
$stmt = $db->prepare(
    'INSERT INTO persona (dni, nombre, apellidos) VALUES (?, ?, ?)'
);
$stmt->bind_param('sss', $dni, $nombre, $apellidos);
$stmt->execute();
echo '<p>Filas agregadas: ' . $stmt->affected_rows . '</p>';
$stmt->close();
```

La página 93 menciona cuatro cadenas con `ssss`, pero el ejemplo concreto de la 95 inserta **tres** columnas. Hay que contar columnas y marcadores del SQL real. Para terminar el ciclo se libera el resultado con `free()`, la sentencia con `close()` y la conexión con **`$db->close()`**. [Página 97](3-PHP-MySQL.pdf#page=97).

## PDO y comparación con MySQLi

**PDO** es una capa de abstracción de acceso a datos completamente orientada a objetos. Ofrece operaciones comunes para diferentes SGBD, pero necesita un controlador como `pdo_mysql`, `pdo_sqlite` o `pdo_odbc`. **No reescribe el SQL ni simula características que un gestor no tenga.** [Páginas 99-104](3-PHP-MySQL.pdf#page=99).

```php title="PDO con parámetros con nombre" origen="adaptación de las páginas 101-103"
$pdo = new PDO(
    'mysql:host=localhost;dbname=empresa;charset=utf8',
    'usuario',
    'password'
);
$departamento = 'Informática';
$salario = 2000;
$ciudad = 'Oviedo';
$stmt = $pdo->prepare(
    'SELECT * FROM empleados
     WHERE departamento = :dep AND salario > :salario AND ciudad = :ciudad'
);
$stmt->execute(array(
    ':dep' => $departamento,
    ':salario' => $salario,
    ':ciudad' => $ciudad
));
$filas = $stmt->fetchAll(PDO::FETCH_ASSOC);
unset($stmt);
unset($pdo);
```

El bloque presupone la base y tabla del ejemplo. **`PDO::FETCH_ASSOC`** solicita nombres de columna como claves. Con marcadores posicionales `?`, `execute([$departamento, $salario, $ciudad])` requiere ese orden exacto. Los marcadores con nombre hacen explícita la correspondencia y reducen intercambios accidentales entre valores.

![Comparación original de PDO y MySQLi: gestores, orientación, consultas preparadas, parámetros con nombre y portabilidad.](figuras/pagina-104-pdo-mysqli.png)

**Figura original, [página 104](3-PHP-MySQL.pdf#page=104).** Ambos admiten consultas preparadas. MySQLi ofrece estilo procedimental y de objetos y se centra en MySQL; PDO ofrece varios gestores y parámetros con nombre.

**Explicación didáctica:** la mayor portabilidad de PDO se refiere a la interfaz de acceso. No garantiza cambiar de gestor sin revisar dialecto SQL, tipos y capacidades; esto enlaza con la limitación explícita de la página 99. La página 100 contiene `$stmt->exec()` tras `prepare()`: en esa secuencia debe utilizarse **`execute()`**, como muestran las páginas 101-103. `PDO::exec()` es otra operación de la conexión.

## XAMPP y organización local

El documento presenta **XAMPP como entorno de desarrollo local** con Apache, PHP y MySQL/MariaDB, disponible para varios sistemas. Las versiones y capturas que aparecen se conservan como descripción del entorno del profesor, sin comprobar cuál sería la distribución actual. [Páginas 106-121](3-PHP-MySQL.pdf#page=106).

![Panel de control XAMPP con los módulos Apache y MySQL activados.](figuras/pagina-108-xampp-servicios.png)

**Figura original, [página 108](3-PHP-MySQL.pdf#page=108).** Ilustra que ambos servicios intervienen en los ejemplos con base de datos. Un programa PHP que solo calcula una salida no necesita consultar MySQL por el mero hecho de estar escrito en PHP.

El procedimiento docente es:

1. Activar Apache y MySQL en el panel.
2. Abrir la shell desde el botón del panel o ejecutar `xampp_shell.bat` en la instalación del ejemplo.
3. Reconocer `C:\xampp` como directorio de instalación y `C:\xampp\htdocs` como raíz pública de esa configuración.
4. Crear `SEW` bajo `htdocs` y colocar allí los archivos aportados, con sus nombres y dependencias.
5. Solicitar `http://localhost/dashboard/` para el entorno y `http://localhost/SEW/cursoPHP.html` para el índice de ejercicios.
6. Solicitar una página PHP mediante HTTP, por ejemplo `http://localhost/SEW/000-Version.php`.

**Diferencia de nombres:** la diapositiva usa `CursoPHP.html` con mayúscula inicial; el archivo entregado es **`cursoPHP.html`**. Se enlaza el nombre real. Los números de puerto, paneles y versiones de las capturas corresponden al equipo del profesor.

La shell muestra `help` y **`mysql --version`**. Para entrar en el cliente SQL usa **`mysql -u root -p`**: `-u` selecciona usuario y `-p` solicita contraseña. La nota de pulsar Enter cuando no hay contraseña pertenece a esa configuración docente, no a una condición necesaria de todas las instalaciones. [Páginas 109-115 y 122-123](3-PHP-MySQL.pdf#page=122).

**Límite del visor:** este sitio sirve archivos estáticos. Los enlaces a fuentes PHP permiten consultarlas o descargarlas; ejecutar sus programas requiere el entorno PHP del procedimiento. Abrir un archivo como documento local no reproduce el procesamiento del servidor descrito en el primer tema.

## Creación de bases, usuarios, permisos y tablas

### Configurar el acceso

El [script 200-Crear-BD-Permisos.sql](../02-lenguaje-php/Ejercicios-PHP/SEW/200-Crear-BD-Permisos.sql) crea `agenda`, un usuario docente y permisos sobre esa base. [Páginas 124-129](3-PHP-MySQL.pdf#page=124).

```sql title="Preparación del entorno docente" origen="script 200, formato normalizado"
CREATE DATABASE agenda
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
CREATE USER 'DBUSERSEW'@'localhost' IDENTIFIED BY 'DBPSWDSEW';
GRANT ALL PRIVILEGES ON agenda.* TO 'DBUSERSEW'@'localhost';
FLUSH PRIVILEGES;
```

**Explicación didáctica:** el permiso está delimitado por **`agenda.*`**; no es un permiso global para cualquier base. Crear al usuario y otorgarle permisos son operaciones distintas, realizadas con la cuenta administrativa del ejemplo. Repetir un script de creación sin condiciones puede fallar si ya existen los objetos.

Desde el cliente SQL, el documento muestra `SOURCE C:/xampp/htdocs/SEW/200-Crear-BD-Permisos.sql;`. Como alternativa de su shell, muestra la redirección `mysql -u root -p < C:\xampp\htdocs\SEW\200-Crear-BD-Permisos.sql`. Son **contextos de intérprete distintos**: `SOURCE` pertenece al cliente SQL y la redirección de esa captura pertenece a su shell. Aquí se documentan, no se ejecutan.

Para inspeccionar aparecen `SELECT User, Host FROM mysql.user;`, `SHOW GRANTS;` y `SHOW DATABASES;`. La disponibilidad de la información administrativa depende de la cuenta usada.

### Tabla persona

```sql title="Tabla básica de los ejercicios 210-250" origen="páginas 130 y 146"
USE agenda;
CREATE TABLE IF NOT EXISTS persona (
    id INT NOT NULL AUTO_INCREMENT,
    dni VARCHAR(9) NOT NULL,
    nombre VARCHAR(255) NOT NULL,
    apellidos VARCHAR(255) NOT NULL,
    PRIMARY KEY (id)
);
SHOW TABLES;
DESCRIBE persona;
```

`id` es un **entero autoincremental**, aunque la página 75 diga que todos los campos son cadenas. `dni`, `nombre` y `apellidos` son campos de caracteres. El ejemplo de inserción de la página 133 permite observar los registros mediante `SELECT * FROM persona;`; si un DNI tiene letras o ceros iniciales debe tratarse como cadena, coherentemente con el esquema.

### Alternativa gráfica

Las [páginas 134-138](3-PHP-MySQL.pdf#page=134) muestran phpMyAdmin desde el panel y la URL local correspondiente. Permite administrar bases, usuarios, privilegios y tablas mediante interfaz gráfica.

![Pantalla original de phpMyAdmin con creación de usuario y selección de privilegios.](figuras/pagina-136-phpmyadmin-permisos.png)

**Figura original, [página 136](3-PHP-MySQL.pdf#page=136).** La captura propone privilegios globales; el script 200 los limita a `agenda.*` y el script 295 los limita además a operaciones de datos. Son alcances diferentes que no deben presentarse como equivalentes.

## Recorrido de ejercicios 200 a 290

Los programas comparten conexión MySQLi, excepciones y hojas CSS de presentación. La repetición de estilos no constituye una operación nueva de base de datos; las fuentes completas están conservadas. [Páginas 139-186](3-PHP-MySQL.pdf#page=139).

| Ejercicio original | Entrada y precondición | Operación y resultado |
|---|---|---|
| [200-BaseDatosMySQLi.php](../02-lenguaje-php/Ejercicios-PHP/SEW/200-BaseDatosMySQLi.php) | Usuario y permisos previamente preparados | Conecta al servidor y crea `agenda` si no existe |
| [210-CrearTabla.php](../02-lenguaje-php/Ejercicios-PHP/SEW/210-CrearTabla.php) | Base existente | Selecciona `agenda` y crea `persona` |
| [220, formulario](../02-lenguaje-php/Ejercicios-PHP/SEW/220-InsertarDatosTabla.html) y [receptor](../02-lenguaje-php/Ejercicios-PHP/SEW/220-InsertarDatos.php) | DNI, nombre y apellidos por POST | Inserción preparada; informa de filas agregadas |
| [230-ConsultarDatosTabla.php](../02-lenguaje-php/Ejercicios-PHP/SEW/230-ConsultarDatosTabla.php) | Tabla disponible | Recupera todas las filas, cuenta y recorre el resultado |
| [240, formulario](../02-lenguaje-php/Ejercicios-PHP/SEW/240-BuscarDatosTabla.html) y [receptor](../02-lenguaje-php/Ejercicios-PHP/SEW/240-BuscarDatos.php) | Nombre por POST | Consulta preparada y muestra 0 a N coincidencias |
| [250, formulario](../02-lenguaje-php/Ejercicios-PHP/SEW/250-BorrarDatosTabla.html) y [receptor](../02-lenguaje-php/Ejercicios-PHP/SEW/250-BorrarDatos.php) | Nombre y una segunda petición de confirmación | Busca primero y después borra por nombre |
| [260-InsertarColumnaTabla.php](../02-lenguaje-php/Ejercicios-PHP/SEW/260-InsertarColumnaTabla.php) | Tabla básica aún disponible | Añade `telefono VARCHAR(12) NOT NULL` después de apellidos |
| [270-BorrarColumnaTabla.php](../02-lenguaje-php/Ejercicios-PHP/SEW/270-BorrarColumnaTabla.php) | Columna `dni` existente | Elimina la columna `dni` |
| [280-BorrarTabla.php](../02-lenguaje-php/Ejercicios-PHP/SEW/280-BorrarTabla.php) | Tabla `persona` existente | Elimina la tabla |
| [290-BorrarBaseDatos.php](../02-lenguaje-php/Ejercicios-PHP/SEW/290-BorrarBaseDatos.php) | Base `agenda` existente | Elimina la base |

### Borrado en dos fases

El ejercicio 250 primero consulta `WHERE nombre = ?`. Si hay coincidencias, las muestra y genera un formulario con el nombre y `confirmar=SI`. En la segunda petición, comprueba los campos y ejecuta **`DELETE FROM persona WHERE nombre = ?`**. Finalmente consulta el contenido actual y muestra cuántas filas se eliminaron. [Páginas 162-167](3-PHP-MySQL.pdf#page=162).

![Dos pantallas del ejercicio de borrado: formulario de búsqueda y listado previo con confirmación.](figuras/pagina-162-confirmacion-borrado.png)

**Figura original, [página 162](3-PHP-MySQL.pdf#page=162).** La confirmación pertenece al flujo de la aplicación docente. El criterio es el nombre y, por tanto, puede alcanzar varios registros: no se está seleccionando necesariamente una sola fila por clave primaria.

### Cambiar estructura y perder precondiciones

Las sentencias de los ejercicios siguientes son `ALTER TABLE persona ADD telefono ...`, `ALTER TABLE persona DROP COLUMN dni`, `DROP TABLE persona` y `DROP DATABASE agenda`. **Explicación didáctica:** no se deben leer como un recorrido que mantiene todos los ejemplos anteriores utilizables. Después de eliminar `dni`, falla un programa que lo necesita; después de eliminar la tabla o la base, hay que reconstruir sus precondiciones para volver a estudiar las operaciones previas. La segunda ejecución de 290 muestra precisamente el error de base inexistente en la captura 183.

Los CSS repetidos usan títulos centrados y azules, subtítulos verdes, párrafos grises y, en algunas páginas, elementos de lista rojos. Se conservan las hojas reales y se distingue esa presentación del acceso SQL. Las referencias cruzadas a hojas 270/280 en algunos documentos son inconsistencias de los originales, no cambios requeridos en el visor.

## Agenda y patrón DAO

**DAO, Data Access Object**, encapsula el acceso a datos para separar sus operaciones de la lógica de negocio. La [página 188](3-PHP-MySQL.pdf#page=188) lo presenta como patrón de diseño y lo aplica a la agenda.

![Diagrama original con AgendaDAO, una conexión mysqli y una entidad Persona con datos de contacto.](figuras/pagina-187-agenda-dao.png)

**Figura original, [página 187](3-PHP-MySQL.pdf#page=187).** El DAO agrupa insertar, consultar, modificar, eliminar, listar y cerrar. La entidad representa datos de persona; la conexión representa el mecanismo de acceso.

El [script 295-agenda.sql](../02-lenguaje-php/Ejercicios-PHP/SEW/295-agenda.sql) amplía el esquema anterior: `id`, `nombre`, `apellidos`, **`dni UNIQUE`**, `telefono`, `direccion`, `ciudad`, `codigo_postal` y `pais`. El DNI ahora admite hasta 20 caracteres; nombre y apellidos también tienen longitudes distintas del ejercicio básico. Otorga **SELECT, INSERT, UPDATE y DELETE** a la cuenta docente y añade dos personas de prueba. [Páginas 190-193](3-PHP-MySQL.pdf#page=190).

**Explicación didáctica:** crear una tabla que ya existía con `IF NOT EXISTS` no transforma por sí solo su esquema en el de la agenda ampliada. Los ejemplos básicos y el 295 deben contrastarse con el SQL que cada uno presupone.

El [archivo 295-agenda.php](../02-lenguaje-php/Ejercicios-PHP/SEW/295-agenda.php) define **`AgendaDAO`** y una interfaz de formularios. Sus operaciones usan consultas preparadas; `buscar()` y `eliminar()` seleccionan por DNI, y `modificar()` usa el DNI al final de la cadena de parámetros del `WHERE`. `insertar()` traduce el error 1062 en un mensaje de DNI duplicado. `listar()` ordena por apellidos y nombre.

![Interfaz de la agenda con búsqueda por DNI y listado tabular de datos de contacto.](figuras/pagina-194-agenda-interfaz.png)

**Figura original, [página 194](3-PHP-MySQL.pdf#page=194).** Los formularios seleccionan acciones; el DAO ejecuta el acceso; la tabla presenta el resultado. Esta lectura conecta con las responsabilidades del primer tema.

### Diferencias entre el diseño y la implementación entregada

El diagrama utiliza una clase `Persona` y métodos que devuelven personas; el PHP aportado **no define esa clase** y algunos métodos escriben HTML directamente. Es una implementación didáctica menos separada que el diseño conceptual: no debe afirmarse que el archivo realiza toda la separación mostrada en el UML.

En el `finally` del archivo se comprueba **`$agenda instanceof Agenda`**, aunque el objeto es de **`AgendaDAO`**. La condición no activa el cierre previsto para ese objeto. La corrección didáctica del fragmento sería comprobar `instanceof AgendaDAO` antes de llamar a `cerrar()`; el original se conserva intacto.

También se interpreta `affected_rows === 0` después de `UPDATE` como «persona inexistente». **Aclaración didáctica:** una fila existente puede no producir cambios si se envían los mismos valores. El contador de modificaciones por sí solo no demuestra inexistencia; ese mensaje es una limitación del ejemplo.

## Gestión de cursos y relación muchos a muchos

La aplicación final trabaja con tres tablas. Un estudiante puede inscribirse en varios cursos y un curso admitir varios estudiantes. La relación **muchos a muchos** se representa mediante una tabla de inscripciones. El documento califica el diseño como tercera forma normal, sin desarrollar una demostración formal de normalización. [Páginas 196-198](3-PHP-MySQL.pdf#page=196).

| Tabla | Campos principales | Restricciones del script |
|---|---|---|
| `estudiantes` | `id_estudiante`, `nombre`, `email` | ID autoincremental y clave primaria; email único y no nulo |
| `cursos` | `id_curso`, `nombre_curso`, `descripcion` | ID autoincremental y clave primaria; nombre no nulo |
| `inscripciones` | `id_inscripcion`, `id_estudiante`, `id_curso`, `fecha_inscripcion` | Clave primaria; dos claves foráneas; datos obligatorios |

![Diagrama entidad-relación con Estudiantes y Cursos unidos mediante Inscripciones y sus claves.](figuras/pagina-197-entidad-relacion-cursos.png)

**Figura original, [página 197](3-PHP-MySQL.pdf#page=197).** Cada inscripción referencia un estudiante y un curso. Cada uno puede tener muchas inscripciones, lo que resuelve la relación N:M mediante dos relaciones 1:N.

La [fuente 300-Crear-BD-Tablas.sql](../02-lenguaje-php/Ejercicios-PHP/SEW/300-Crear-BD-Tablas.sql) crea `gestion_cursos` y las tres tablas. Las claves foráneas apuntan a los identificadores de estudiantes y cursos. **Explicación didáctica:** el script no impone una restricción `UNIQUE(id_estudiante, id_curso)`, por lo que no debe atribuirse al esquema una prohibición explícita de duplicar esa pareja.

El [script de datos](../02-lenguaje-php/Ejercicios-PHP/SEW/300-insertar-datos.sql) añade cuatro estudiantes, cuatro cursos y seis inscripciones. Las fechas `2025-11-01` a `2025-11-06` son datos de prueba, no fechas de planificación de la asignatura. [Páginas 201-202](3-PHP-MySQL.pdf#page=201).

```sql title="Consulta de estudiantes y cursos" origen="script 300-Consulta-estudiantes-cursos.sql, páginas 203-204"
SELECT
    e.nombre AS estudiante,
    c.nombre_curso AS curso,
    i.fecha_inscripcion
FROM inscripciones i
JOIN estudiantes e ON i.id_estudiante = e.id_estudiante
JOIN cursos c ON i.id_curso = c.id_curso
ORDER BY e.nombre, c.nombre_curso;
```

La consulta toma cada inscripción y recupera nombres de sus dos entidades relacionadas. Los alias `i`, `e` y `c` permiten distinguir la procedencia. Con los datos iniciales del script, el conjunto tiene **seis filas**: una por inscripción, no una por estudiante ni una por curso. La captura de la página 204 muestra esa consulta; se conserva el [SQL original](../02-lenguaje-php/Ejercicios-PHP/SEW/300-Consulta-estudiantes-cursos.sql).

## CRUD y correspondencia con el código

**CRUD** reúne cuatro operaciones sobre datos: **Create, Read, Update y Delete**. La página 207 las relaciona con `INSERT`, `SELECT`, `UPDATE` y `DELETE`. «Create» en este contexto significa crear un registro; no debe confundirse con que todo CRUD tenga que ejecutar `CREATE TABLE` para cada alta.

![Diagrama de clases del sistema de cursos con GestionCursos, Estudiante, Curso, Inscripcion y acceso MySQL.](figuras/pagina-206-clases-gestion-cursos.png)

**Figura original, [página 206](3-PHP-MySQL.pdf#page=206).** El diseño conceptual reúne entidades y operaciones, y muestra la conexión al gestor. Hay diferencias con el archivo entregado que conviene conservar al estudiar el ejemplo.

El [programa 300-Gestion-cursos.php](../02-lenguaje-php/Ejercicios-PHP/SEW/300-Gestion-cursos.php) encapsula operaciones en **`GestionCursos`** y decide acciones a partir de botones POST. Los identificadores se convierten explícitamente a entero y se enlazan con `i`; los nombres y descripciones con `s`.

| Recurso | Operaciones presentes en el archivo |
|---|---|
| Estudiantes | Insertar, modificar, eliminar y obtener listado |
| Cursos | Insertar, modificar, eliminar y obtener listado |
| Inscripciones | Insertar, eliminar y obtener listado con JOIN |

La nueva inscripción usa dos enteros y una fecha con `bind_param("iis", ...)`; la fecha se obtiene con `date("Y-m-d")`. Los desplegables se generan con los estudiantes y cursos recuperados. Tras procesar una acción, el programa vuelve a obtener los tres listados para construir la vista.

**Diferencia de cobertura:** la diapositiva dice CRUD de las tres entidades y el UML incluye modificar inscripción. El archivo no contiene ese método ni un formulario equivalente. Tampoco implementa las clases `Estudiante`, `Curso` e `Inscripcion` del dibujo ni los métodos separados de conectar/desconectar que allí aparecen; trabaja con arrays y una conexión creada en el constructor. Son diferencias observadas, no código ausente inventado.

El programa usa `root` con contraseña vacía en su configuración local, a diferencia de las credenciales de los ejercicios anteriores. El script 300 entregado no crea ese usuario de aplicación. La diapositiva 198 sí incluye una concesión a `DBUSERSEW`, pero la aplica a **`agenda.*`** en vez de `gestion_cursos.*`: no concedería acceso a la base que acaba de crear. Hay que distinguir lo que muestra la diapositiva de lo que hace el archivo.

**Explicación didáctica:** las claves foráneas también condicionan el borrado. El SQL no declara borrado en cascada, así que no debe suponerse que eliminar un curso o estudiante elimina automáticamente sus inscripciones. El archivo tampoco ofrece un manejo de excepciones tan desarrollado como el 295. La interfaz incluye formularios dentro de filas de tabla con una estructura HTML que necesita revisión si se reutiliza; se conserva como fuente docente, no como plantilla validada de producto.

## Ejercicios de razonamiento y repaso

**Ejercicio didáctico 1:** un programa lee todo `personas.txt`, añade una línea y reescribe el archivo. Explica qué ocurre si dos peticiones leen el mismo contenido antes de que ninguna escriba.

::: solucion Razonamiento sobre concurrencia
Cada petición construye su resultado desde el mismo estado inicial. La segunda escritura puede reemplazar la modificación de la primera. El problema afecta al ciclo de lectura y modificación completo: no lo resuelve elegir una función de conveniencia en lugar de `fopen()`.
:::

**Ejercicio didáctico 2:** una consulta preparada devuelve tres filas. El programa llama una vez a `fetch_assoc()` para comprobar que hay datos y después inicia un bucle con nuevas llamadas. ¿Qué debe considerar?

::: solucion Razonamiento sobre resultados
La primera llamada ya obtiene y consume la primera fila. El bucle empezaría por la segunda, salvo que se procese la fila obtenida o se reposicione el conjunto cuando sea apropiado. El ejemplo completo del tema evita ese consumo previo comprobando `num_rows`.
:::

::: pregunta ¿Qué diferencia hay entre `bind_param()` y `bind_result()`?
El primero enlaza valores de entrada con marcadores de la sentencia. El segundo enlaza columnas de salida con variables que recibirán resultados.
:::

::: pregunta ¿Por qué `get_result()` y `affected_rows` no son intercambiables?
Uno obtiene un conjunto de filas de una consulta; el otro cuenta filas afectadas por una operación. Contar modificaciones no sustituye al recorrido de un SELECT.
:::

::: pregunta ¿Por qué se necesitan tres tablas para la relación de cursos?
Porque cada estudiante puede relacionarse con varios cursos y viceversa. Inscripciones registra cada pareja y su fecha, usando claves foráneas a las dos entidades.
:::

::: pregunta ¿PDO permite ejecutar cualquier SQL sin cambios en cualquier gestor?
No. Abstrae operaciones de acceso, pero necesita el driver y no reescribe el SQL ni simula capacidades inexistentes.
:::

## Erratas y diferencias entre materiales

| Lugar | Observación de estudio |
|---|---|
| Apertura, p. 14-18 | `x` crea para escritura; `ab` no es lectura/escritura; `rt+` no crea si falta el archivo |
| Lectura, p. 22-26 | Títulos de «Escritura» sobre ejemplos de lectura; retorno de `fread()` mal tipado; `fgets()` también termina por salto de línea |
| Escritura, p. 28-32 | Retorno de `fwrite()` mal tipado; paréntesis y cadena incompletos en fragmentos |
| CSV, p. 40 | `fputcsv()` escribe; el texto repetido de lectura no define su efecto |
| Servicios, p. 56 | Descargar bytes precede a deserializar; el resultado no es siempre un array |
| Esquema y consultas, p. 75-78 | `id` no es string; `mysqli_result`, no `mysql_result`; `num_rows` cuenta filas del resultado; `persona/personas` y llamadas incompletas |
| Preparadas, p. 82-95 | Se normalizan comillas y HTML; el fragmento 86 está incompleto; tres marcadores requieren `sss`, no cuatro tipos |
| PDO, p. 100 | Tras preparar se usa `execute()`, no `$stmt->exec()` |
| XAMPP, p. 120 | El archivo real es `cursoPHP.html`; la capitalización de la diapositiva difiere |
| Permisos, p. 124 y 136 | Permisos sobre una base y privilegios globales tienen alcances distintos |
| Agenda 295 | Esquema ampliado; `instanceof Agenda` difiere de `AgendaDAO`; cero cambios de UPDATE no demuestra ausencia |
| Cursos, p. 198 y 206-207 | Concesión a la base equivocada en la diapositiva; UML y descripción de CRUD superan lo implementado |

Todas las correcciones se explican en los apartados correspondientes. Los originales se conservan íntegros, incluidas sus erratas. Las capturas, versiones y credenciales son contexto docente, no comprobaciones de una instalación actual ni órdenes ejecutadas en el equipo.

## Bibliografía y cobertura

Se conservan las referencias de las [páginas 210-213](3-PHP-MySQL.pdf#page=210): **Luke Welling y Laura Thomson, Desarrollo Web con PHP y MySQL**, Anaya, quinta edición, 2017, 656 páginas, y **Jon Duckett, PHP & MySQL: Server-side Web**, Wiley, 2022, 668 páginas.

Recursos citados por el profesor: [PHP](https://www.php.net/), [manual de PHP](https://www.php.net/manual/es/), [Zend](https://www.zend.com/), [FAQ](https://www.php.net/manual/es/faq.php), [bugs](https://bugs.php.net/), [MySQL](https://www.mysql.com/), [documentación de MySQL](https://dev.mysql.com/doc/), [tutorial MySQL del documento](https://dev.mysql.com/doc/mysql-tutorial-excerpt/8.0/en/tutorial.html), [MariaDB](https://mariadb.org/), [XAMPP](https://www.apachefriends.org/es/index.html) e [inyección SQL, referencia del PDF](https://www.w3schools.com/sql/sql_injection.asp). Son referencias conservadas, no fuentes externas consultadas para completar la teoría.

Se han revisado el texto y las páginas renderizadas del **PDF completo, páginas 1-214**: introducción (4-5), archivos y apertura (9-20), lectura y escritura (22-37), funciones y CSV (39-51), límites y servicios (52-57), SGBD y arquitectura (61-68), MySQLi (70-97), PDO (99-104), XAMPP (106-138), ejemplos 200-290 con HTML/CSS (139-186), DAO y agenda (187-194), cursos (196-207) y bibliografía (210-213). Portadas e índices repetidos se agrupan. Se incorporan **13 figuras originales** y se contrastan las capturas de código con los archivos de ejercicios. Las adaptaciones están identificadas; las dependencias externas y los programas PHP/SQL no se han ejecutado. Los ejercicios y sus recursos están accesibles en el [inventario compartido](../02-lenguaje-php/ejemplos.md).
