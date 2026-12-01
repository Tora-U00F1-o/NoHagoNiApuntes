<!DOCTYPE html>
<html lang="es">
<head>
    <title>Recursos PHP - Cristina Pelayo - JM Cueva</title>
    <meta charset="utf-8"/>
    <meta name="author" content="Cris Pelayo JM Cueva"/>
    <link href="200-MySQL.css" rel="stylesheet"/>
</head>
<body>
    <h1>200-Creación de la Base de Datos con MySQLi con manejo de excepciones</h1>
    <section>
        <h2>Resultado interpretado</h2>
        <p>Se crea la base de datos "agenda" utilizando ordenación en español</p>
        <p>PRECONDICIÓN: debe existir el usuario en la base de datos MySQL creado en XAMPP</p>
<?php
//Versión 1.1 22/noviembre/2020 Juan Manuel Cueva Lovelle. Universidad de Oviedo
//Versión 1.2 28/noviembre/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo
//Versión con manejo de excepciones

// Necesario para que MySQLi informa automáticamente de los errores en el manejo de excepciones
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

$servername = "localhost";
$username   = "DBUSERSEW";
$password   = "DBPSWDSEW";

$db = null;
try {
    // Conexión al servidor
    $db = new mysqli($servername, $username, $password);
    echo "<p>Conexión establecida con {$db->host_info}</p>";
    // Creación de la base de datos
    $cadenaSQL = "
        CREATE DATABASE IF NOT EXISTS agenda
        COLLATE utf8_spanish_ci
    ";
    $db->query($cadenaSQL);
    echo "<p>Base de datos 'agenda' creada con éxito</p>";
}
catch (mysqli_sql_exception $e) {
    echo "<p>Error MySQL: "
        . htmlspecialchars($e->getMessage())
        . "</p>";
}
catch (Exception $e) {
    echo "<p>Error general: "
        . htmlspecialchars($e->getMessage())
        . "</p>";
}
finally {
    if ($db !== null) {
        $db->close();
    }
    echo "<p>Conexión cerrada</p>";
}
?>
    </section>
</body>
</html>