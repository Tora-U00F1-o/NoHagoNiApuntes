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
    <h1>290 - Eliminar una base de datos con MySQLi manejando excepciones</h1>
    <section>
        <h2>Resultado interpretado</h2>     
        <p>Elimina la base de datos "agenda"</p>      
    <?php
        // Versión 1.0 23/Noviembre/2020 Juan Manuel Cueva Lovelle. Universidad de Oviedo
        // Versión 1.2 29/Noviembre/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo
        // Manejo de excepciones

        mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
        $db = null;
        try {
            // Datos de la base de datos
            $servername = "localhost";
            $username   = "DBUSERSEW";
            $password   = "DBPSWDSEW";
            $database   = "agenda";
            // Conexión al SGBD
            $db = new mysqli(
                $servername,
                $username,
                $password,
                $database
            );
            $db->set_charset("utf8");
            echo "<p>Conexión establecida con {$db->host_info}</p>";
            // Elimina la base de datos agenda
            $consulta = "DROP DATABASE agenda";
            $db->query($consulta);
            echo "<p>Eliminada la base de datos 'agenda'</p>";
        } catch (mysqli_sql_exception $e) {
            echo "<p>Error de MySQL:</p>";
            echo "<ul>";
            echo "<li>Código: {$e->getCode()}</li>";
            echo "<li>Mensaje: {$e->getMessage()}</li>";
            echo "</ul>";
        } catch (Exception $e) {
            echo "<p>Error general:</p>";
            echo "<ul>";
            echo "<li>{$e->getMessage()}</li>";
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