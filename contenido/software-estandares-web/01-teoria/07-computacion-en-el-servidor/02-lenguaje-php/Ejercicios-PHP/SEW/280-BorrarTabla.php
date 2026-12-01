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
    <link href="280-MySQL.css" rel="stylesheet" />
</head>   
<body> 
    <h1>280 - Eliminar una tabla con MySQLi manejando excepciones</h1>
    <section>
        <h2>Resultado interpretado</h2>     

    <?php
        // Versión 1.0 23/Noviembre/2020 Juan Manuel Cueva Lovelle. Universidad de Oviedo
        // Versión 1.2 29/Noviembre/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo
        // Manejo de excepciones

        // Activar excepciones en MySQLi
        mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

        // Datos de la base de datos
        $servername = "localhost";
        $username   = "DBUSERSEW";
        $password   = "DBPSWDSEW";
        $database   = "agenda";

        $db = null;

        try {

            // Conexión al SGBD
            $db = new mysqli(
                $servername,
                $username,
                $password,
                $database
            );

            echo "<p>Conexión establecida.</p>";

            // Eliminar la tabla persona
            $consulta = "DROP TABLE persona;";

            // Ejecutar la consulta
            $db->query($consulta);

            echo "<p>Eliminada la tabla 'persona'de la base de datos 'agenda'</p>";

        } catch (mysqli_sql_exception $e) {

            echo "<p><strong>Error MySQL:</strong></p>";
            echo "<ul>";
            echo "<li>Código: " . $e->getCode() . "</li>";
            echo "<li>Mensaje: " . htmlspecialchars($e->getMessage()) . "</li>";
            echo "</ul>";

        } catch (Exception $e) {

            echo "<p><strong>Error general:</strong></p>";
            echo "<ul>";
            echo "<li>" . htmlspecialchars($e->getMessage()) . "</li>";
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