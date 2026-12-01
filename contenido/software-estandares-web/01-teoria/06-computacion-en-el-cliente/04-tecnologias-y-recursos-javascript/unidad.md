---
asignatura: Software y Estándares para la Web
titulo: Tecnologías y recursos relacionados con JavaScript
resumen: jQuery, Ajax, JSON, servicios web y fetch, depuración, API Canvas, geolocalización, File y bibliotecas de visualización.
fuente: 4-Tecnologias-y-recursos-relacionados-JavaSript.pdf
---

# Tecnologías y recursos relacionados con JavaScript

## Contenido

- [Objetivos y mapa del tema](#objetivos-y-mapa-del-tema)
- [jQuery: finalidad y carga](#jquery-finalidad-y-carga)
- [Selección y eventos con jQuery](#seleccion-y-eventos-con-jquery)
- [Efectos y encapsulación](#efectos-y-encapsulacion)
- [Lectura y modificación del DOM](#lectura-y-modificacion-del-dom)
- [Dimensiones y recorrido del árbol](#dimensiones-y-recorrido-del-arbol)
- [Ajax y comunicación asíncrona](#ajax-y-comunicacion-asincrona)
- [XMLHttpRequest paso a paso](#xmlhttprequest-paso-a-paso)
- [Ajax con jQuery](#ajax-con-jquery)
- [Ventajas y límites de Ajax](#ventajas-y-limites-de-ajax)
- [HTML5 y carga de scripts](#html5-y-carga-de-scripts)
- [JSON: estructuras y sintaxis](#json-estructuras-y-sintaxis)
- [JSON y objetos JavaScript](#json-y-objetos-javascript)
- [Consumo de servicios web](#consumo-de-servicios-web)
- [Fetch y async/await](#fetch-y-async-await)
- [Consola y catálogo de API](#consola-y-catalogo-de-api)
- [Canvas: coordenadas y contexto](#canvas-coordenadas-y-contexto)
- [Canvas: figuras, curvas y texto](#canvas-figuras-curvas-y-texto)
- [Geolocalización y cartografía](#geolocalizacion-y-cartografia)
- [File: lectura local y SVG](#file-lectura-local-y-svg)
- [Bibliotecas externas y Plotly](#bibliotecas-externas-y-plotly)
- [Ejercicios y repaso](#ejercicios-y-repaso)
- [Fuentes, recursos y cobertura](#fuentes-recursos-y-cobertura)

## Objetivos y mapa del tema

Este tema conecta JavaScript con tecnologías de interacción, comunicación y acceso a recursos. **jQuery** facilita operaciones sobre el DOM; **Ajax** permite intercambiar información sin recargar la página completa; **JSON** representa datos; las **API del navegador** permiten dibujar, conocer una ubicación autorizada o leer archivos seleccionados por el usuario.

Conviene distinguir cinco niveles: el lenguaje JavaScript, sus objetos, el documento DOM, las API del navegador y las bibliotecas o servicios externos. La relación entre ellos se observa en los ejemplos: un evento llama a un método, este solicita datos, los interpreta y actualiza una parte del documento.

La fuente es el [PDF original de 221 páginas](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf). Se conservan los ejemplos aportados en `4-Ejercicios-JS`, con sus archivos auxiliares, y un [inventario de enlaces](ejemplos.md). Las versiones, cuotas de uso y prestaciones de servicios se atribuyen al material; no se han actualizado consultando fuentes externas.

## jQuery: finalidad y carga

### Qué aporta la biblioteca

**jQuery** es una biblioteca de JavaScript que simplifica seleccionar elementos, manipular el DOM, manejar eventos, cambiar CSS, realizar efectos y efectuar peticiones Ajax. El PDF la describe como software libre y de código abierto e indica el 14 de enero de 2006 como inicio.

Su finalidad en el tema es proporcionar una interfaz común a operaciones frecuentes y reducir diferencias entre navegadores. No sustituye a HTML, CSS ni a JavaScript: se escribe código JavaScript que llama a sus funciones.

### Archivo local o servidor externo

El documento presenta dos formas de carga: un archivo de biblioteca almacenado junto a la aplicación o una URL de un servidor público. En ambos casos debe cargarse **antes del código que utiliza `$` o `jQuery`**.

La página 9 muestra `src`, `integrity` y `crossorigin`: la URL localiza el recurso; la integridad relaciona la descarga con un contenido esperado; `crossorigin="anonymous"` configura la carga del recurso externo del ejemplo.

::: aviso Versiones y enlaces del material
El PDF mezcla referencias a 4.1.0, 3.6.1 y 3.6.0; la página 9 escribe `jquery4.1.0.min.js` sin el guion presente en otras diapositivas. También hay URLs mal formadas en páginas 32 y 41. No se ha comprobado ni se promete la disponibilidad de esas rutas o hashes. Los apuntes explican la carga, y los originales se conservan como material docente, sin sustituir sus dependencias por versiones supuestas.
:::

La estadística de la página 5 distingue el porcentaje de todos los sitios que usan jQuery y su cuota entre bibliotecas detectadas. Son denominadores diferentes y cifras de una captura, no una medida actual. [Páginas 4–9](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=4).

## Selección y eventos con jQuery

### Sintaxis fundamental

`$` es la abreviatura de `jQuery`. La forma básica es **`$(selector).accion()`**: se construye una selección y se llama a una operación sobre ella.

```javascript title="Primer ejemplo de interacción" origen="páginas 10–14; núcleo del ejemplo"
$(document).ready(function () {
    $("button").click(function () {
        $("p").hide();
    });
});
```

`ready` espera a que el documento pueda manipularse; la función del clic se registra para después; `hide` actúa sobre los párrafos cuando llega ese clic. **Documento preparado, registro de evento y ejecución de la acción son momentos distintos.**

La explicación de la página 12 diferencia DOM preparado y carga de imágenes. No conviene extenderla a «todas las hojas de estilo y cualquier script han terminado»: lo que necesita el ejemplo es que el documento esté preparado para la selección. Los archivos [26jQueryOcultaParrafos.html](ejemplos/26jQueryOcultaParrafos.html) y [27jQueryOcultaMuestraParrafos.html](ejemplos/27jQueryOcultaMuestraParrafos.html) conservan las primeras demostraciones.

### Catálogo de selectores del PDF

| Familia | Ejemplos y selección |
|---|---|
| Universal y etiquetas | `*`, `p`, `th,td` |
| Identificadores y clases | `#mostrar`, `.presentacion`, `.prologo.epilogo` |
| Posición en la selección | `:first`, `:last`, `:even`, `:odd`, `:eq(3)`, `:gt(3)`, `:lt(3)` |
| Contenido o visibilidad | `:contains('Juan')`, `:empty`, `:hidden`, `:visible`, `:animated`, `:header` |
| Atributos | `[href]`, `[href='default.htm']`, `[href!='default.htm']`, `[href$='.jpg']` |
| Formulario y tipo | `:input`, `:text`, `:password`, `:radio`, `:checkbox`, `:submit`, `:reset`, `:button`, `:image`, `:file` |
| Estado | `:enabled`, `:disabled`, `:selected`, `:checked` |
| Negación | `:not(selector)` |

Los índices posicionales del material comienzan en cero. **Errata de la página 17:** `li:eq(3)` selecciona el elemento en la cuarta posición; no «los cuatro elementos». Del mismo modo, `:empty` se refiere a nodos hijos, no a si un campo de formulario tiene un valor vacío. La lista corresponde a las APIs y versiones que usa el material, sin asumir que todos los selectores de extensión tengan idéntico soporte en cualquier versión de jQuery o en `querySelector`.

### Datos del evento

La página 20 enumera `click`, `dblclick`, `ready`, `bind` y `unbind`. En los ejemplos también aparece `.on`. El objeto evento aporta `target` (elemento que lo origina), `type` (naturaleza) y `which` en las demostraciones de teclas o botones. Las APIs históricas de la tabla se conservan en su contexto de versión. [Páginas 12–20](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=12).

## Efectos y encapsulación

### Mostrar, ocultar y animar

| Operación | Finalidad descrita |
|---|---|
| `hide`, `show`, `toggle` | Ocultar, mostrar o alternar |
| `fadeIn`, `fadeOut`, `fadeTo` | Cambiar opacidad de forma gradual |
| `slideDown`, `slideUp`, `slideToggle` | Cambiar gradualmente la altura visible |
| `animate` | Animar propiedades |
| `stop` | Detener una animación |

El ejemplo [72-jQuery-ocultar-mostrar-imagenes.html](ejemplos/72-jQuery-ocultar-mostrar-imagenes.html) organiza acciones en funciones. [84-jQuery-clase-Bombilla.html](ejemplos/84-jQuery-clase-Bombilla.html) las convierte en métodos `mostrar` y `ocultar`.

### Una clase que conserva las selecciones

El ejemplo más elaborado es [124-jQuery-Clase-BombillaControl.js](ejemplos/124-jQuery-Clase-BombillaControl.js): guarda la primera imagen en `this.$imagen`, los botones en `this.$botones` y registra los eventos al inicializar.

```javascript title="Inicialización de BombillaControl" origen="archivo original; fragmento"
inicializarEventos() {
    this.$botones.eq(0).on("click", () => this.ocultar());
    this.$botones.eq(1).on("click", () => this.mostrar());
}
mostrar() {
    this.$imagen.show();
}
ocultar() {
    this.$imagen.hide();
}
```

El prefijo `$` en esos nombres ayuda a reconocer selecciones jQuery; no es una declaración de tipo del lenguaje. Las flechas conservan el `this` de la instancia. La biblioteca queda detrás de una interfaz con dos acciones claras.

### Filas con celdas vacías

Los ejemplos [71-jQuery-Ocultar-filas-tabla.html](ejemplos/71-jQuery-Ocultar-filas-tabla.html) y [123-jQuery-Clase-Tabla.html](ejemplos/123-jQuery-Clase-Tabla.html) recorren celdas, consultan su texto, detectan si está vacío tras quitar espacios y ocultan la fila correspondiente. Otro botón vuelve a mostrar las filas.

En la versión de clase se recorre cada fila, se busca dentro de sus celdas y se conserva un indicador `vacia`. La decisión se aplica a la fila completa, no solo al texto de la celda. La página 69 justifica la encapsulación por claridad de interfaz, mantenimiento e integración de callbacks en objetos. [Páginas 21–32 y 65–69](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=21).

## Lectura y modificación del DOM

### Valores, texto, marcado y atributos

Muchos métodos permiten **leer sin argumento de valor** y **escribir cuando reciben el nuevo valor**. Pero no consultan la misma información:

| Método | Qué lee o escribe | Ejemplo del tema |
|---|---|---|
| `text()` | Texto de los elementos | Nombre del profesor en un párrafo |
| `html()` | Contenido como marcado HTML | Enlace o campo que se inserta en un contenedor |
| `val()` | Valor de controles de formulario | Nombre o apellidos introducidos |
| `attr(nombre)` | Atributo del marcado | `href` o `id` |
| `prop(nombre)` | Propiedad del objeto DOM | Estado del elemento |
| `css(...)` | Propiedades de estilo | Fondo de los párrafos |

La diferencia se ve al comparar [77-get-text](ejemplos/77-jQuery-DOM-get-text.html), [76-get-val](ejemplos/76-jQuery-DOM-get-val.html), [78-get-html](ejemplos/78-jQuery-DOM-get-html.html) y [79-get-attr](ejemplos/79-jQuery-DOM-get-attr.html). Los rótulos «get-text» de los títulos no son nombres de métodos: la llamada real es `.text()`.

El ejemplo [80-set-val-text-html](ejemplos/80-jQuery-DOM-set-val-text-html.html) cambia texto, un enlace y un campo. Crear el campo con `.html(...)` y después darle contenido con `.val(...)` son pasos distintos. [81-set-attr](ejemplos/81-jQuery-DOM-set-attr.html) cambia identificadores y enlaces y permite restaurarlos.

### Inserción, eliminación, envoltura y clases

| Grupo | Métodos de las páginas 33–36 |
|---|---|
| Insertar dentro | `append`, `appendTo`, `prepend`, `prependTo` |
| Insertar junto al elemento | `before`, `after`, `insertBefore`, `insertAfter` |
| Reemplazar | `replaceWith`, `replaceAll` |
| Quitar contenido o elemento | `empty`, `remove`, `detach` |
| Copiar | `clone` |
| Atributos y propiedades | `attr`, `removeAttr`, `prop`, `removeProp` |
| Clases CSS | `addClass`, `removeClass`, `toggleClass`, `hasClass` |
| Envolturas | `wrap`, `wrapAll`, `wrapInner`, `unwrap` |
| Desplazamiento | `scrollLeft`, `scrollTop` |

**Explicación didáctica:** `empty` conserva el contenedor y elimina su contenido; `remove` elimina el elemento con su contenido. `detach` retira el elemento preservando los datos y eventos asociados por jQuery para su reutilización, diferencia que no detalla la descripción abreviada del PDF.

En [82-jQuery-DOM-add-elementos.html](ejemplos/82-jQuery-DOM-add-elementos.html), las inserciones se hacen a partir de texto con marcado, objetos jQuery y elementos creados mediante DOM. La explicación debe seguir dónde se insertan: un hermano anterior no es un hijo añadido al final. El ejemplo de [43jQueryCSS.html](ejemplos/43jQueryCSS.html) cambia el color de fondo según el botón pulsado. [Páginas 33–57](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=33).

## Dimensiones y recorrido del árbol

### El modelo de caja aplicado a jQuery

`width()` y `height()` consultan o fijan dimensiones del contenido. `innerWidth()` e `innerHeight()` añaden el relleno; `outerWidth()` y `outerHeight()` incorporan también el borde. La figura muestra la variante con margen como un contorno exterior adicional.

![Modelo de caja con contenido, padding, borde y margen y sus medidas width, innerWidth y outerWidth.](figuras/pagina-037-dimensiones-jquery.png)

**Figura original, [página 37](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=37).** Las capas explican por qué diferentes métodos pueden devolver valores distintos para el mismo elemento. No se debe sumar dos veces el relleno a una medida que ya lo incluye.

El PDF también presenta `offset()` para coordenadas respecto al documento y `position()` respecto al contenedor de posición correspondiente. `offsetParent()` no devuelve una coordenada: obtiene el antepasado utilizado como referencia de posicionamiento.

### Moverse por relaciones del DOM

| Relación u operación | Métodos del catálogo |
|---|---|
| Ascender | `parent`, `parents`, `parentsUntil`, `closest` |
| Descender | `children`, `find`, `contents` |
| Hermanos siguientes | `next`, `nextAll`, `nextUntil` |
| Hermanos anteriores | `prev`, `prevAll`, `prevUntil` |
| Hermanos en general | `siblings` |
| Filtrar una selección | `filter`, `not`, `has`, `is`, `eq`, `first`, `last`, `slice` |
| Transformar o recorrer | `each`, `map` |
| Gestionar selecciones encadenadas | `add`, `addBack`, `end` |

`children` selecciona hijos directos; `find` busca descendientes que coinciden con un selector; `contents` puede incluir nodos de texto o comentarios. `closest` busca el primer elemento coincidente empezando por el actual y ascendiendo, matiz que amplía el rótulo simplificado «antepasado». `siblings` no incluye por sí mismo a todos los sobrinos de un elemento.

**Errata de la página 60:** el nombre que aparece como `firs()` debe ser `first()`. En [83-jQuery-recorrer-DOM.html](ejemplos/83-jQuery-recorrer-DOM.html), `each` visita elementos, `parent().get(0)` recupera el nodo padre y se añade texto indicando las etiquetas. [Páginas 58–64](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=58).

## Ajax y comunicación asíncrona

### Técnica que combina tecnologías

**Ajax** abrevia *Asynchronous JavaScript And XML*. El PDF lo describe como una técnica para aplicaciones interactivas o **RIA**, *Rich Internet Applications*. El cliente sigue comunicándose con el servidor en segundo plano y actualiza partes del documento sin sustituir toda la página.

El conjunto inicial combina HTML/CSS para presentación, DOM para representar y modificar datos, XML como formato, `XMLHttpRequest` para comunicación y JavaScript para coordinarlos. El propio tema explica que **JSON también puede usarse**: la palabra XML del acrónimo no obliga a que toda respuesta Ajax sea XML.

La presentación fecha el término el 18 de febrero de 2005 y la elaboración de la especificación W3C de `XMLHttpRequest` el 5 de abril de 2006. Cita Outlook Web App, Gmail y Google Maps como ejemplos de su evolución. [Páginas 75–77](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=75).

### Modelo tradicional y modelo Ajax

![Comparación temporal de un modelo tradicional con espera y recarga y otro con interacción y comunicaciones asíncronas.](figuras/pagina-081-modelos-sincrono-asincrono.png)

**Figura original, [página 81](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=81).** La diferencia está en cómo se relacionan las acciones del usuario, las esperas y las actualizaciones. El «motor Ajax» es la lógica JavaScript que intermedia; no obliga a instalar un componente adicional con ese nombre.

![El navegador envía una petición mediante XMLHttpRequest, el servidor responde y JavaScript actualiza el documento.](figuras/pagina-083-funcionamiento-ajax.png)

**Figura original, [página 83](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=83).** También puede pedirse un archivo ya almacenado: Ajax no exige que el servidor ejecute siempre un programa para producir la respuesta.

**Aclaración de la página 80:** el texto dice que no hay relación «una a una» entre peticiones del cliente y respuestas. En su contexto se refiere a las interacciones visibles del usuario y a la carga de páginas; no significa que una petición HTTP carezca de su respuesta correspondiente.

## XMLHttpRequest paso a paso

### Creación y registro del callback

`XMLHttpRequest` es el nombre del objeto utilizado en JavaScript. El PDF usa a veces `XMLHTTPRequest` en títulos; esa variante de mayúsculas no debe copiarse como identificador de código.

El ejemplo crea una instancia y registra una función en `onreadystatechange`. Se asigna la **función**, sin paréntesis, para que se invoque al cambiar el estado.

```javascript title="Preparación de una petición" origen="páginas 88–91; ruta del ejemplo adjunto"
const peticion = new XMLHttpRequest();
peticion.onreadystatechange = procesarRespuesta;
peticion.open("GET", "test.xml", true);
peticion.send(null);
```

`open` establece método, URL y modalidad asíncrona; `send` inicia el envío. El tercer argumento `true` permite que el programa continúe mientras llega la respuesta. El `null` del ejemplo indica que no se envía un cuerpo en esa petición.

Las ramas `ActiveXObject` del código original son compatibilidad histórica con Internet Explorer. El PDF las señala como inseguras u obsoletas; no se presentan como requisito para preparar una aplicación nueva. `overrideMimeType('text/xml')` aparece como adaptación para versiones antiguas cuando el tipo de la respuesta no se declaraba adecuadamente.

### Estado de la petición y estado HTTP

La página 93 enumera `readyState` de 0 a 4 con rótulos simplificados. Lo esencial para su ejercicio es **4, respuesta completada**. Después se comprueba por separado **`status == 200`**, que indica la respuesta satisfactoria esperada en ese caso.

```javascript title="Procesamiento de la respuesta" origen="páginas 92–97; adaptación didáctica del nombre de variable"
function procesarRespuesta() {
    if (peticion.readyState === 4) {
        if (peticion.status === 200) {
            const xml = peticion.responseXML;
            const raiz = xml.getElementsByTagName("root").item(0);
            alert(raiz.firstChild.data);
        } else {
            alert("Hubo problemas con la petición");
        }
    }
}
```

**Haber terminado no equivale a haber tenido éxito.** Una respuesta 404 puede estar completamente recibida. Tampoco `readyState` es el código de estado HTTP: representan cuestiones diferentes.

### Texto o árbol XML

`responseText` ofrece una cadena; `responseXML`, un documento XML cuando la respuesta puede interpretarse como tal. El [test.xml original](ejemplos/test.xml) contiene un elemento `root` cuyo texto se muestra en un diálogo. El [23Ajax.html](ejemplos/23Ajax.html) conserva el programa completo y la CSS asociada.

**Límite:** el fragmento presupone que existe el documento XML, el elemento `root` y su primer hijo de texto. El código demuestra esa estructura del ejemplo, no el tratamiento de cualquier respuesta mal formada. [Páginas 82–98](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=82).

## Ajax con jQuery

El método **`load`** reúne petición y actualización de un elemento:

```javascript title="Carga de documento o fragmento" origen="páginas 102 y 105"
$("section").load("test.txt");
$("section").load("test.txt #p2");
```

La primera forma inserta el contenido recibido en la selección; la segunda toma el fragmento que coincide con `#p2`. El espacio separa la URL y el selector. **No se reemplaza necesariamente la etiqueta `section`**, como sugiere el rótulo de la diapositiva: se actualiza su contenido.

La sintaxis general del tema es `$(selector).load(URL, data, callback)`, con URL obligatoria y datos y callback opcionales. El [archivo de texto](ejemplos/test.txt) contiene marcado con un encabezado y tres párrafos, que permite comparar cargar todo y cargar solo uno. Archivos: [carga completa](ejemplos/29jQueryAjaxLeerArchivoTexto.html) y [carga de párrafo](ejemplos/30jQueryAjaxCargarParrafoArchivoTexto.html). [Páginas 99–107](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=99).

## Ventajas y límites de Ajax

Las ventajas que destaca el PDF son una interacción semejante a aplicaciones de escritorio, menor necesidad de recargar, sensación de rapidez y posibilidad de reducir carga y ancho de banda al pedir lo necesario. Cita su compatibilidad con servicios web y REST sin desarrollar REST en este tema.

Las dificultades descritas son la percepción de carga, los tiempos de respuesta, la accesibilidad y la relación de los cambios internos con enlaces permanentes, favoritos, buscadores y botón Atrás. El material pide **avisar visualmente al usuario cuando se actualiza una parte**, especialmente si tarda.

**Límite de las afirmaciones:** frases como «deja de existir el botón atrás» o «no podemos pasar URLs» describen problemas de la aplicación que no representa sus cambios en la navegación; no son una prohibición intrínseca de Ajax. El propio catálogo posterior enumera la API History. Tampoco una petición asíncrona garantiza por sí sola menor carga: depende de lo que se solicite y con qué frecuencia. [Páginas 108–110](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=108).

## HTML5 y carga de scripts

HTML5 incorpora en el panorama del tema elementos semánticos (`nav`, `footer`, `article`, `aside`) y multimedia (`audio`, `video`, `canvas`), además de mecanismos de acceso al documento como `querySelector` y `querySelectorAll`.

### Async y defer

La página 117 compara descarga paralela, momento de ejecución y orden de scripts clásicos externos:

| Forma | Idea principal de la comparación |
|---|---|
| Script clásico externo sin `async` ni `defer` | Se procesa al encontrarse y puede interrumpir el análisis del documento |
| `defer` | Descarga en paralelo y ejecución diferida hasta terminar el análisis, manteniendo el orden de los scripts diferidos |
| `async` | Descarga en paralelo y ejecución cuando esté disponible, sin asegurar el orden entre scripts |

**Aclaración de sintaxis HTML:** `async` y `defer` son atributos booleanos; escribir `async="false"` no equivale a omitir `async`. Las expresiones `async=true/false` del texto son una descripción conceptual y no una plantilla correcta para desactivar un atributo en el marcado.

El PDF menciona HTML5.3 y un Living Standard en desarrollo. Se conserva ese contexto y se enlaza la [referencia de HTML citada por el original](https://html.spec.whatwg.org/), sin afirmar que sus fechas sean las actuales. [Páginas 114–118](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=114).

## JSON: estructuras y sintaxis

### Un formato de datos

**JSON**, *JavaScript Object Notation*, es un formato textual de intercambio basado en un subconjunto de la notación de JavaScript, utilizable desde distintos lenguajes. El tema destaca su lectura sencilla y su uso para datos abiertos.

Se construye con dos estructuras: **objetos**, con parejas nombre/valor, y **arrays**, con secuencias ordenadas. Los diagramas sintácticos de las páginas 122–127 especifican sus piezas. No basta con que algo se parezca a un objeto escrito en JavaScript para ser JSON válido.

### Objetos y arrays

![Diagrama sintáctico JSON de un objeto, con llaves, nombres string, dos puntos, valores y comas.](figuras/pagina-122-json-object.png)

**Figura original, [página 122](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=122).** Las llaves delimitan un objeto. Cada miembro tiene un nombre de tipo cadena, dos puntos y un valor; las comas separan miembros. Existe una ruta para el objeto vacío.

![Diagrama sintáctico JSON de un array, con corchetes, valores y comas.](figuras/pagina-123-json-array.png)

**Figura original, [página 123](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=123).** Los corchetes delimitan la lista; se puede expresar un array vacío o varios valores separados por comas. Cada valor puede volver a ser una estructura, lo que permite anidamiento.

### Valores y cadenas

![Diagrama de value con alternativas string, number, object, array, true, false y null.](figuras/pagina-124-json-value.png)

**Figura original, [página 124](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=124).** Los tipos de valor del formato incluyen cadenas, números, objetos, arrays, `true`, `false` y `null`. No aparece una función JavaScript como alternativa de valor JSON.

![Diagrama de string JSON con comillas dobles y rutas de escape de caracteres.](figuras/pagina-125-json-string.png)

**Figura original, [página 125](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=125).** Una cadena se delimita con comillas dobles. El diagrama distingue caracteres normales de los que deben expresarse mediante escapes, como comillas, barra inversa o controles.

### Números y espacios

![Diagrama de number JSON con signo opcional, parte entera, fracción y exponente.](figuras/pagina-126-json-number.png)

**Figura original, [página 126](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=126).** Hay caminos para signo, parte entera, fracción y exponente. La sintaxis de JSON no incorpora todas las notaciones numéricas que podrían escribirse como expresiones JavaScript.

![Diagrama de whitespace que permite espacio, salto de línea, retorno de carro y tabulación horizontal.](figuras/pagina-127-json-whitespace.png)

**Figura original, [página 127](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=127).** Los espacios admitidos permiten presentar el documento sin cambiar sus estructuras. Una sangría diferente no crea un valor diferente.

## JSON y objetos JavaScript

El objeto **`JSON`** proporciona `parse` para pasar de texto JSON a datos y `stringify` para obtener su representación textual. El nombre «JSOON» de la página 121 es una errata.

```javascript title="Texto y datos" origen="explicación didáctica de los mecanismos de páginas 118 y 128–135"
const texto = '{"usuarios":[{"nombre":"Ana"}]}';
const datos = JSON.parse(texto);
const nombre = datos.usuarios[0].nombre;
const textoDeNuevo = JSON.stringify(datos);
```

El material conserva [datos.json](ejemplos/datos.json), con usuarios y fechas de nacimiento, y [Oviedo.json](ejemplos/Oviedo.json), con datos meteorológicos. Los ejemplos [46JSONusuarios.html](ejemplos/46JSONusuarios.html) y [47JSONmetodosObjetos.html](ejemplos/47JSONmetodosObjetos.html) trabajan con una estructura de usuarios y generan su presentación.

**Distinción importante:** asignar `lista.ver = function (...) {...}` añade un método a un objeto JavaScript en ejecución; no convierte la función en un valor permitido dentro de un archivo JSON. El título «métodos de objetos JSON» de la página 133 debe entenderse desde esa diferencia.

`$.getJSON('datos.json', callback)` realiza una petición y entrega los datos interpretados al callback. El [ejemplo 45](ejemplos/45jQueryJSONusuarios.html) recorre usuarios y sus objetos anidados para construir una lista. Recibir el texto, interpretarlo y presentarlo son etapas separables. [Páginas 118–135](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=118).

## Consumo de servicios web

### Intercambio entre programas

Un **servicio web** permite interacción entre programas a través de una red, con independencia del lenguaje o sistema operativo dentro del modelo de interoperabilidad descrito. El tema utiliza HTTP y datos en XML o JSON para ilustrar el consumo desde el navegador.

Las capturas de las páginas 138–143 recorren la selección de una API de OpenWeatherMap, la documentación y una respuesta. Se estudia el camino de solicitud e interpretación; las cuentas, precios y límites visibles en la captura pertenecen a ese momento y no se presentan como condiciones comprobadas para una cuenta actual.

### Un mismo dato en JSON y XML

El tema ofrece una versión con objeto literal, otra con clase y otra con XML. El parámetro de unidades métricas y el idioma forman parte de la URL construida. Los datos se extraen según la estructura del formato:

| Información | Ruta o técnica del ejemplo |
|---|---|
| Ciudad y país en JSON | `datos.name`, `datos.sys.country` |
| Coordenadas en JSON | `datos.coord.lat`, `datos.coord.lon` |
| Temperatura y humedad | `datos.main.temp`, `datos.main.humidity` |
| Descripción | `datos.weather[0].description` |
| Instantes del ejemplo JSON | `sunrise`, `sunset`, `dt`, multiplicados por 1000 antes de construir `Date` |
| Ciudad en XML | Selección de `city` y lectura del atributo `name` |
| País en XML | Texto del elemento `country` |
| Temperatura en XML | Atributos `value`, `min`, `max`, `unit` de `temperature` |
| Documento XML como texto | `XMLSerializer().serializeToString(datos)` |

En XML hay que distinguir **atributo** y **contenido textual**; en JSON hay que seguir objetos y arrays. Un formato no se lee aplicando mecánicamente los nombres de miembros del otro.

### Configuración Ajax y presentación

La llamada `$.ajax` del material configura `url`, `method`, `dataType`, una función de éxito y una de error. Con `dataType: "json"` el callback recibe datos JSON interpretados; con `"xml"`, un documento que se puede recorrer con selectores.

Archivos originales: [85-jQuery-JSON-meteo.html](ejemplos/85-jQuery-JSON-meteo.html), [86-jQuery-JSON-meteo.js](ejemplos/86-jQuery-JSON-meteo.js), [87-jQuery-AJAX-XML-meteo.js](ejemplos/87-jQuery-AJAX-XML-meteo.js), [88-jQuery-JSON-Oviedo.html](ejemplos/88-jQuery-JSON-Oviedo.html) y [90-jQuery-AJAX-XML-Oviedo.js](ejemplos/90-jQuery-AJAX-XML-Oviedo.js). Estos dos últimos permiten contrastar las estructuras locales aportadas.

**Límites y erratas:** la página 146 escribe `http:s//` en una URL; varias versiones usan HTTP y otras HTTPS. El ajuste manual de minutos de zona horaria del ejemplo XML depende de cómo se interpreten las cadenas recibidas; no se generaliza como conversión universal de UTC. Las claves de API presentes en los originales son valores de demostración del material y no se ha probado su disponibilidad. Los archivos se conservan; los apuntes no invocan el servicio. [Páginas 137–150](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=137).

### Flickr

Las páginas 158–159 muestran otro proveedor mediante una galería de fotografías y su página para desarrolladores. [44jQueryJSON.html](ejemplos/44jQueryJSON.html) contiene la demostración. La idea reutilizable del tema es separar la consulta al servicio de la creación de los elementos que presentan sus resultados; la captura no acredita que el proveedor conserve ese mismo contrato o configuración.

## Fetch y async/await

### La clase ClimaAPI

El archivo [126-fetch-clase-climaAPI.html](ejemplos/126-fetch-clase-climaAPI.html) utiliza una clase que guarda configuración y referencias al botón, la entrada y el resultado. Registra un evento con una flecha que llama al método de consulta.

La secuencia desarrollada en las páginas 151–157 es:

1. Leer la ciudad y quitar espacios de los extremos.
2. Si está vacía, mostrar un mensaje y terminar con `return`.
3. Codificar la ciudad con `encodeURIComponent` al construir la URL.
4. Esperar `fetch(url)` y obtener un objeto `Response`.
5. Comprobar `respuesta.ok` y lanzar un error en caso contrario.
6. Esperar `respuesta.json()` para leer e interpretar el cuerpo.
7. Extraer temperatura y descripción y escribirlas como texto.
8. Presentar un mensaje si alguna operación del bloque falla.

```javascript title="Petición y lectura del cuerpo" origen="página 154; fragmento de ClimaAPI"
try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error('Ciudad no encontrada');
    const datos = await respuesta.json();
    const temp = datos.main.temp;
    const descripcion = datos.weather[0].description;
    this.resultado.textContent = `Temperatura: ${temp}°C, Clima: ${descripcion}`;
} catch (error) {
    this.resultado.textContent = 'Error al obtener el clima: ' + error.message;
}
```

**Distinguir las dos esperas:** la primera obtiene una respuesta; la segunda procesa su cuerpo como JSON. `fetch` no es un método de `JSON`, y una respuesta recibida no significa necesariamente un estado HTTP satisfactorio. El propio ejemplo comprueba `ok` por separado.

**Límite del mensaje:** «Ciudad no encontrada» es el texto que decide emitir ese programa para cualquier `!ok`; no demuestra que todos los posibles fallos HTTP tengan esa causa.

### Otros cuerpos y formatos

La tabla de la página 157 reúne métodos de lectura y formas de envío:

| Recurso | Uso que muestra el tema |
|---|---|
| `response.json()` | Interpretar datos JSON |
| `response.text()` | Obtener texto, incluido HTML, XML o CSV como cadena |
| `response.blob()` | Obtener datos binarios en un Blob |
| `response.arrayBuffer()` | Obtener bytes en un ArrayBuffer |
| `response.body` | Acceso al flujo de respuesta |
| `FormData` como `body` | Enviar datos de formulario en el ejemplo POST |

La fila de `FormData` describe un **envío**, mientras las primeras describen lectura de respuestas. Son operaciones distintas aunque estén en la misma tabla. El PDF llama a `fetch` «nativa de JavaScript» y lo vincula con ES6; en estos apuntes se distingue su papel de **API disponible en el entorno web** del núcleo ECMAScript. [Páginas 151–157](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=151).

## Consola y catálogo de API

### Registrar sin modificar la página

`console.log("El valor actual de i es " + i)` escribe en la consola. No añade por sí solo un párrafo al documento. [28LogConsola.html](ejemplos/28LogConsola.html) recorre un contador y las capturas lo muestran en distintos navegadores. Las herramientas de desarrollo ofrecen registros, trazas y depuración; su ubicación exacta depende de la versión capturada. [Páginas 161–167](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=161).

### API que enumera el material

| Grupo de uso | API y finalidad mencionadas |
|---|---|
| Multimedia | TextTrack para pistas, Stream para flujos, Web Audio para procesar audio, WebRTC para comunicación en tiempo real |
| Dibujo | Canvas, WebGL para gráficos 3D y SVG vectorial; se cita Three.js como biblioteca habitual de WebGL |
| Interacción | Fullscreen, Pointer Lock, Drag and Drop, Clipboard |
| Datos locales | Web Storage, IndexedDB, File y Quota Management en el catálogo histórico |
| Ubicación y sensores | Geolocation y Device Orientation |
| Ciclo de la página | History, Offline y Page Visibility |
| Comunicación | Web Messaging, WebSocket y WebRTC |
| Trabajo en segundo plano | Web Workers |

El catálogo de las páginas 169–171 no desarrolla todas esas APIs. Las presenta como tecnologías relacionadas con el panorama HTML5, aunque no todas pertenezcan a un único documento normativo. No se inventan ejemplos de las que solo se enumeran.

**Matices de las descripciones abreviadas:** Web Storage no es idéntico a las cookies solo por almacenar datos; una referencia a WebSocket sin cabeceras no elimina la fase inicial de establecimiento que el tema no desarrolla. La existencia de una API tampoco demuestra que esté autorizada para cada usuario o documento. [50Sistema.html](ejemplos/50Sistema.html) ilustra comprobaciones de capacidades y contiene también técnicas históricas.

## Canvas: coordenadas y contexto

**Canvas** significa lienzo. El elemento `canvas` define una superficie con anchura y altura; el programa obtiene su contexto para dibujar.

```html title="Lienzo del ejemplo" origen="página 174"
<canvas id="canvas" width="600" height="500"></canvas>
```

```javascript title="Acceso al contexto" origen="página 177"
var canvas = document.getElementById('canvas');
var contexto = canvas.getContext('2d');
```

El objeto **`CanvasRenderingContext2D`** ofrece las operaciones de dos dimensiones. El origen `(0,0)` está arriba a la izquierda; **X crece hacia la derecha y Y hacia abajo**. Los puntos pueden usar valores no enteros.

![Sistema de coordenadas Canvas con origen arriba a la izquierda, X hacia la derecha e Y hacia abajo.](figuras/pagina-175-coordenadas-canvas.png)

**Figura original, [página 175](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=175).** Aumentar Y desplaza hacia abajo, a diferencia de otros diagramas matemáticos habituales. El ancho y el alto del lienzo no cambian ese sentido de los ejes.

**`fillRect(x, y, ancho, alto)`** dibuja un rectángulo relleno. `(x,y)` localiza su esquina superior; las otras dos cantidades son dimensiones, no la coordenada de la esquina opuesta.

`fillStyle` establece el estilo de relleno; `strokeStyle`, el del contorno. El PDF usa `rgba(rojo, verde, azul, alfa)`: canales de 0 a 255 y opacidad de 0 a 1. **Errata de la página 179:** aunque el título pone `fillStyle()`, el código asigna la propiedad `fillStyle`, sin llamarla como función. [Páginas 174–179](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=174).

## Canvas: figuras, curvas y texto

### Orden de dibujo y trayectorias

El ejemplo [22Canvas.html](ejemplos/22Canvas.html) comienza con tres rectángulos superpuestos:

```javascript title="Rectángulos del ejemplo Canvas" origen="página 180"
contexto.fillStyle = "rgba(0, 0, 255, 1)";
contexto.fillRect(30, 30, 75, 70);
contexto.fillStyle = "rgba(255, 255, 0, 1)";
contexto.fillRect(70, 50, 55, 70);
contexto.fillStyle = "rgba(255, 0, 0, 1)";
contexto.fillRect(90, 40, 75, 50);
```

La variable `contexto` corresponde al contexto denominado `canvas1` en el original; solo se adapta el nombre en este fragmento. El orden permite que lo dibujado después se superponga donde coincidan las superficies, según su opacidad.

| Método | Función en el ejemplo |
|---|---|
| `beginPath()` | Empezar una trayectoria |
| `moveTo(x,y)` | Llevar la posición sin trazar un segmento visible |
| `lineTo(x,y)` | Añadir un segmento a la trayectoria |
| `closePath()` | Cerrar el subtrazado hacia su comienzo |
| `stroke()` | Dibujar el contorno |
| `fill()` | Rellenar el interior |

Las páginas 181–182 construyen triángulos con contorno y otro con relleno. Preparar una trayectoria y pintarla no son lo mismo: `lineTo` define su geometría; `stroke` o `fill` producen el dibujo correspondiente.

### Bézier, cuadráticas y arcos

`bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y)` utiliza dos puntos de control y un final; el ejemplo concatena curvas para dibujar un corazón. `quadraticCurveTo(cpx, cpy, x, y)` utiliza un punto de control y un final. Los diagramas de las páginas 183–184 relacionan los puntos de control con la forma de la curva.

`arc(xCentro, yCentro, radio, anguloInicio, anguloFinal, antihorario)` construye arcos. El programa utiliza `Math.PI` para expresar ángulos: una circunferencia usa `2 * Math.PI` y los arcos de 135°, 90° y 45° se expresan mediante fracciones de PI. El sentido y el punto de inicio afectan al resultado.

### Texto y resultado conjunto

El ejemplo fija `font = 'italic 40px sans-serif'` y utiliza `strokeText` para dibujar el contorno de un saludo. La palabra mostrada dentro del lienzo es un dibujo producido por la API; no se ha creado un elemento `h1` o `p` para cada letra.

![Resultado Canvas con rectángulos, triángulos, un corazón, curvas, arcos y texto dibujado.](figuras/pagina-187-resultado-canvas.png)

**Figura original, [página 187](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=187).** Se puede relacionar cada región con la secuencia del programa. La figura no sustituye al código: ilustra superposición, contorno frente a relleno, opacidad y tipos de trayectoria. [Páginas 180–187](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=180).

## Geolocalización y cartografía

### Localizar con autorización

La API de **geolocalización** obtiene coordenadas de ubicación, principalmente latitud y longitud, y puede aportar altitud, rumbo, velocidad y precisión. El PDF exige permiso del usuario y HTTPS. La ubicación no debe suponerse disponible antes de recibir el resultado asíncrono.

[104-ClaseGeolocalizacion.js](ejemplos/104-ClaseGeolocalizacion.js) encapsula la obtención; [105-ClaseGeolocalizacionManejoErrores.js](ejemplos/105-ClaseGeolocalizacionManejoErrores.js) añade tratamiento de errores. El inicio utiliza:

```javascript title="Callbacks de geolocalización" origen="105-ClaseGeolocalizacionManejoErrores.js; fragmento"
navigator.geolocation.getCurrentPosition(
    this.getPosicion.bind(this),
    this.verErrores.bind(this)
);
```

El callback de éxito copia `longitude`, `latitude`, `accuracy`, `altitude`, `altitudeAccuracy`, `heading` y `speed` a propiedades. El de error distingue permiso denegado, información no disponible y tiempo agotado. El original también contiene una rama histórica `UNKNOWN_ERROR`; se conserva como parte del archivo.

**Errata del ejemplo:** el resultado se guarda en `this.altitud`, pero `verTodo()` imprime `this.altitude`. Esa diferencia de nombre puede dar `undefined` aunque se hubiera recibido una altitud. Además, mostrar datos inmediatamente después de construir el objeto no prueba que la operación ya haya finalizado. [Páginas 189–192](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=189).

### Una ubicación no es un mapa

La **Geolocation API del navegador** y la **API externa de Google Maps** son mecanismos diferentes. El PDF subraya que Google Maps no es una API de HTML5. También cita OpenLayers, OpenStreetMap y Leaflet como recursos de cartografía.

La progresión de ejemplos incluye mapa estático, mapa dinámico, localización del usuario, marcadores, edición de marcadores y polilíneas. La ubicación proporciona coordenadas; el servicio cartográfico las representa sobre un mapa.

| Ejemplo adjunto | Qué ilustra |
|---|---|
| [106-ClaseMapaEstaticoGoogle.html](ejemplos/106-ClaseMapaEstaticoGoogle.html) | Solicitar una representación estática |
| [107-objetoMapaDinamicoGoogle.html](ejemplos/107-objetoMapaDinamicoGoogle.html) | Configurar un mapa interactivo |
| [108-GeolocalizacionMapaDinamicoGoogle.html](ejemplos/108-GeolocalizacionMapaDinamicoGoogle.html) | Relacionar ubicación y mapa |
| [55MarcadoresEnMapasGoogleDinamicos.html](ejemplos/55MarcadoresEnMapasGoogleDinamicos.html) | Añadir marcadores |
| [56EditarMarcadoresEnMapasGoogleDinamicos.html](ejemplos/56EditarMarcadoresEnMapasGoogleDinamicos.html) | Interacción con los marcadores |
| [119-Google-maps-polilinea.html](ejemplos/119-Google-maps-polilinea.html) | Trazar una secuencia de coordenadas |

![Mapa de Asturias con una polilínea que conecta varias localidades.](figuras/pagina-199-polilinea-google-maps.png)

**Figura original, [página 199](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=199).** El código ordena coordenadas de Oviedo, Cangas de Onís, Gijón, Avilés y Luarca y vuelve a Oviedo. Crear una `Polyline` con esos puntos no significa calcular automáticamente una ruta por carretera. El orden del array determina la secuencia de segmentos. Los ejemplos dependen del servicio externo y de su configuración; se han analizado sin solicitar ubicación ni realizar llamadas al proveedor. [Páginas 193–199](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=193).

## File: lectura local y SVG

### Archivos seleccionados por el usuario

La **File API** permite trabajar con archivos locales que el usuario selecciona, sin que la lectura requiera subirlos al servidor. Es diferente de `fetch("test.xml")`, que solicita una URL al servidor.

| Objeto de la tabla de la página 201 | Papel |
|---|---|
| `File` | Un archivo individual |
| `FileList` | Lista de archivos seleccionados |
| `FileReader` | Lectura asíncrona de su contenido |
| `Blob` | Representación de datos binarios |

En [62API-FILE-LeerArchivoTexto.html](ejemplos/62API-FILE-LeerArchivoTexto.html), el control de archivo entrega `files`; el programa toma `files[0]`, muestra nombre, tamaño, tipo y fecha y crea un `FileReader`. Registra `onload` y llama a `readAsText(archivo)`.

**El contenido se utiliza cuando finaliza la lectura**, dentro del evento. Llamar a `readAsText` no hace que el resultado ya esté disponible en la instrucción siguiente. El programa comprueba el tipo de archivo y presenta un error si no corresponde al ejemplo; presupone que hay una selección y usa alguna propiedad histórica como `lastModifiedDate`.

[63API-FILE-ArchivosMultiples.html](ejemplos/63API-FILE-ArchivosMultiples.html) muestra selección múltiple y datos de cada archivo. La lista de archivos no es el contenido concatenado de todos ellos: cada elemento puede necesitar su propia lectura.

### CargadorSVG

La clase [125-API-File-cargadorSVG.html](ejemplos/125-API-File-cargadorSVG.html) enlaza cuatro etapas:

::: proceso
Selección de archivo → Lectura como texto → Análisis como SVG/XML → Inserción en el documento
:::

1. Selecciona la entrada y el contenedor mediante selectores recibidos en el constructor.
2. Registra el evento `change`.
3. Comprueba que hay un archivo y que su tipo indicado es `image/svg+xml`.
4. Lee el texto y lo pasa a `DOMParser.parseFromString(..., 'image/svg+xml')`.
5. Obtiene `documentElement`, vacía el contenedor y añade el elemento SVG.

![Interfaz del cargador SVG con selección de archivo y un gráfico vectorial insertado en la página.](figuras/pagina-204-cargador-svg.png)

**Figura original, [página 204](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=204).** La página 205 muestra la clase. Leer bytes, interpretarlos como documento e insertarlos son pasos distintos.

**Límite del código:** filtrar extensión o tipo indicado no demuestra que el contenido esté bien formado ni que pueda insertarse sin validación adicional. A diferencia del otro ejemplo adjunto [121-Promesas-xml.js](ejemplos/121-Promesas-xml.js), este cargador no consulta un nodo `parsererror` antes de insertar. El archivo XML adicional permite estudiar lectura, namespaces y evaluación XPath con una clase, pero no se presenta como si sus detalles estuvieran desarrollados en las diapositivas de SVG. [Páginas 201–205](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=201).

## Bibliotecas externas y Plotly

Una **biblioteca externa** reúne funciones, clases y utilidades escritas por terceros para reutilizarlas en una aplicación. El tema presenta **Plotly** como biblioteca de gráficos interactivos y enlaza un ejercicio de clasificación hidrológica anual.

![Aplicación original de clasificación hidrológica anual con tabla de datos y gráfico de distribución por categorías.](figuras/pagina-208-clasificacion-hidrologica.png)

**Figura original, [página 208](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=208).** La aplicación combina entrada de parámetros, obtención de datos, cálculo y representación gráfica. La página no desarrolla una lección de estadística hidrológica; ilustra la integración de una biblioteca.

El [archivo original 700ClasificacionHidrologicaAnual-01-05.html](ejemplos/700ClasificacionHidrologicaAnual-01-05.html) contiene la clase `ClasificadorHidrologicoAnual`, obtención de datos con `fetch`, ordenación y cálculo de percentiles, tablas y llamadas a `Plotly.newPlot`. Se conserva para examinar cómo se divide el trabajo entre lógica propia y representación de la biblioteca. **No se deducen ni se añaden criterios hidrológicos como teoría de SEW** por aparecer implementados en ese programa; tampoco se confunden las salidas de la captura con cálculos reproducidos en esta entrega. [Páginas 207–208](4-Tecnologias-y-recursos-relacionados-JavaSript.pdf#page=207).

## Ejercicios y repaso

### Propuestas originales

Las páginas 218–220 plantean tres ejercicios **optativos** de temática libre, respectivamente con **jQuery**, **Ajax** y **API de HTML5**. En cada uno se pide HTML5 validado, uso efectivo de la tecnología correspondiente y calidad de presentación, complejidad, originalidad y creatividad.

La obligación de una tecnología pertenece a su enunciado concreto. Por eso el uso de jQuery en este capítulo no contradice que el ejercicio de JavaScript puro del tema anterior lo excluya. Los enunciados se incluyen como contenido del temario; no se ejecutan como órdenes de esta incorporación de apuntes.

### Preguntas resueltas

::: pregunta ¿ready y el clic del botón ejecutan el mismo bloque en el mismo momento?
No. `ready` organiza la inicialización cuando el documento está preparado. Dentro se registra un gestor que se ejecutará cuando ocurra un clic posterior. Registrar la función no significa hacer clic.
:::

::: pregunta ¿Qué distingue text, html y val?
`text` consulta o establece contenido textual; `html`, contenido interpretado como marcado; `val`, el valor de un control. Elegir mal puede mostrar una etiqueta como texto o modificar una parte diferente de la deseada.
:::

::: pregunta Si readyState vale 4, ¿ya puede afirmarse que el recurso se ha obtenido correctamente?
Solo se ha completado la petición. El ejemplo comprueba además el código HTTP y espera 200. Un 404 también puede ser una respuesta completa.
:::

::: pregunta ¿Un método añadido a un objeto hace que una función sea un valor JSON?
No. La función es una propiedad del objeto JavaScript en ejecución; no forma parte de las alternativas de valor del formato JSON que muestran sus diagramas.
:::

::: pregunta ¿fillRect(30, 30, 75, 70) termina en la coordenada (75,70)?
No. Empieza en (30,30) y tiene anchura 75 y altura 70. Son dimensiones, no las coordenadas del extremo opuesto.
:::

::: pregunta ¿Geolocation obtiene por sí misma un mapa de Google?
No. Proporciona coordenadas y otros datos autorizados. El ejemplo llama a una API cartográfica externa para representarlos; son servicios distintos.
:::

::: pregunta ¿Para leer un archivo seleccionado hay que enviarlo al servidor?
No en el modelo de File API del tema. FileReader puede leerlo en el navegador; fetch y XMLHttpRequest del bloque anterior ilustran, en cambio, peticiones a recursos mediante URL.
:::

## Fuentes, recursos y cobertura

El hilo del tema es **seleccionar, reaccionar, obtener datos y representarlos**. jQuery facilita selección y manipulación; Ajax y fetch gestionan comunicación; JSON y XML dan estructura a los datos; Canvas, geolocalización y File permiten diferentes operaciones del cliente. El uso de una biblioteca no elimina la necesidad de comprender eventos, objetos, asincronía y DOM.

Referencias citadas por el documento:

- [jQuery](https://jquery.com/), [jQuery UI](https://jqueryui.com/) y [manual citado](https://www.desarrolloweb.com/manuales/manual-jquery.html).
- [XMLHttpRequest](https://xhr.spec.whatwg.org/), [JSON](https://www.json.org/json-es.html) y [HTML Living Standard](https://html.spec.whatwg.org/).
- [Canvas](https://html.spec.whatwg.org/multipage/canvas.html#the-canvas-element), [File API](https://www.w3.org/TR/FileAPI/) y [Geolocation](https://www.w3.org/TR/geolocation/).
- [Google Maps](https://developers.google.com/maps/), [OpenLayers](https://openlayers.org/), [OpenStreetMap](https://www.openstreetmap.org/) y [Leaflet](https://leafletjs.com/).
- Bibliografía de jQuery: Bibeault y Katz, *jQuery 1.4* (Anaya, 2011), y York, *Beginning JavaScript and CSS Development with jQuery* (Wiley, 2009). Ajax: Ballard y Moncur, *Sams Teach Yourself Ajax, JavaScript and PHP* (2008).
- Bibliografía de HTML5 de las páginas 212–216: Gauchat, *El gran libro de HTML5, CSS3 & Javascript* (2017 en este PDF); *Desarrollo de juegos en HTML5* (Anaya, 2012); Holzner, *HTML5 in 10 Minutes* (2011); Lubbers, Albers y Salim, *Pro HTML5 Programming* (2010); Rowell, *HTML5 Canvas Cookbook* (2011). Los años se conservan como aparecen, incluida la diferencia respecto a la cita de Gauchat en el tema anterior.

**Cobertura:** se revisan las 221 páginas, incluidos los catálogos de métodos, los seis diagramas de JSON, modelos Ajax, capturas de servicios, código Canvas, geolocalización, SVG, Plotly, referencias y ejercicios. Se integran 14 figuras originales. El [inventario de los 213 archivos adjuntos](ejemplos.md) conserva sus nombres y dependencias locales; los originales no se han modificado para que coincidan artificialmente con los apuntes. Se señalan erratas de sintaxis, nombres y URLs y límites de versiones, formatos, permisos y ejecución asíncrona. No se han probado servicios remotos ni se amplía con teoría externa lo que el PDF solo enumera.
