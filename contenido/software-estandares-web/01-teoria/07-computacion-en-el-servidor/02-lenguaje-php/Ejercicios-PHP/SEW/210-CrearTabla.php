<!DOCTYPE html>
<html lang="es">
<head>
    <title>Recursos PHP - Cristina Pelayo - JM Cueva</title>
    <meta charset="utf-8">
    <meta name="author" content="Cris Pelayo JM Cueva">
    <link href="210-MySQL.css" rel="stylesheet">
</head>
<body>
<h1>210-Crear Tabla con MySQLi con manejo de excepciones</h1>
<section>
    <h2>Resultado interpretado</h2>
    <p>Se crea la tabla "persona" en la Base de Datos "agenda"</p>
    <ul>
        <li>Tabla persona (id, dni, nombre, apellidos)</li>
    </ul>
<?php
//Versión 1.1 22/Noviembre/2020 Juan Manuel Cueva Lovelle. Universidad de Oviedo
//Versión 1.2 28/Noviembre/2020 Juan Manuel Cueva Lovelle. Universidad de Oviedo
//Versión con excepciones
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
try {
    // Datos de conexión
    $servername = "localhost";
    $username   = "DBUSERSEW";
    $password   = "DBPSWDSEW";
    $database   = "agenda";
    // Conexión
    $db = new mysqli(
        $servername,
        $username,
        $password
    );
    // Seleccionar la base de datos
    $db->select_db($database);
    // Opcional: establecer codificación
    $db->set_charset("utf8");
    // Crear tabla
    $crearTabla = "
        CREATE TABLE IF NOT EXISTS persona (
            id INT NOT NULL AUTO_INCREMENT,
            dni VARCHAR(9) NOT NULL,
            nombre VARCHAR(255) NOT NULL,
            apellidos VARCHAR(255) NOT NULL,
            PRIMARY KEY (id)
        )
    ";
    $db->query($crearTabla);
    echo "<p>Tabla 'persona' creada con éxito.</p>";
    // Cerrar conexión
    $db->close();
}
catch (mysqli_sql_exception $e) {
    echo "<p>Error de MySQL: "
        . htmlspecialchars($e->getMessage())
        . "</p>";
}
catch (Exception $e) {
    echo "<p>Error general: "
        . htmlspecialchars($e->getMessage())
        . "</p>";
}
?>
</section>
</body>
</html>