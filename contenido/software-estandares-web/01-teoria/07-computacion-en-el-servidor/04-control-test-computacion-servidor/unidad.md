---
asignatura: Software y Estándares para la Web
titulo: Control tipo test: Computación en el Servidor
resumen: Guía rápida con las claves y trampas de las 34 preguntas del control de Computación en el Servidor, seguida de 20 preguntas inéditas de práctica estilo examen con explicación.
---

# Control tipo test: Computación en el Servidor

## Contenido

- [Claves rápidas del control de Computación en el Servidor](#claves-rapidas-del-control-de-computacion-en-el-servidor)
- [Trampas y patrones clave del examen](#trampas-y-patrones-clave-del-examen)
- [20 preguntas nuevas estilo examen](#20-preguntas-nuevas-estilo-examen)

::: cifras
34 | preguntas reales analizadas
5 | fichas de repaso rápido
20 | preguntas inéditas estilo test
:::

## Claves rápidas del control de Computación en el Servidor {#claves-rapidas-del-control-de-computacion-en-el-servidor}

Esta guía reúne todas las definiciones, propiedades exactas y trampas frecuentes de las **34 preguntas** del control oficial de **Computación en el Servidor** (PHP, superglobales, archivos, XAMPP, MySQL/MariaDB, MySQLi y PDO).

### Trampas y patrones clave del examen {#trampas-y-patrones-clave-del-examen}

::: examen Puntos donde más se suele fallar en el control
- **Licencia de PHP (P7):** PHP **sí** es software libre y es usado por Facebook, pero **NO tiene licencia GPL** (usa la *PHP License*). Además, sí soporta SGBD orientadas a objetos y NoSQL.
- **Interpretado en el servidor (P6, P10):** PHP es un lenguaje **interpretado en el servidor** (el lenguaje de script más usado en servidores). Descarta siempre «compilado en el servidor», «compilado en el cliente» e «interpretado en el cliente».
- **Errata literal en herencia PHP (P25):** en el cuestionario oficial las tres opciones (`a`, `b`, `c`) son correctas: no hay herencia múltiple, usa `extends` y la opción `c` escribe literalmente «Mediante `parents` se llama al constructor de la clase padre» (aunque en sintaxis PHP real es `parent::__construct()`).
- **Superglobales formuladas en negativo (P13, P14):** tanto `$_SERVER` como `$_POST`, `$_GET`, `$_FILES` y `$_SESSION` **son predefinidas, superglobales y arrays asociativos**. Si el enunciado dice «No es superglobal», «Es indexado» o «Es del navegador», la respuesta correcta es **Todas las respuestas son incorrectas (`e`)**.
- **`mysqli` y `mysqli::query()` (P11, P18):** `mysqli` **es una clase**, y `mysqli::query()` **devuelve un objeto** (por ejemplo `mysqli_result`), no un array asociativo ni un entero de filas modificadas.
:::

::: ficha 1. Naturaleza de PHP, tipado y formatos soportados (P6, P7, P10, P16, P23, P33)
- **Qué es PHP:** el **lenguaje de script más utilizado en servidores**, **interpretado en el servidor** (no compilado ni ejecutado en el cliente). Es **software libre** (sin licencia GPL), usado por **Facebook**, y **no** está definido por un estándar del W3C.
- **Paradigmas y capacidades:** lenguaje **dinámico con inferencia de tipos** a partir de la primera asignación (sí tiene tipos de datos y no es obligatorio declararlos antes ni hay comprobación estricta en compilación). Soporta **programación funcional**, **metaprogramación** y **POO por clases** (no por delegación).
- **SGBD y archivos:** no se limita a MySQL; soporta SGBD relacionales, orientadas a objetos y NoSQL. Permite manejar archivos **HTML, JSON y XML** (P33).
:::

::: ficha 2. Sintaxis, operadores, arrays, funciones y POO en PHP (P1, P2, P5, P9, P17, P25–P27)
- **Prefijo `$` (P5):** en PHP **todas** las variables empiezan por `$` (no por `&`, no solo las superglobales) y **no es intercambiable** por el `$` de jQuery (uno es servidor PHP y otro cliente JS).
- **Operadores clave:**
  - **`.=` (P1):** operador de **asignación** y de **string** que **concatena el string de la parte derecha al de la parte izquierda** (`a`, `b`, `c` correctas).
  - **`===` (P9):** operador de comparación que exige **idéntico valor e idéntico tipo** (frente a `=` asignación y `==` igualdad con conversión de tipo).
- **Arrays:** PHP permite arrays **indexados, asociativos y multidimensionales** (P2). El número de elementos de un array se obtiene con **`count()`** (P17), no con `isset()` ni `strlen()`.
- **Funciones (P27):** pueden **no tener `return`**, tener **un solo `return`** o tener **varios `return`** (`a`, `b`, `c` correctas).
- **Clases, objetos y herencia:**
  - **Creación de objetos (P26):** se crean instanciando una clase con `new Clase()`, **no** con `Object()`, delegación ni a partir de otro objeto (`e`, todas incorrectas).
  - **Herencia (P25):** **no hay herencia múltiple**, usa **`extends`** y en el test oficial figura `parents` para llamar al constructor padre (`a`, `b`, `c` correctas).
:::

::: ficha 3. Variables superglobales y sesiones en PHP (P3, P4, P13–P15, P20, P22, P24, P28–P30, P34)
Todas las variables superglobales (`$_SERVER`, `$_GET`, `$_POST`, `$_FILES`, `$_SESSION`, `$_COOKIE`) comparten **cuatro propiedades clave**:
1. Son **predefinidas**.
2. Son **globales** y **superglobales**.
3. Son **arrays asociativos de variables**.
4. Pueden ser **accedidas desde cualquier función, clase o archivo** (P34).

| Variable / Función | Qué hace exactamente en el control | Preguntas |
|---|---|---|
| **`$_SERVER["REMOTE_ADDR"]`** | Contiene la **IP del cliente** (permite en PHP obtener la IP de la máquina cliente = **Sí**) | P3, P30 |
| **`$_SERVER`** | Array asociativo predefinido y superglobal de servidor (no indexado, no del navegador) | P13 |
| **`$_GET`** / **`$_POST`** | Predefinidas, superglobales y arrays asociativos de variables (no string ni booleana) | P14, P20, P24, P29 |
| **`$_FILES`** | Predefinida, superglobal y array asociativo para subida de archivos | P4 |
| **`$_SESSION`** | Predefinida, global y superglobal; almacena **en el servidor** un array asociativo compartido entre varias páginas de un sitio Web (distinta de `$_COOKIE` y `$_FILES`) | P22, P28 |
| **`session_start()`** | Activa/inicia una `$_SESSION` en PHP (no `new $_SESSION[]` ni `start $_SESSION[]`) | P15 |
:::

::: ficha 4. Archivos y servicios Web con `file_get_contents()` (P31)
- **`file_get_contents()`:** sirve tanto para **copiar un archivo completo en un string** como para **consumir servicios Web en JSON o en XML** (`a`, `b`, `c` correctas).
:::

::: ficha 5. Entorno local y bases de datos: XAMPP, MySQL, MariaDB, MySQLi y PDO (P8, P11, P12, P18, P19, P21, P32)
- **XAMPP (P12):** entorno de desarrollo local que integra **Apache, PHP y MariaDB**. Es multiplataforma (no solo Windows), tiene versiones recientes, es adecuado para desarrollo local y soporta el puerto `443`.
- **MySQL y MariaDB (P19, P32):** **MySQL** es un SGBD **relacional** (no orientado a objetos ni NoSQL). **MariaDB** es **usada por XAMPP**, es **software libre**, **100 % compatible con MySQL**, relacional y no propiedad de Oracle.
- **MySQLi (P11, P18, P21):**
  - `mysqli` **es una clase**.
  - `mysqli::query()` **devuelve un objeto**.
  - `mysqli::prepare()` es **necesario para evitar la inyección directa de código SQL** cuando hay datos/código procedente de orígenes externos.
- **PDO (P8):** es una **interfaz genérica de bases de datos**, una **biblioteca para conectarse a bases de datos** y está **completamente orientada a objetos** (`a`, `b`, `c` correctas).
:::

## 20 preguntas nuevas estilo examen {#20-preguntas-nuevas-estilo-examen}

::: test 01 · Sobre la diferencia entre un servidor web estático y un servidor web dinámico se puede decir:
a) El servidor estático recupera y devuelve un recurso ya almacenado (como `aficiones.html`)
b) El servidor dinámico ejecuta código en el servidor (como PHP) para generar el HTML de respuesta
c) En ambos modelos el cliente emite una petición HTTP y recibe una respuesta HTTP
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
En la arquitectura cliente-servidor del temario, la diferencia radica en cómo se obtiene la respuesta: recuperar un archivo guardado (modelo estático) frente a interpretar código en el servidor para construirla (modelo dinámico), aunque en ambos casos la comunicación exterior siga siendo HTTP.
:::

