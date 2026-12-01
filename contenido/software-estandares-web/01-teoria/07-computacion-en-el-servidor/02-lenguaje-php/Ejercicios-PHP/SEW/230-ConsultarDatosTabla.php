<!DOCTYPE html>
<html lang="es">
<head>
    <title>Recursos PHP - Cristina Pelayo - JM Cueva</title>
    <meta charset="utf-8">
    <meta name="author" content="Cris Pelayo JM Cueva">
    <link href="230-MySQL.css" rel="stylesheet">
</head>
<body>
<h1>230 - Consultar datos de una tabla con MySQLi manejando excepciones</h1>
<section>
    <h2>Resultado interpretado</h2>
    <p>Consulta de los valores de la tabla "persona" de la base de datos "agenda"</p>
<?php
// Versión 1.1 22/Noviembre/2020 Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Versión 1.2 28/Noviembre/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Versión con excepciones

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try 
{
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

    echo "<p>Conexión establecida con " . $db->host_info . "</p>";

    // Consultar la tabla persona
    $resultado = $db->query(
        "SELECT * FROM persona"
    );

    if ($resultado->num_rows > 0) {

        echo "<p>Los datos en la tabla 'persona' son:</p>";
        echo "<p>Número de filas = " . $resultado->num_rows . "</p>";

        echo "<ul>";
        echo "<li>id - dni - nombre - apellidos</li>";

        while ($row = $resultado->fetch_assoc()) {

            echo "<li>"
                . $row['id']
                . " - "
                . $row['dni']
                . " - "
                . $row['nombre']
                . " - "
                . $row['apellidos']
                . "</li>";
        }

        echo "</ul>";

    } else {

        echo "<p>Tabla vacía. Número de filas = "
            . $resultado->num_rows
            . "</p>";
    }

    $resultado->free();
    $db->close();
}

catch (mysqli_sql_exception $e) {

    echo "<h3>Error de base de datos</h3>";
    echo "<p>"
        . htmlspecialchars($e->getMessage())
        . "</p>";
}

catch (Exception $e) {

    echo "<h3>Error general</h3>";
    echo "<p>"
        . htmlspecialchars($e->getMessage())
        . "</p>";
}
?>
</section>
</body>
</html>
