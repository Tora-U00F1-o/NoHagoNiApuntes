---
asignatura: Software y Estándares para la Web
titulo: El lenguaje PHP
resumen: Historia y fundamentos de PHP, tipos, variables, operadores, control, arrays, funciones, objetos, superglobales, métodos mágicos, clonación, memoria y consumo de servicios web.
fuente: 2-Lenguaje-PHP.pdf
---

# El lenguaje PHP

## Contenido

- [Objetivos y materiales](#objetivos-y-materiales)
- [Historia y estadísticas del documento](#historia-y-estadisticas-del-documento)
- [Características, usos y Laravel](#caracteristicas-usos-y-laravel)
- [PHP dentro de HTML](#php-dentro-de-html)
- [Versión, configuración, fecha y hora](#version-configuracion-fecha-y-hora)
- [Tipos y variables](#tipos-y-variables)
- [Ámbito de las variables](#ambito-de-las-variables)
- [Constantes y expresiones](#constantes-y-expresiones)
- [Operadores](#operadores)
- [Precedencia y asociatividad](#precedencia-y-asociatividad)
- [Estructuras de control](#estructuras-de-control)
- [Arrays](#arrays)
- [Funciones y excepciones](#funciones-y-excepciones)
- [Clases y objetos](#clases-y-objetos)
- [Variables predefinidas y formularios](#variables-predefinidas-y-formularios)
- [Sesiones, cookies y archivos subidos](#sesiones-cookies-y-archivos-subidos)
- [Métodos mágicos](#metodos-magicos)
- [Asignación y clonación de objetos](#asignacion-y-clonacion-de-objetos)
- [Gestión de memoria](#gestion-de-memoria)
- [Consumo de servicios web](#consumo-de-servicios-web)
- [Cómo estudiar los ejercicios originales](#como-estudiar-los-ejercicios-originales)
- [Repaso y ejercicio resuelto](#repaso-y-ejercicio-resuelto)
- [Discrepancias y límites de la fuente](#discrepancias-y-limites-de-la-fuente)
- [Bibliografía y cobertura](#bibliografia-y-cobertura)

## Objetivos y materiales

PHP permite escribir el programa que el servidor ejecuta antes de responder al navegador. Este tema pasa de la sintaxis básica a la organización con funciones y objetos, y después a la información de una petición, el estado entre peticiones y la memoria del programa. Desarrolla las [117 páginas del PDF](2-Lenguaje-PHP.pdf), de B. Cristina Pelayo García-Bustelo y Juan Manuel Cueva Lovelle.

La [colección original de ejercicios](ejemplos.md) contiene **144 archivos** y se conserva junto a este tema, compartida con [PHP y MySQL](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql). Los fragmentos adaptados se identifican; los archivos aportados mantienen sus bytes. Las referencias de página indican la posición real dentro del PDF.

## Historia y estadísticas del documento

### Evolución presentada por el profesor

| Fecha del PDF | Hito | Aportación destacada |
|---|---|---|
| 1994 | PHP/FI, Rasmus Lerdorf | Herramientas para su página personal y seguimiento de visitas del currículum; origen de Personal Home Page Tools |
| 1995 | Personal Home Page Construction Kit | Sintaxis próxima a C y Perl |
| 1996 | PHP/FI 2.0 | Bases de datos, cookies y funciones de usuario |
| 1998 | PHP 3.0, Hypertext Preprocessor | Reescritura del analizador con Andi Gutmans y Zeev Suraski; objetos, APIs, protocolos y extensibilidad |
| 1999 | Motor Zend | El nombre combina ZEev y ANDi |
| 2000 | PHP 4.0 | Zend, rendimiento, sesiones HTTP, buffers de salida y nuevas construcciones |
| 2004 | PHP 5.0 | Zend Engine 2.0, nuevo modelo de objetos, mejor soporte de bases de datos, XML, SOAP, iteradores y excepciones |
| Sin publicación | PHP 6.0 | El PDF indica que no se publicó y que mejoras pasaron a versiones de PHP 5 |
| 2015 | PHP 7.0 | Rendimiento y evolución de tipos y excepciones |
| 2020 | PHP 8.0 | Continuación de la evolución del lenguaje y del sistema de tipos |

La página 5 asocia el lanzamiento de PHP 3 con más de 70.000 instalaciones y un 10 % de servidores web. Son cifras atribuidas al relato histórico del documento. [Páginas 4-8](2-Lenguaje-PHP.pdf#page=4).

::: aviso Versiones y fechas del material
La página 8 agrupa características de distintas revisiones bajo PHP 7 y PHP 8, y declara «PHP 8.6.0 (19-noviembre-2026)» como última versión, con una lista de novedades. Estos apuntes conservan esa afirmación como contenido del PDF, **sin verificarla ni usarla como recomendación de instalación**. Tampoco se atribuyen automáticamente enums, Fibers, readonly, intersecciones o final a la primera versión de la familia que aparece en ese listado. La página 26 muestra además una ejecución identificada como PHP 8.2.35: las capturas no describen un único entorno uniforme.
:::

### Lectura de las capturas estadísticas

El profesor remite a W3Techs para el uso de lenguajes y de versiones de PHP. La primera captura muestra PHP con **68,0 %** dentro de la métrica representada; la segunda muestra, entre los sitios con PHP, versión 8 con **68,3 %**, versión 7 con **24,4 %**, versión 5 con **7,2 %** y versión 4 con **0,1 %**. Son valores de las capturas, no una consulta actual. [Páginas 10-12](2-Lenguaje-PHP.pdf#page=10).

![Captura de W3Techs que compara porcentajes de uso de lenguajes del servidor, encabezada por PHP.](figuras/pagina-010-estadisticas-uso.png)

**Figura original, [página 10](2-Lenguaje-PHP.pdf#page=10).** Su pie habla de sitios que utilizan los lenguajes del servidor y advierte que un sitio puede usar más de uno. Por eso las categorías no tienen que sumar 100 %. No debe interpretarse el porcentaje como proporción de todos los programas o desarrolladores.

![Captura de distribución de versiones de PHP con cuatro barras para las versiones 8, 7, 5 y 4.](figuras/pagina-011-estadisticas-versiones.png)

**Figura original, [página 11](2-Lenguaje-PHP.pdf#page=11).** La población de esta figura son sitios que utilizan PHP. La página 12 añade ejemplos de sitios y menciona el Campus Virtual de la Universidad de Oviedo con Moodle, Apache, MySQL y PHP, como descripción del material docente.

## Características, usos y Laravel

PHP se presenta como lenguaje de **código abierto**, multiplataforma, orientado al desarrollo web y a los scripts. El PDF cita Apache e IIS y distingue tres ámbitos de uso. [Páginas 15-18](2-Lenguaje-PHP.pdf#page=15).

| Uso | Ejecución | Elementos que necesita según el PDF |
|---|---|---|
| Scripts del servidor | PHP genera HTML y lo envía al cliente | Analizador PHP, servidor web y navegador |
| Línea de comandos | Tareas de cron o del planificador de Windows | Analizador PHP |
| Escritorio | Mediante extensiones; se cita PHP-GTK para PHP 5 | La extensión correspondiente; el PDF lo considera un uso menos adecuado |

El tema admite programación **procedimental, funcional y orientada a objetos**, incluso combinada. Enumera soporte de bases de datos y protocolos como LDAP, IMAP, SNMP, NNTP, POP3 y HTTP, además de COM en Windows e integración con objetos Java. Para procesamiento de texto y XML cita expresiones regulares, DOM, libxml, SimpleXML, XMLReader y XMLWriter. Las más de 150 extensiones mencionadas son una cifra del documento, no un inventario actualizado.

La [página 19](2-Lenguaje-PHP.pdf#page=19) introduce **Laravel** como framework que simplifica tareas comunes. Organiza rutas y controladores; usa **Eloquent ORM** para acceso relacional y **Blade** para vistas; ofrece migraciones y seeders para la base de datos, y herramientas de autenticación, protección CSRF y cifrado. También cita Forge, Vapor y Nova. El PDF lo describe como el framework PHP más utilizado, sin aportar aquí una comparación metodológica: lo relevante para estudiar es el papel de cada componente, no tomar esa clasificación como medición actual.

## PHP dentro de HTML

El código puede aparecer en distintos puntos del documento entre **`<?php` y `?>`**. Puede haber varios bloques y varias instrucciones por bloque; las instrucciones se separan con `;`. El intérprete procesa PHP y el navegador recibe el resultado. [Páginas 20-24](2-Lenguaje-PHP.pdf#page=20).

```php title="hola.php" origen="adaptación del ejemplo de las páginas 23-24"
<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Hola</title></head>
<body>
<h1>Hola.php</h1>
<?php echo "<p>¡Hola mundo!</p>"; ?>
</body>
</html>
```

El cuerpo de respuesta contiene `<p>¡Hola mundo!</p>` en el lugar del bloque PHP. `echo` produce salida; el operador **`.` concatena cadenas**. Se han normalizado las comillas tipográficas y eliminado el separador redundante del original; el objetivo del ejemplo es comparar fuente y resultado.

Los comentarios admiten `//` y `#` para una línea, y `/* ... */` para varias. El comentario documenta el código, pero no forma parte del texto emitido por `echo`.

## Versión, configuración, fecha y hora

**`phpversion()`** devuelve la versión del intérprete instalado. **`phpinfo()`** genera información sobre la configuración. Los [ejercicios 000](Ejercicios-PHP/SEW/000-Version.php) y las [páginas 25-27](2-Lenguaje-PHP.pdf#page=25) comparan código y salida. El propio PDF advierte que esa información del servidor no debe dejarse públicamente expuesta.

**`time()`** devuelve el instante como segundos desde las 00:00:00 GMT del 1 de enero de 1970. El ejemplo propone ejecutar varias veces `tiempo.php` para ver cómo cambia el resultado. **Explicación didáctica:** dos peticiones efectuadas dentro del mismo segundo pueden dar el mismo valor; el ejemplo muestra dependencia del momento de ejecución, no un incremento obligatorio por petición. [Páginas 28-29](2-Lenguaje-PHP.pdf#page=28).

Los ejercicios [002-FechaHora](Ejercicios-PHP/SEW/002-FechaHora.php) y [003-FechaHoraSpain](Ejercicios-PHP/SEW/003-FechaHoraSpain.php) desarrollan la presentación de fechas y horas y la configuración correspondiente de zona horaria.

## Tipos y variables

El PDF agrupa los tipos en tres familias. Esta es su clasificación docente; los puntos suspensivos indican que no pretende ser una especificación exhaustiva. [Páginas 31 y 68](2-Lenguaje-PHP.pdf#page=31).

| Familia | Tipos citados | Idea de estudio |
|---|---|---|
| Escalares | `boolean`, `integer`, `float`, `string` | Valores lógicos, enteros, reales y cadenas |
| Compuestos | `array`, `object`, `callable`, `iterable` | Colecciones, objetos y valores invocables o recorribles |
| Especiales | `null`, `resource` | Ausencia de valor y recursos gestionados por el intérprete |

Las variables se escriben con **`$` delante del nombre**, distinguen mayúsculas de minúsculas y, en la regla simplificada del PDF, siguen `[a-zA-Z_][a-zA-Z0-9_]*`: empiezan por letra o subrayado, seguidos de letras, dígitos o subrayados. Así, `$_9` es válido y `$9nombre` no cumple esa regla. [Páginas 33-37](2-Lenguaje-PHP.pdf#page=33).

PHP determina el tipo asociado al valor durante las asignaciones; una misma variable puede pasar de entero a cadena. `gettype()`, `is_array()`, `is_float()`, `is_int()`, `is_object()` e `is_string()` permiten inspeccionarlo. `var_dump()` muestra tipo y valor; para arrays recorre su estructura.

```php title="Asignación por valor y por referencia" origen="adaptación de las páginas 34 y 48"
$a = 5;
$copia = $a;
$alias = &$a;
$a = 33;
echo $copia; // 5
echo $alias; // 33
```

La asignación ordinaria de estos valores conserva independencia observable entre variables. Con **`=&`** se establece una referencia: `$alias` y `$a` dan acceso a los mismos datos. La asignación de objetos tiene un comportamiento específico que se desarrolla más adelante; no se debe deducir que `$objeto2 = $objeto1` clona el objeto.

::: aviso Variables sin definir
La página 34 asocia una variable no definida a `null`, pero la página 37 advierte que leerla provoca un diagnóstico. No se debe estudiar esto como autorización para usar variables sin inicializar: la ausencia de definición y una asignación explícita de `null` son situaciones diferentes.
:::

## Ámbito de las variables

El **ámbito** es la zona del programa donde una variable es accesible. La [página 38](2-Lenguaje-PHP.pdf#page=38) distingue variables globales, locales de función, `global`, `static` y miembros de clase.

| Elemento | Interpretación para los ejemplos |
|---|---|
| Variable fuera de funciones | Pertenece al ámbito global |
| Variable dentro de una función | Es local a esa función |
| `global $nombre` dentro de una función | Permite referirse a la variable global correspondiente |
| `static` dentro de una función | Conserva su valor entre llamadas en la ejecución del script |
| `$this->propiedad` | Acceso a la propiedad del objeto actual |
| `self::CONSTANTE`, `self::$propiedad` | Acceso a miembros de la propia clase |

::: aviso Formulaciones generales de la diapositiva
La página 38 menciona «ámbito de bloque» y afirma que una global puede usarse desde cualquier parte. **Aclaración didáctica:** las llaves de `if` o `for` no crean por sí solas un ámbito local independiente en estos ejemplos PHP; las funciones sí tienen su ámbito y requieren el acceso global indicado. Tampoco debe confundirse un `static` local con persistencia entre peticiones HTTP: esa continuidad se estudia con sesiones.
:::

## Constantes y expresiones

Una constante da nombre a un valor que no se reasigna como una variable. Se escribe sin `$`; por convención, en mayúsculas. Se define mediante **`const`** o **`define()`** y el PDF usa la misma regla simplificada de nombres que para identificadores. [Páginas 40-43](2-Lenguaje-PHP.pdf#page=40).

```php title="Constantes" origen="ejemplo del PDF con formato normalizado"
const SALUDO = "Hola";
define("CONTADOR", 33);
echo SALUDO;
echo CONTADOR;
```

Una **expresión** produce un valor. Las variables, las constantes y las llamadas a funciones pueden formar expresiones mayores. En `$a = ($b = 4) + 5`, la asignación interna deja `$b` en 4 y aporta ese valor a la suma; `$a` termina en 9. El [ejercicio 001](Ejercicios-PHP/SEW/001-Variables.php) muestra constantes, tipos, arrays, `empty()`, `var_dump()` y `print_r()`.

## Operadores

Los operadores transforman o comparan valores. El tema los desarrolla por familias en las [páginas 45-54](2-Lenguaje-PHP.pdf#page=45).

| Familia | Operadores y significado |
|---|---|
| Aritméticos | `+$a`, `-$a`, suma `+`, resta `-`, producto `*`, división `/`, módulo `%`, potencia `**` |
| Asignación | `=`, combinación con aritméticos como `+=`, concatenación con `.=` |
| Referencia | `$variable = &$otra` |
| Bit a bit | AND `&`, OR `\|`, XOR `^`, NOT `~`, desplazamientos `<<` y `>>` |
| Comparación | `==`, `!=`, `<>`, `<`, `>`, `<=`, `>=` |
| Identidad | `===` exige igualdad de valor y tipo; `!==` expresa no identidad |
| Condicional | `condicion ? valorSiVerdadera : valorSiFalsa` |
| Incremento y decremento | `++$a`, `--$a`, `$a++`, `$a--` |
| Lógicos | `and`, `or`, `xor`, `!`, `&&`, `\|\|` |
| Arrays | Unión `+`, igualdad `==`, identidad `===` y sus negaciones |

En el incremento **prefijo**, la expresión usa el valor ya incrementado; en el **postfijo**, usa el valor anterior y después deja incrementada la variable. **Ejemplo didáctico:** con `$a = 5`, `$b = $a++` deja `$b = 5` y `$a = 6`; con `$b = ++$a`, ambos quedan en 6.

La concatenación no agrega espacios automáticamente. La página 47 escribe `"Hola"` y después `.="mundo"`, pero comenta «Hola mundo»; con esos literales el resultado es **`Holamundo`**. Para obtener el espacio hay que incluirlo en una cadena.

**Aclaración didáctica sobre arrays:** la unión no equivale a concatenar dos listas; conserva los valores del operando izquierdo cuando coincide una clave. La identidad exige también correspondencia de claves, orden y tipos, además de valores. La descripción abreviada de la página 54 no debe reducirse a «contener los mismos valores».

## Precedencia y asociatividad

La **precedencia** determina cómo se agrupan operadores distintos; la **asociatividad** resuelve agrupaciones de operadores con la misma prioridad. No sustituyen a los paréntesis cuando la intención no resulta clara. [Páginas 55-58](2-Lenguaje-PHP.pdf#page=55).

![Tabla original de precedencia con paréntesis, potencia, aritmética, concatenación, comparación, lógica y asignación.](figuras/pagina-055-precedencia-operadores.png)

**Figura original, [página 55](2-Lenguaje-PHP.pdf#page=55).** Presenta un orden resumido; por ejemplo, el producto se agrupa antes que la suma, y la suma antes que la concatenación en la tabla. `??` aparece como operador de coalescencia nula.

![Tabla original de asociatividad que diferencia agrupación por la izquierda, por la derecha y operadores no asociativos.](figuras/pagina-056-asociatividad-operadores.png)

**Figura original, [página 56](2-Lenguaje-PHP.pdf#page=56).** Destaca potencia y asignación agrupadas desde la derecha; aritmética y concatenación desde la izquierda; comparaciones y ternario de PHP 8 como no asociativos. `and` y `or` aparecen con prioridad baja, por debajo de asignación. La tabla coloca `xor` después de `or`: se conserva como figura de la fuente y no se usa para resolver cadenas mixtas sin paréntesis.

```php title="Expresión compleja" origen="página 58, reescrita con paréntesis didácticos"
$a = 10;
$b = 5;
$c = 2;
$resultado = (($a + ($b * $c)) > 15) && ($a > $b);
var_dump($resultado); // bool(true)
```

Primero `5 * 2` vale 10; después `10 + 10` vale 20. Las comparaciones `20 > 15` y `10 > 5` son verdaderas, por lo que su conjunción también lo es.

::: aviso Resultado contradictorio en la página 57
El PDF comenta `Resultado: 53` para `$texto = "Resultado: " . 5 + 3;`. Esa salida no se deduce de la precedencia de la página 55. La variante que el propio documento propone, `$texto = "Resultado: " . (5 + 3);`, expresa inequívocamente **`Resultado: 8`**. Se conserva la discrepancia y se utiliza la variante con paréntesis, sin atribuir la salida errónea a una versión concreta.
:::

## Estructuras de control

Las estructuras de selección deciden qué instrucciones ejecutar; los bucles repiten un cuerpo. [Páginas 60-66](2-Lenguaje-PHP.pdf#page=60).

| Construcción | Comportamiento |
|---|---|
| `if`, `else` | Ejecutan una rama según la condición |
| `elseif` / `else if` | Prueban condiciones adicionales |
| `switch`, `case`, `default` | Seleccionan por valor; el PDF indica comparación `==`, sin exigir identidad de tipo |
| `break` en `switch` | Sale del bloque y evita continuar por los casos siguientes |
| `while` | Comprueba antes de cada iteración; puede no ejecutar el cuerpo |
| `do ... while` | Comprueba después del cuerpo; lo ejecuta al menos una vez |
| `for` | Reúne inicialización, condición y actualización |
| `foreach ($array as $valor)` | Recorre valores |
| `foreach ($array as $clave => $valor)` | Recorre claves y valores |

```php title="Recorrido" origen="ejemplo didáctico basado en las páginas 64-65"
$temperaturas = array("Madrid" => 37, "Barcelona" => 33);
foreach ($temperaturas as $ciudad => $temperatura) {
    echo $ciudad . ": " . $temperatura . "\n";
}
```

El resultado asocia cada nombre de ciudad a su temperatura. El índice numérico de un `for` y la clave de un `foreach` no tienen por qué representar lo mismo.

La sintaxis alternativa usa **`:`** y un cierre como `endif;`, `endfor;`, `endforeach;`, `endswitch;` o `endwhile;`. Por ejemplo, `foreach ($temperaturas as $valor): ... endforeach;`. La página 65 omite los dos puntos y algunos separadores en sus esquemas; no deben copiarse literalmente como programas completos. Los originales [004-Bucles](Ejercicios-PHP/SEW/004-Bucles.php) y [005-Alternativas](Ejercicios-PHP/SEW/005-Alternativas.php) permiten estudiar selección y repetición.

## Arrays

Los arrays guardan colecciones y son **dinámicos**. El PDF distingue indexados, asociativos y multidimensionales. [Páginas 69-71](2-Lenguaje-PHP.pdf#page=69).

```php title="Tres formas de organizar datos" origen="adaptación de las páginas 70-71"
$mediciones = array(15, 43, 56);
$mediciones[1] = 33; // El segundo elemento cambia de 43 a 33.

$temperatura = array("Madrid" => 37, "Barcelona" => 33);
$temperatura["Madrid"] = 40;
$temperatura["Santander"] = 29; // Nueva pareja clave-valor.

$meteorologia = array(
    "Madrid" => array("temperatura" => 37, "precipitaciones" => 607.77),
    "Barcelona" => array(
        "temperatura" => 33,
        "precipitaciones" => 205.5,
        "indiceUVA" => 8
    )
);
var_dump($meteorologia);
```

En un array indexado de este ejemplo, las posiciones empiezan en 0. En uno asociativo se accede mediante una clave significativa; asignar una clave nueva amplía la colección. En el multidimensional, el valor de una posición es otro array: `$meteorologia["Barcelona"]["indiceUVA"]` da 8. La adaptación añade el `=` y la coma que faltan en la página 71, y normaliza comillas.

## Funciones y excepciones

Una función definida por el usuario agrupa instrucciones bajo un nombre, recibe parámetros y puede devolver un valor mediante **`return`**. Se declara con `function nombre($arg1, $arg2) { ... }` y se invoca con los argumentos correspondientes. [Páginas 73-74](2-Lenguaje-PHP.pdf#page=73).

El [ejercicio 008](Ejercicios-PHP/SEW/008-CodigoPHP.php) compara una función sin parámetros, una que muestra datos recibidos y una suma con retorno. `suma(27, 5)` devuelve 32; `suma(27, -5)` devuelve 22. Su modificación de `$a` es local al parámetro pasado por valor.

```php title="Factorial" origen="adaptación del ejercicio 009 citado en la página 74"
function factorial($n) {
    if ($n < 0) return "No existe el factorial de un número negativo";
    if ($n == 0) return 1;
    if ($n > 1) return $n * factorial($n - 1);
    return $n;
}
```

Para los enteros no negativos del ejemplo, los casos base detienen la recursión y `factorial(4)` devuelve 24. Para `-20`, el original devuelve un mensaje. **Límite del ejemplo:** no valida aquí entradas fraccionarias ni ofrece una función matemática general para cualquier tipo de dato.

El tema cita funciones predefinidas para disco, texto, HTML, JSON y XML: `diskfreespace()`, `fopen()`, `fclose()`, `feof()`, `fgets()`, `readfile()` y `file_get_contents()`. El desarrollo de archivos pertenece al tema siguiente. La página 74 escribe `fclos()` en una lista; se identifica como errata de `fclose()`.

El [ejercicio 016](Ejercicios-PHP/SEW/016-CodigoPHP.php) muestra `eval()` con una expresión y captura un `DivisionByZeroError` en `try/catch`. El propio archivo desaconseja `eval()` porque ejecuta código PHP arbitrario. Se estudia como demostración proporcionada, no como solución necesaria para una calculadora o para evaluar entradas del usuario.

## Clases y objetos

Una clase declara propiedades y métodos; **`new`** crea instancias. El constructor se llama **`__construct()`**, con dos subrayados iniciales, y `$this` se refiere al objeto actual. [Páginas 76-80](2-Lenguaje-PHP.pdf#page=76).

| Visibilidad | Alcance de acceso, como aclaración didáctica de los ejemplos |
|---|---|
| `public` | Miembro accesible desde el exterior |
| `protected` | Acceso desde la clase y sus derivadas |
| `private` | Acceso desde la clase que lo declara |

**`extends`** expresa herencia; el PDF señala que no hay herencia múltiple de clases. Si la clase derivada define su constructor, el ejemplo invoca explícitamente **`parent::__construct()`** para inicializar la parte heredada. `include` o `require` permiten incorporar el archivo que contiene una definición.

**`self` se refiere a la clase**, no al objeto. Se utiliza para constantes, propiedades estáticas y métodos estáticos. Por eso se distingue `$this->modelo` de `self::$numeroVehiculosProducidos` y `self::PAISFABRICACION`.

El [ejercicio 015, código original](Ejercicios-PHP/SEW/015-CodigoPHP.php) define `Vehiculo` y `Camion extends Vehiculo`. Cada vehículo tiene matrícula, modelo, propietario y bastidor; el contador estático se comparte. El constructor de `Camion` llama al de `Vehiculo`, añade la carga y redefine `ver()` usando `parent::ver()`. La secuencia crea cuatro vehículos y un camión: el contador alcanza **5**. Cambiar el propietario de un vehículo modifica esa instancia, no las demás.

El [ejercicio 021](Ejercicios-PHP/SEW/021-CodigoPHP.php) implementa una **pila LIFO** con un array heterogéneo y capacidad por defecto 5. `apilar()` agrega por el inicio con `array_unshift()`; `desapilar()` extrae del inicio con `array_shift()`. Si se intenta superar la capacidad o desapilar en vacío, lanza una excepción. La capacidad no equivale a la longitud actual, y LIFO significa que el último valor introducido es el primero que sale.

## Variables predefinidas y formularios

Las variables predefinidas aportan información del entorno y de las peticiones. El PDF destaca las **superglobales**, accesibles desde los distintos ámbitos sin declarar `global`. [Páginas 82-86](2-Lenguaje-PHP.pdf#page=82).

| Variable | Información empleada en el material |
|---|---|
| `$GLOBALS` | Variables del ámbito global |
| `$_SERVER` | Servidor y ejecución; por ejemplo `SERVER_NAME`, `PHP_SELF` e información del cliente |
| `$_GET` | Parámetros de la consulta de la URL |
| `$_POST` | Campos de formularios recibidos por POST en los formatos tratados |
| `$_REQUEST` | Datos de petición reunidos según la configuración |
| `$_FILES` | Información de archivos subidos |
| `$_ENV` | Entorno |
| `$_COOKIE` | Cookies recibidas |
| `$_SESSION` | Datos de sesión |

La página 83 enumera además `$php_errormsg`, `$HTTP_RAW_POST_DATA`, `$http_response_header`, `$argc` y `$argv`. **Límite:** no todos los elementos de esa lista son arrays superglobales ni tienen disponibilidad uniforme entre versiones y contextos; algunos corresponden a mecanismos históricos. No se infiere que estén presentes en cualquier instalación.

Los [ejercicios 017-POST](Ejercicios-PHP/SEW/017-Formulario-POST.php) y [018-GET](Ejercicios-PHP/SEW/018-Formulario-GET.php) usan arrays asociativos para leer campos por su atributo `name`. Comprueban nombre y apellidos no vacíos, una opción elegida y el formato de correo mediante `filter_var()`. El [010-Server](Ejercicios-PHP/SEW/010-Server.php) muestra datos de `$_SERVER`; el [007-IPcliente](Ejercicios-PHP/SEW/007-IPcliente.php) relaciona la petición con información del cliente.

::: aviso Comentarios de los ejercicios sobre HTTP
Algunos archivos dicen que POST manda los datos «a través de la cabecera» y que no hay restricciones de tamaño. **Aclaración didáctica:** los formularios POST tratados envían sus datos en el cuerpo de la petición; la configuración puede limitar su tamaño. Elegir POST no cifra el intercambio. Se conservan los comentarios originales, pero no se adoptan como definición correcta del protocolo.
:::

## Sesiones, cookies y archivos subidos

### Estado entre peticiones

El [contador 023](Ejercicios-PHP/SEW/023-Contador.php) usa `$_SESSION['contador']`: si ya existe lo incrementa; si no, empieza en 1. La página envolvente inicia la sesión con `session_start()` antes de emitir HTML. El [028-RegistroAcontecimientos](Ejercicios-PHP/SEW/028-RegistroAcontecimientos.php) conserva información de interacción mediante sesión. Son los ejemplos de continuidad entre peticiones citados en la página 85.

Las **cookies** se establecen mediante `setcookie()` y se leen desde `$_COOKIE` cuando llegan en una petición posterior. El [ejercicio 024](Ejercicios-PHP/SEW/024-Cookies.php) muestra la secuencia servidor, almacenamiento en el navegador y reenvío. Para eliminar una cookie, su ejemplo usa una expiración pasada. «Primera línea» en los comentarios significa, en términos del intercambio, **antes de enviar la salida que impediría modificar cabeceras**.

**Explicación didáctica:** la sesión conserva los datos de aplicación en el servidor; la cookie del ejemplo conserva información en el cliente y vuelve con sus peticiones. Ninguna de las dos debe confundirse con una variable local de una función.

### Subida de uno o varios archivos

Los ejercicios [019](Ejercicios-PHP/SEW/019-CargarArchivoCliente.php) y [020](Ejercicios-PHP/SEW/020-CargarMultiplesArchivosCliente.php) usan un formulario POST con **`enctype="multipart/form-data"`**. El control de archivo determina la clave en `$_FILES`; el segundo ejemplo permite varios archivos.

| Dato de `$_FILES` | Significado en el ejemplo |
|---|---|
| `name` | Nombre indicado para el archivo |
| `tmp_name` | Ruta del archivo temporal recibido en el servidor |
| `size` | Tamaño en bytes |
| `type` | Tipo MIME declarado en la subida |
| `error` | Código de resultado de la carga |

**Aclaración didáctica del código aportado:** `tmp_name` ya pertenece al servidor, no es una ruta que permita a PHP leer libremente el disco del usuario. La comprobación de que `type` empieza por `text` es una simplificación del ejercicio, no una validación completa del contenido. El comentario del 019 repite `UPLOAD_ERR_OK` para el valor 1; `OK` corresponde a **0**, mientras 1 identifica exceso del límite configurado.

Los ejercicios 022, 025, 026 y 027 aplican formularios, botones y objetos a calculadoras y botoneras. El llamado «CalculadoraDiabetica» se conserva como ejercicio de programación del material, sin convertir sus fórmulas en orientación sanitaria.

## Métodos mágicos

Los métodos mágicos empiezan por **`__`** y personalizan respuestas del objeto ante determinadas operaciones. No son nombres arbitrarios: se ejecutan en los eventos previstos por el lenguaje. [Páginas 88-89](2-Lenguaje-PHP.pdf#page=88).

| Método | Evento o finalidad descrita |
|---|---|
| `__construct()` | Construcción del objeto |
| `__destruct()` | Destrucción del objeto |
| `__call()` | Llamada a un método inaccesible o inexistente |
| `__callStatic()` | Variante para llamada estática |
| `__get()` | Lectura de una propiedad inaccesible o no definida |
| `__set()` | Escritura de una propiedad inaccesible |
| `__isset()` | Evaluación de `isset()` o `empty()` en una propiedad inaccesible |
| `__unset()` | Uso de `unset()` en una propiedad inaccesible |
| `__sleep()` | Preparación previa a la serialización |
| `__wakeup()` | Recuperación tras deserializar; la página 88 escribe «después de la serialización», una formulación imprecisa |
| `__toString()` | Conversión a cadena, incluida en la tabla visual y en el ejercicio |
| `__invoke()` | Uso del objeto como función, incluido en la tabla visual |

![Tabla de métodos mágicos y eventos que los activan en la demostración del tema.](figuras/pagina-089-metodos-magicos.png)

**Figura original, [página 89](2-Lenguaje-PHP.pdf#page=89).** Complementa la lista textual de la página 88 con conversión a cadena e invocación del objeto. La clonación se desarrolla en las páginas siguientes.

El [ejercicio 029](Ejercicios-PHP/SEW/029-CodigoPHP.php) define `PrototipoEstudiante` con arrays privados de propiedades y métodos. `__set()` guarda propiedades, `__get()` las recupera y `__call()` busca una función registrada. `agregarMetodo()` enlaza un `Closure` al objeto mediante `bindTo()` para usar `$this`. El ejemplo añade `matricular` y `ver` durante la ejecución, y usa `__toString()` con `echo $juan`. Si el método solicitado no está registrado, lanza `BadMethodCallException`. Es la demostración de metaprogramación del profesor, no una exigencia de diseñar todas las clases de esta forma.

## Asignación y clonación de objetos

Las [páginas 91-96](2-Lenguaje-PHP.pdf#page=91) distinguen tres situaciones: compartir un objeto, clonarlo superficialmente y clonar también los objetos que contiene.

| Operación | Resultado |
|---|---|
| `$p2 = $p1` | Dos variables acceden al mismo objeto |
| `$p2 = clone $p1` | Nuevo objeto con copia superficial de propiedades |
| `__clone()` que clona propiedades objeto | Permite independizar explícitamente esos objetos internos |

Con `$p2 = $p1`, cambiar `$p2->nombre` a `"Manuel"` hace que `$p1->nombre` también muestre `"Manuel"`. Con `clone`, los objetos exteriores son diferentes y un cambio en el nombre de la copia no altera el del original.

El caso cambia si `Persona` contiene un objeto `Direccion`. Un clonado superficial crea otra `Persona`, pero ambas propiedades `direccion` siguen accediendo a la misma dirección. Cambiar su ciudad a `"Gijón"` se observa desde ambas personas.

```php title="Clonar también la dirección" origen="adaptación de la página 95"
class Direccion {
    public string $ciudad;
}
class Persona {
    public string $nombre;
    public Direccion $direccion;

    public function __clone() {
        $this->direccion = clone $this->direccion;
    }
}
$p1 = new Persona();
$p1->nombre = "Juan";
$p1->direccion = new Direccion();
$p1->direccion->ciudad = "Oviedo";
$p2 = clone $p1;
$p2->direccion->ciudad = "Gijón";
echo $p1->direccion->ciudad; // Oviedo
echo $p2->direccion->ciudad; // Gijón
```

El método `__clone()` se aplica sobre la copia y reemplaza su dirección por otro objeto. **Explicación didáctica:** esto realiza la independencia necesaria para el ejemplo, pero no convierte mágicamente cualquier estructura arbitraria de objetos en una copia profunda completa. Hay que decidir qué objetos internos clonar.

## Gestión de memoria

### Valores, referencias internas y copy-on-write

El PDF introduce `zval` como representación interna asociada a valor, tipo e información de gestión de memoria. Usa un modelo de **conteo de referencias**: cuando dejan de existir accesos a un valor gestionado, puede liberarse su almacenamiento. [Páginas 98-101](2-Lenguaje-PHP.pdf#page=98).

La optimización **copy-on-write (COW)** retrasa la copia física de datos compartidos hasta que hace falta modificarlos. En el ejemplo de arrays, `$copia = $datos` no necesita duplicar inmediatamente todo el almacenamiento; al cambiar `$copia[0] = 999`, aparece la separación necesaria para mantener los valores independientes.

**Aclaración didáctica:** compartir almacenamiento como optimización no equivale a asignar con `=&`. Con COW, modificar la copia ordinaria del array no debe modificar el original. El modelo de las diapositivas tampoco implica que todos los escalares y todas las implementaciones internas tengan exactamente el mismo contador y la misma representación.

### Ciclos y recolector de basura

El conteo simple tiene un límite: **referencias circulares**. El material crea tres nodos cuyos enlaces forman `a → b → c → a`. Aunque se eliminen las variables externas, los nodos siguen enlazados dentro del ciclo. El recolector puede detectar esa estructura cuando ya no es alcanzable y recuperar su memoria; **`gc_collect_cycles()`** solicita una recolección. [Páginas 102-109](2-Lenguaje-PHP.pdf#page=102).

El [ejercicio 030](Ejercicios-PHP/SEW/030-CodigoPHP.php) desarrolla esta secuencia:

1. Mide memoria con `memory_get_usage()`.
2. Crea `range(1, 100000)` y vuelve a medir.
3. Asigna el array a otra variable y observa COW.
4. Modifica un elemento de la copia y mide la separación.
5. Hace `unset()` de ambos arrays.
6. Crea el ciclo de nodos, elimina las variables externas y compara memoria antes y después de `gc_collect_cycles()`.

![Salida original del ejercicio de memoria con medidas de arrays, copia diferida y liberación de nodos de una lista circular.](figuras/pagina-108-gestion-memoria.png)

**Figura original, [página 108](2-Lenguaje-PHP.pdf#page=108).** Ilustra el orden del experimento, no cifras que deban repetirse en cualquier equipo. Las capturas 103-107 muestran el código que produce esa salida.

`memory_get_peak_usage()` informa del máximo alcanzado y `memory_limit` limita la memoria del script. El destructor `__destruct()` permite observar la destrucción y liberar recursos asociados. **Discrepancia del ejemplo breve:** en la página 102 se llama al recolector manteniendo `$a`, `$b` y `$c`; esos objetos siguen siendo alcanzables. La secuencia ampliada y el archivo 030 sí eliminan primero las variables externas, que es lo que permite estudiar un ciclo abandonado.

## Consumo de servicios web

El servidor PHP puede actuar a su vez como cliente de otro servicio. La [página 111](2-Lenguaje-PHP.pdf#page=111) propone meteorología de OpenWeatherMap y fotografías de Flickr, con JSON, XML y una representación serializada de PHP.

| Ejercicio | Formato | Tratamiento que se estudia |
|---|---|---|
| [100-JSON-OpenWeatherMap](Ejercicios-PHP/SEW/100-JSON-OpenWeatherMap.php) | JSON | Descargar con `file_get_contents()` y decodificar con `json_decode()` |
| [101-XML-OpenWeatherMap](Ejercicios-PHP/SEW/101-XML-OpenWeatherMap.php) | XML | Descargar y procesar con `SimpleXMLElement` |
| [102-Objetos-PHP-Flickr](Ejercicios-PHP/SEW/102-Objetos-PHP-Flickr%20.php) | PHP serializado | Descargar y reconstruir la representación con `unserialize()` |
| [103-JSON-Flickr](Ejercicios-PHP/SEW/103-JSON-Flickr%20.php) | JSON | Decodificar y recorrer los datos de fotografías |

**Explicación didáctica:** descargar un texto no equivale todavía a tener un objeto utilizable. La conversión depende del formato pedido al proveedor. Los ejemplos requieren configuración, conectividad y condiciones del servicio; conservar sus fuentes no demuestra que esas direcciones sigan respondiendo igual. No se han ejecutado peticiones externas ni reutilizado claves de los ejemplos. El tratamiento de estos flujos se amplía en [PHP y MySQL](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-php-mysql#servicios-web-json-xml-y-php-serializado).

## Cómo estudiar los ejercicios originales

La página 22 explica que el profesor muestra el código fuente y su ejecución mediante un recurso didáctico que no debe trasladarse al código de las prácticas. Muchas páginas `NNN-Tema.php` leen `NNN-CodigoPHP.php` con `file()`, lo muestran con `htmlentities()` y lo evalúan con `eval()`.

Por eso **no todos los archivos `CodigoPHP.php` son programas autónomos**: muchos contienen fragmentos sin etiqueta `<?php`. El scraper 031 usa una organización distinta y ya contiene un documento completo. Los ejemplos 029 y 030 introducen construcciones que también exigen revisar el contexto de ejecución de la página envolvente. Se conservan esos archivos como originales, sin prometer que basta abrirlos individualmente.

Orden de lectura propuesto, a partir de los ejemplos citados por el PDF:

| Bloque | Archivos |
|---|---|
| Salida, tipos y tiempo | 000-003 |
| Control, disco e información del cliente | 004-007 y 010 |
| Funciones | 008-009 |
| Archivos y estructuras de datos | 011-014 y 021 |
| Objetos y evaluación | 015-016 |
| Formularios y subidas | 017-020 |
| Calculadoras, sesiones, cookies y botones | 022-028 |
| Métodos mágicos, memoria y scraper | 029-031 |
| Servicios externos | 100-103 |
| Persistencia con MySQL | 200-300, desarrollados en el tema siguiente |

El [inventario completo](ejemplos.md) enlaza los archivos y sus dependencias. El visor de apuntes es estático y no ejecuta PHP ni SQL; el procedimiento XAMPP del tema siguiente explica el entorno de ejecución docente.

## Repaso y ejercicio resuelto

**Ejercicio didáctico:** una persona tiene una dirección con ciudad `Oviedo`. Se hace una asignación ordinaria a otra variable y, por separado, un `clone` sin `__clone()`. Explica qué ocurre al cambiar la ciudad a `Gijón` desde cada nueva variable.

::: solucion Razonamiento
Con la asignación ordinaria se comparte la propia persona, por lo que el cambio es visible desde ambas variables. Con el clon superficial hay dos personas, pero comparten el objeto dirección y el cambio también es visible en ambas direcciones. Si `__clone()` clona la propiedad `direccion`, cada persona conserva su propio objeto y el original mantiene `Oviedo`.
:::

::: pregunta ¿Es lo mismo una asignación por referencia que COW?
No. `=&` permite que dos variables sean alias. COW permite mantener independencia semántica entre copias ordinarias mientras se retrasa una duplicación física hasta la modificación.
:::

::: pregunta ¿Qué diferencia hay entre `==` y `===`?
La identidad comprueba también el tipo. Para arrays hay que considerar además claves y orden, no solo el conjunto de valores.
:::

::: pregunta ¿Por qué una sesión se diferencia de un static local?
El static local conserva valor entre llamadas dentro de la ejecución del script. La sesión de los ejercicios permite conservar datos de aplicación entre peticiones HTTP.
:::

## Discrepancias y límites de la fuente

| Lugar | Precisión incorporada |
|---|---|
| Historia, p. 4 y 8 | La redacción mezcla Perl y CGI en C en el origen y agrupa novedades de varias versiones; no se reconstruye una cronología técnica más precisa sin otra fuente |
| Variables y ámbito, p. 34-38 | Se distingue variable no definida, `null`, global de función y llaves de control |
| Operadores, p. 47-58 | Se explican el espacio ausente en concatenación, el `;` omitido en p. 48, la descripción incompleta de arrays y la salida contradictoria de p. 57 |
| Sintaxis, p. 65 y 71 | Se añaden los `:` y separadores que faltan en los ejemplos adaptados |
| Variables predefinidas, p. 82-83 | La lista general no convierte cada nombre en superglobal vigente |
| Métodos mágicos, p. 88 | `__wakeup()` se relaciona con deserialización |
| Memoria, p. 98-109 | Modelo interno simplificado; recolección de ciclos tras perder los accesos externos; cifras dependientes del entorno |
| Ejercicios de formularios y subidas | Se precisan cuerpo POST, límites configurables y el código de carga 0 |

Las comillas tipográficas y los errores de espaciado de las diapositivas se normalizan en los bloques adaptados. La teoría procede del PDF; los ejercicios aportados sirven para desarrollar los ejemplos que el documento cita. Las observaciones de corrección se identifican expresamente y los originales no se reescriben.

## Bibliografía y cobertura

El profesor cita **Luke Welling y Laura Thomson, Desarrollo Web con PHP y MySQL**, quinta edición, Anaya, 2017, 656 páginas; original inglés de Pearson, 2016. Cita también **Jon Duckett, PHP & MySQL: Server-side Web**, Wiley, 14 de febrero de 2022, 668 páginas. [Páginas 113-114](2-Lenguaje-PHP.pdf#page=113).

Referencias conservadas del documento: [PHP](https://www.php.net/), [manual en español](https://www.php.net/manual/es/), [Zend](https://www.zend.com/), [FAQ](https://www.php.net/manual/es/faq.php), [bugs de PHP](https://bugs.php.net/), [PHP The Right Way](https://phptherightway.com/), [Laravel](https://laravel.com/) y [ejercicios del profesor](https://web.dptoinformatica.uniovi.es/cueva/php/index.html). Son referencias del material, no fuentes externas consultadas para ampliar el temario.

Se han revisado el texto y las páginas renderizadas del **PDF completo, páginas 1-117**, incluidos los cuadros de precedencia, asociatividad y métodos mágicos y las capturas de código y memoria. Se desarrollan historia (4-12), características (15-19), sintaxis y primeras salidas (20-29), tipos y variables (31-38), constantes y expresiones (40-43), operadores (45-58), control (60-66), arrays (68-71), funciones (73-74), objetos (76-80), predefinidas (82-86), métodos mágicos (88-89), clonación (91-96), memoria (98-109), servicios (111) y referencias (113-116). Se incorporan **seis figuras originales**, ejemplos explicados y la colección íntegra. Los índices repetidos y portadas se agrupan. Las capturas estadísticas e internas no se presentan como verificación del entorno actual.