::: test 02 · Sobre la arquitectura en tres capas (vista, negocio y datos) de una aplicación web dinámica se puede decir:
a) La capa de vista únicamente puede ejecutarse en el navegador y nunca en PHP
b) La capa de negocio contiene exclusivamente las sentencias SQL de creación de tablas
c) Obliga físicamente a instalar cada capa en un servidor diferente
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: e) Las respuestas a, b y c son incorrectas.**
Las capas representan responsabilidades lógicas, no máquinas físicas distintas. La vista gestiona la interfaz (HTML, CSS, JS o HTML generado por PHP), negocio aplica las reglas y algoritmos de la aplicación, y la capa de datos gestiona el almacenamiento persistente.
:::

::: test 03 · Si un navegador solicita el archivo `pagina.php` a un servidor Apache con soporte PHP, lo que recibe el navegador es:
a) El código fuente original PHP sin interpretar para que lo ejecute JavaScript
b) El resultado HTML (u otro contenido) generado tras ejecutar el código PHP en el servidor
c) Únicamente los metadatos binarios de MariaDB
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: b) El resultado HTML (u otro contenido) generado tras ejecutar el código PHP en el servidor.**
PHP se interpreta en el servidor mediante `<?php ... ?>`; el cliente recibe exclusivamente la salida generada (normalmente HTML) sin acceso al código fuente PHP.
:::

