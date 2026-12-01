<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8"/>
    <title>Gestión de memoria</title>
	<link rel="stylesheet" href="030-GestionMemoria.css"/>
</head>
<body>
	<h1>Gestión de memoria</h1>  
    <section>
        <h2>Código fuente PHP</h2>
        <?php
            $archivo = "030-CodigoPHP.php";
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
