<?php
    declare(strict_types=1);
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <title>Recursos PHP - Cristina Pelayo - JM Cueva</title>
    <meta charset="utf-8"/>  
    <meta name="author" content="Cris Pelayo JM Cueva" /> 
    <!-- enlace a la hoja de estilos -->
    <link href="270-MySQL.css" rel="stylesheet" />
</head>   
<body> 
    <h1>270 - Eliminar columna en una tabla con MySQLi manejando excepciones</h1>
    <section>
        <h2>Resultado interpretado</h2>     
        <p>Elimina la columna "dni" en la tabla "persona" de la base de datos "agenda"</p>      
    <?php
        // Versión 1.0 23/Noviembre/2020 Juan Manuel Cueva Lovelle. Universidad de Oviedo
        // Versión 1.2 29/Noviembre/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo
        // Manejo de excepciones
         
        mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

        $db = null;

        try {

            $db = new mysqli(
                "localhost",
                "DBUSERSEW",
                "DBPSWDSEW",
                "agenda"
            );

            echo "<p>Conexión establecida.</p>";

            $consulta = "ALTER TABLE persona DROP COLUMN dni";

            $db->query($consulta);

            echo "<p>Columna 'dni' eliminada.</p>";

        } catch (mysqli_sql_exception $e) {

            echo "<p>Error MySQL:</p>";
            echo "<ul>";
            echo "<li>Código: {$e->getCode()}</li>";
            echo "<li>Mensaje: "
            . htmlspecialchars($e->getMessage())
            . "</li>";
            echo "</ul>";

        } finally {

            if ($db instanceof mysqli) {
                $db->close();
                echo "<p>Conexión cerrada.</p>";
            }
        }
        ?>        
    </section>
</body>
</html>