::: test 04 · Sobre la concatenación y suma en PHP, ¿qué resultado produce `"10" . 5` frente a `"10" + 5`?
a) `"10" . 5` concatena formando `"105"`, mientras que `"10" + 5` suma numéricamente dando `15`
b) Ambos operadores realizan exactamente la misma suma aritmética
c) El operador `.` suma enteros y `+` concatena cadenas como en JavaScript
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: a) `"10" . 5` concatena formando `"105"`, mientras que `"10" + 5` suma numéricamente dando `15`.**
En PHP, el punto (`.`) es el operador específico de concatenación de cadenas (y `.=` su forma de asignación), mientras que `+` es exclusivamente aritmético.
:::

::: test 05 · Sobre los operadores de comparación `==` y `===` en PHP se puede decir:
a) `"5" == 5` es verdadero porque `==` realiza conversión de tipos al comparar valores
b) `"5" === 5` es falso porque `===` exige idéntico valor e idéntico tipo
c) `!==` comprueba que dos expresiones difieren en valor o en tipo
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
La comparación estricta (`===` y `!==`) evita conversiones implícitas engañosas (como `0 == "hola"` en versiones antiguas o `"5" == 5`), comprobando tanto el valor como el tipo.
:::

::: test 06 · Sobre el ámbito de las variables en PHP dentro de una función se puede decir:
a) Una variable definida fuera de la función es accesible automáticamente dentro sin `global` ni superglobales
b) La palabra clave `static` dentro de una función conserva el valor de una variable local entre llamadas sucesivas
c) Las variables declaradas dentro de una función son globales a todo el script por defecto
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: b) La palabra clave `static` dentro de una función conserva el valor de una variable local entre llamadas sucesivas.**
En PHP las variables globales del script no entran automáticamente en el ámbito de las funciones (requieren `global` o `$GLOBALS`), y las variables locales se destruyen al salir salvo que se declaren `static`.
:::

::: test 07 · Sobre la diferencia entre `$_GET` y `$_POST` en PHP se puede decir:
a) `$_GET` recoge parámetros enviados en la URL (query string), visibles en la barra de direcciones
b) `$_POST` recoge datos enviados en el cuerpo de la petición HTTP, habituales en formularios con información extensa o sensible
c) Ambos son arrays asociativos predefinidos y superglobales
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
`$_GET` y `$_POST` son superglobales asociativas; la diferencia está en dónde viajan los datos en HTTP (URL frente a cuerpo de la petición) y en los límites y visibilidad asociados.
:::

