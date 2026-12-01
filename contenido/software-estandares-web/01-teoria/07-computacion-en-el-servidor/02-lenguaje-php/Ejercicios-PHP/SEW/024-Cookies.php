<?php
//setcookie(nombre, valor, expira, path, dominio, securidad);
setcookie("nombre", "Juan Manuel Cueva Lovelle", time()+3600, "/","", 0);
setcookie("edad", "60", time()+3600, "/", "",  0);

// Eliminar las cookies, usando una fecha de expiración ya pasada

//setcookie( "nombre", "", time()- 60, "/","", 0);
//setcookie( "edad", "", time()- 60, "/","", 0);

//echo "<p>Eliminadas las cookies</p>";
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8"/>
    <title>Cookies</title>
	<link rel="stylesheet" href="024-Cookies.css"/>
</head>
<body>
	<h1>Cookies usando COOKIE</h1>  
    <section>
        <h2>Código fuente PHP</h2>
        <?php
            $archivo = "024-CodigoPHP.php";
            $codigoFuente = implode('', file($archivo));
            echo '<pre><code>', htmlentities($codigoFuente), '</code></pre>';
        ?>
    </section>
    <section>
        <h2>Ejecución del código PHP</h2>
        <?php
            eval($codigoFuente);
        ?>
    </section>    
    <footer>
        <a href="http://validator.w3.org/check/referer" hreflang="en-us">
            <img src="valid-html5-button.png" alt="¡HTML5 válido!" />
        </a>
        <a href="http://jigsaw.w3.org/css-validator/check/referer">
            <img style="border:0;width:88px;height:31px" src="http://jigsaw.w3.org/css-validator/images/vcss" alt="¡CSS Válido!" />
        </a>
    </footer>
</body>
</html>
