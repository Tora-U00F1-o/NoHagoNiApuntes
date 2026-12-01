<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8"/>
    <title>Métodos mágicos</title>
	<link rel="stylesheet" href="029-MetodosMagicos.css"/>
</head>
<body>
	<h1>Métodos mágicos: Creación dinámica de propiedades y métodos de un objeto</h1>  
    <section>
        <h2>Código fuente PHP</h2>
        <?php
            $archivo = "029-CodigoPHP.php";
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
</body>
</html>