::: test 08 · Sobre la diferencia entre `$_COOKIE` y `$_SESSION` en PHP se puede decir:
a) `$_COOKIE` almacena la información en el cliente (navegador), mientras que `$_SESSION` la almacena en el servidor
b) Las cookies viajan en las cabeceras HTTP entre cliente y servidor
c) PHP suele utilizar un identificador de sesión (por ejemplo `PHPSESSID`) para asociar al cliente con sus datos de `$_SESSION` en el servidor
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Al guardarse en el servidor, `$_SESSION` evita exponer o manipular directamente en el navegador los datos compartidos entre páginas del sitio Web.
:::

::: test 09 · Sobre el cierre y limpieza de una sesión en PHP mediante `session_unset()` y `session_destroy()` se puede decir:
a) `session_unset()` libera las variables registradas en `$_SESSION` durante la ejecución actual
b) `session_destroy()` destruye la información asociada a la sesión almacenada en el servidor
c) Ambas requieren que la sesión haya sido iniciada previamente con `session_start()`
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Para cerrar sesión de forma completa en PHP se inicia/reanuda con `session_start()`, se vacían las variables en memoria (`session_unset()` o `$_SESSION = []`) y se elimina la sesión del servidor con `session_destroy()`.
:::

::: test 10 · Sobre las funciones `isset()`, `empty()` y `strlen()` en PHP se puede decir:
a) `isset()` comprueba si una variable está definida y su valor no es `null`
b) `empty()` determina si una variable se considera vacía (`""`, `0`, `null`, `false`, `[]`, o no definida)
c) `strlen()` devuelve la longitud en bytes de una cadena de texto, no el número de elementos de un array
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
En la pregunta P17 del control aparecen `isset()` y `strlen()` como distractores frente a `count()`, porque `count()` cuenta elementos de un array mientras `isset()` verifica existencia no nula y `strlen()` mide cadenas.
:::

::: test 11 · Sobre el bucle `foreach` en PHP se puede decir:
a) Permite recorrer arrays indexados y asociativos sin gestionar manualmente un contador
b) Con la sintaxis `foreach ($arr as $clave => $valor)` se accede tanto a la clave como al valor de cada elemento
c) Funciona también con arrays multidimensionales combinando bucles anidados
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
`foreach` es la estructura idiomática de PHP para iterar sobre colecciones e incluso sobre arrays asociativos o superglobales como `$_POST` o resultados obtenidos de base de datos.
:::

::: test 12 · Sobre el tratamiento de JSON y XML en PHP se puede decir:
a) `json_decode($texto, true)` convierte una cadena JSON en un array asociativo PHP
b) `json_encode($valor)` serializa un array u objeto PHP a una cadena en formato JSON
c) `SimpleXMLElement` permite parsear y recorrer documentos XML en PHP de forma orientada a objetos
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Cuando `file_get_contents()` descarga un servicio Web JSON o XML como string, en PHP se procesa habitualmente con `json_decode()` o con `SimpleXMLElement` / `DOMDocument`.
:::

::: test 13 · Sobre la programación orientada a objetos en PHP (`__construct`, `__destruct` y `$this`) se puede decir:
a) El método mágico `__construct()` se ejecuta automáticamente al instanciar un objeto con `new`
b) La pseudo-variable `$this` hace referencia al objeto actual dentro de sus métodos de instancia
c) El método `__destruct()` se invoca cuando el objeto deja de tener referencias o finaliza el script
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
En PHP, a diferencia de Java o C#, los constructores no llevan el nombre de la clase sino `__construct()`, y el acceso a atributos/métodos de la propia instancia usa `$this->miembro`.
:::

::: test 14 · Sobre los modificadores de visibilidad `public`, `protected` y `private` en clases de PHP se puede decir:
a) `public` permite acceder al miembro desde cualquier lugar del código
b) `protected` restringe el acceso a la propia clase y a las subclases que la heredan con `extends`
c) `private` restringe el acceso únicamente a la clase donde se declara el miembro
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Estos tres niveles de encapsulación se utilizan tanto en las clases de dominio como en el patrón DAO (*Data Access Object*) estudiado con `mysqli` y `PDO`.
:::

