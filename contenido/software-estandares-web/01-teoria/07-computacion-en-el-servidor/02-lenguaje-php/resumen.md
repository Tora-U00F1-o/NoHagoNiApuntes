---
asignatura: Software y Estándares para la Web
titulo: El lenguaje PHP — resumen
resumen: Síntesis de primera lectura sobre historia de PHP, sintaxis y ámbito, operadores, arrays, POO, superglobales, métodos mágicos, clonación, memoria y servicios web.
fuente: 2-Lenguaje-PHP.pdf
---

# El lenguaje PHP: resumen

**PHP** permite escribir el programa que el servidor ejecuta antes de responder al navegador. Esta unidad desarrolla las [117 páginas del PDF](2-Lenguaje-PHP.pdf#page=1) desde los orígenes del lenguaje hasta la gestión de memoria y el consumo de servicios externos ([Objetivos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#objetivos-y-materiales)).

## Historia, estadísticas y usos

El documento sitúa el inicio en 1994 con **PHP/FI** (Rasmus Lerdorf), seguido por PHP 3.0 en 1998 con Andi Gutmans y Zeev Suraski, el motor **Zend** (1999), el modelo de objetos de PHP 5.0 (2004), un PHP 6.0 no publicado, PHP 7.0 (2015) y PHP 8.0 (2020). En las capturas de W3Techs, PHP figura en el **68,0 %** de sitios que usan lenguajes de servidor (no suman 100 % porque un mismo sitio puede usar varios) y la versión 8 alcanza el **68,3 %** entre sitios con PHP. Además, la página 8 menciona «PHP 8.6.0 (19-noviembre-2026)» mientras la página 26 muestra PHP 8.2.35: esas fechas y cifras reflejan el documento sin describir un entorno uniforme ni actual ([Historia y estadísticas](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#historia-y-estadisticas-del-documento), [páginas 4–12](2-Lenguaje-PHP.pdf#page=4)).

Como lenguaje multiparadigma (procedimental, funcional y orientado a objetos), PHP cubre **scripts del servidor**, **línea de comandos** y, con menor idoneidad, **escritorio** (PHP-GTK). También introduce **Laravel** con rutas, controladores, vistas **Blade**, **Eloquent ORM**, migraciones y protección CSRF ([Características y Laravel](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#caracteristicas-usos-y-laravel), [páginas 15–19](2-Lenguaje-PHP.pdf#page=15)).

## Sintaxis, variables, ámbito y operadores

El código PHP se inserta en HTML entre `<?php` y `?>`, separa sentencias con `;` y emite salida con `echo`. `phpversion()`, `phpinfo()` (sin exponerlo públicamente) y `time()` consultan versión, configuración y marca temporal Unix ([PHP dentro de HTML](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#php-dentro-de-html) · [Versión y fecha](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#version-configuracion-fecha-y-hora), [páginas 20–29](2-Lenguaje-PHP.pdf#page=20)).

Las **variables** comienzan por `$`, tienen tipo dinámico (escalares, compuestos y especiales `null`/`resource`) y las **constantes** (`const` o `define()`) omiten `$`. Conviene distinguir el alcance de cada elemento ([Tipos y variables](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#tipos-y-variables) · [Ámbito](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#ambito-de-las-variables), [páginas 31–43](2-Lenguaje-PHP.pdf#page=31)):

| Elemento | Alcance en el programa |
|---|---|
| Fuera de funciones | Ámbito global del script |
| Dentro de función | Local; las llaves de `if`/`for` no aíslan ámbito |
| `global $x` en función | Accede a la variable global correspondiente |
| `static $x` en función | Conserva valor entre llamadas del mismo script |
| `$this->` / `self::` | Miembro del objeto actual frente a miembro de clase |

En operadores, `=` copia valores independientes, `=&` crea un alias, `===` exige valor y tipo iguales (y en arrays mismas claves y orden) y `.` concatena **sin añadir espacios** (`"Hola"` + `.="mundo"` produce `Holamundo`). La página 57 comenta `Resultado: 53` para `"Resultado: " . 5 + 3`, contradiciendo la tabla de la página 55; usa `"Resultado: " . (5 + 3)` para obtener `Resultado: 8` ([Operadores](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#operadores) · [Precedencia](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#precedencia-y-asociatividad), [páginas 45–58](2-Lenguaje-PHP.pdf#page=45)).

![Tabla original de precedencia con paréntesis, potencia, aritmética, concatenación, comparación, lógica y asignación.](figuras/pagina-055-precedencia-operadores.png)

*Precedencia de operadores, [página 55](2-Lenguaje-PHP.pdf#page=55).*

## Control, arrays, funciones y objetos

`if/elseif/else`, `switch` (comparación `==` y `break`), `while`, `do...while`, `for` y `foreach` controlan el flujo. Los **arrays dinámicos** pueden ser indexados, asociativos o multidimensionales; su unión `+` conserva las claves del operando izquierdo. Las funciones retornan con `return`, y junto a funciones de archivo (`fclose()`, errata `fclos()` en p. 74), el ejercicio 016 muestra `try/catch` con `eval()`, desaconsejado ante entradas de usuario ([Control](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#estructuras-de-control) · [Arrays](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#arrays) · [Funciones](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#funciones-y-excepciones), [páginas 60–74](2-Lenguaje-PHP.pdf#page=60)).

En **POO**, `class` agrupa miembros `public`, `protected` o `private`, `__construct()`, herencia simple (`extends`) y llamadas `parent::`. `Vehiculo`/`Camion` comparten un contador con `self::`, y `PilaLIFO` opera con `array_unshift()` y `array_shift()` ([Clases y objetos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#clases-y-objetos), [páginas 76–80](2-Lenguaje-PHP.pdf#page=76)).

## Superglobales, estado y subidas

Las **superglobales** (`$GLOBALS`, `$_SERVER`, `$_GET`, `$_POST`, `$_REQUEST`, `$_FILES`, `$_ENV`, `$_COOKIE`, `$_SESSION`) están disponibles sin `global`. A diferencia de comentarios imprecisos de ejercicios, **POST** envía datos en el **cuerpo** de la petición (no en cabecera), admite límites configurables y no cifra el tráfico. Al subir archivos con `enctype="multipart/form-data"`, `tmp_name` reside en el servidor y `UPLOAD_ERR_OK` vale **`0`**, no `1` ([Predefinidas](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#variables-predefinidas-y-formularios) · [Subidas](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#subida-de-uno-o-varios-archivos), [páginas 82–86](2-Lenguaje-PHP.pdf#page=82)).

| Mecanismo | Dónde se guarda | Alcance y requisito |
|---|---|---|
| `static` local | Memoria de función en servidor | Persiste en llamadas del mismo script |
| `$_SESSION` | Datos de sesión en servidor | Persiste entre peticiones; `session_start()` antes de salida |
| `$_COOKIE` | Almacenamiento en el cliente | Vuelve en peticiones; `setcookie()` antes de salida |

## Métodos mágicos, clonación, memoria y servicios

Los **métodos mágicos** (`__`) responden a eventos (`__construct`, `__destruct`, `__get`, `__set`, `__call`, `__toString`, `__invoke` y `__wakeup`, que actúa al **deserializar** pese a la redacción de p. 88). `PrototipoEstudiante` enlaza cierres dinámicos mediante `Closure::bindTo()` ([Métodos mágicos](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#metodos-magicos), [páginas 88–89](2-Lenguaje-PHP.pdf#page=88)).

![Tabla de métodos mágicos y eventos que los activan en la demostración del tema.](figuras/pagina-089-metodos-magicos.png)

*Métodos mágicos y eventos, [página 89](2-Lenguaje-PHP.pdf#page=89).*

| Operación | Objeto exterior | Subobjetos (p. ej. `Direccion`) |
|---|---|---|
| `$p2 = $p1` | Compartido | Compartido |
| `$p2 = clone $p1` | Independiente | Compartido (copia superficial) |
| `clone` + `__clone()` | Independiente | Independiza los clonados explícitamente |

En **memoria** (`zval`), **copy-on-write (COW)** retrasa la copia física de arrays hasta su modificación, sin equivaler a `=&`. En **ciclos circulares** (`a → b → c → a`), `gc_collect_cycles()` solo libera nodos tras `unset()` de las variables externas alcanzables, a diferencia de p. 102 ([Clonación](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#asignacion-y-clonacion-de-objetos) · [Memoria](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#gestion-de-memoria), [páginas 91–109](2-Lenguaje-PHP.pdf#page=91)).

Para **servicios web**, `file_get_contents()` descarga texto que luego interpretan `json_decode()`, `SimpleXMLElement` o `unserialize()`. En la colección original, muchas páginas `NNN-Tema.php` leen `NNN-CodigoPHP.php` con `file()` y lo evalúan con `eval()`, por lo que varios `CodigoPHP.php` son fragmentos sin `<?php` y no programas autónomos ([Servicios web](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#consumo-de-servicios-web) · [Ejercicios originales](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php#como-estudiar-los-ejercicios-originales), [página 111](2-Lenguaje-PHP.pdf#page=111)).

## Continuar el estudio

- [Apuntes completos de El lenguaje PHP](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php)
- [Claves de examen de la unidad](?u=software-estandares-web%2Fteoria-computacion-en-el-servidor-lenguaje-php&vista=examen)
- [Cuestionario fácil (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-lenguaje-php--facil)
- [Cuestionario medio (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-lenguaje-php--medio)
- [Cuestionario difícil (50 preguntas)](?cuestionario=software-estandares-web--teoria-computacion-en-el-servidor-lenguaje-php--dificil)
- [PDF original: 2-Lenguaje-PHP.pdf](2-Lenguaje-PHP.pdf)