::: test 15 · Sobre la diferencia entre `include` y `require` (y sus variantes `_once`) en PHP se puede decir:
a) Si el archivo incluido no existe, `include` emite una advertencia (`warning`) y el script continúa, mientras que `require` provoca un error fatal y detiene la ejecución
b) Las variantes `include_once` y `require_once` evitan incluir el mismo archivo más de una vez en la petición
c) Ambas permiten modularizar cabeceras, configuraciones de conexión y clases en distintos archivos `.php`
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Usar `require_once` es la práctica estándar para cargar ficheros críticos de configuración o clases base sin riesgo de redeclaración ni de continuar sin ellos.
:::

::: test 16 · Sobre el manejo de archivos en servidor con `fopen()`, `fread()`, `fwrite()` y `fclose()` en PHP se puede decir:
a) `fopen()` abre un archivo en un modo determinado (`"r"` lectura, `"w"` escritura, `"a"` añadir al final) devolviendo un recurso manejador
b) `fwrite()` escribe contenido sobre el archivo abierto y `fread()` lee una cantidad de bytes indicada
c) `fclose()` cierra el descriptor de archivo liberando el recurso del sistema
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Mientras `file_get_contents()` lee un archivo entero en una sola llamada, la familia `fopen`/`fread`/`fwrite`/`fclose` permite operar secuencialmente con control de modo y posición.
:::

::: test 17 · Sobre la secuencia correcta para ejecutar una consulta preparada segura en MySQLi se puede decir:
a) Primero se prepara la plantilla SQL con marcadores `?` mediante `prepare()`, luego se enlazan los valores y tipos con `bind_param()` y después se ejecuta con `execute()`
b) `bind_param()` recibe una cadena de tipos (`s` string, `i` entero, `d` double, `b` blob) seguida de las variables a enlazar
c) El envío separado de plantilla y parámetros impide que la entrada del usuario altere la estructura de la sentencia SQL
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Este flujo refuerza la pregunta P21 del control: `mysqli::prepare()` separa la compilación de la sentencia SQL de los datos externos introducidos por el usuario.
:::

::: test 18 · Al ejecutar una consulta `SELECT` con `mysqli::query()` y obtener un objeto `mysqli_result`:
a) El método `fetch_assoc()` devuelve la siguiente fila como un array asociativo indexado por los nombres de columna
b) La propiedad `num_rows` indica cuántas filas devolvió la consulta
c) Devuelve `null` (o `false` en versiones/casos sin más filas) cuando se han recorrido todas las filas del resultado
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Aunque `mysqli::query()` devuelve un objeto (`mysqli_result` en `SELECT`), sus filas se extraen cómodamente en bucle `while ($fila = $resultado->fetch_assoc())`.
:::

::: test 19 · Sobre las diferencias entre `mysqli` y `PDO` en PHP se puede decir:
a) `mysqli` está diseñada específicamente para MySQL/MariaDB, mientras que `PDO` es una capa de abstracción genérica para múltiples SGBD mediante distintos drivers
b) `PDO` ofrece únicamente una interfaz orientada a objetos, mientras que `mysqli` dispone de interfaz orientada a objetos y procedimental
c) `PDO` admite marcadores con nombre (`:usuario`) además de marcadores posicionales (`?`) en consultas preparadas
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
Ambas extensiones soportan sentencias preparadas y transacciones, pero `PDO` facilita cambiar de motor de base de datos modificando el DSN de conexión.
:::

::: test 20 · Sobre buenas prácticas de seguridad en aplicaciones web PHP al mostrar datos y almacenar contraseñas se puede decir:
a) `htmlspecialchars()` escapa caracteres especiales HTML (`<`, `>`, `&`, `"`) para prevenir ataques XSS al imprimir datos de usuario
b) `password_hash()` genera un resumen criptográfico seguro con sal aleatoria para almacenar contraseñas, verificable con `password_verify()`
c) Nunca deben almacenarse contraseñas en texto plano ni concatenarse entradas de usuario directamente en SQL
d) Las respuestas a, b y c son correctas
e) Las respuestas a, b y c son incorrectas
---
**Correcta: d) Las respuestas a, b y c son correctas.**
La combinación de consultas preparadas (`prepare()`), escape de salida HTML (`htmlspecialchars()`) y hash seguro de contraseñas (`password_hash()`) cubre los pilares básicos de seguridad en el servidor PHP.
:::
