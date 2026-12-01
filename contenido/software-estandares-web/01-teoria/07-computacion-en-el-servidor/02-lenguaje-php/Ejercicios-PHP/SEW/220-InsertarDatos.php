<?php
// Versión 1.1 22/Noviembre/2020 Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Versión 1.2 28/Noviembre/2020 Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Usa manejo de excepciones

// Activar excepciones en MySQLi
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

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
    echo "<h2>Conexión establecida</h2>";
    
    // Preparar la sentencia
    $consultaPre = $db->prepare(
        "INSERT INTO persona (dni, nombre, apellidos)
         VALUES (?, ?, ?)"
    );

    // Asociar parámetros
    $consultaPre->bind_param(
        "sss",
        $_POST["dni"],
        $_POST["nombre"],
        $_POST["apellidos"]
    );

    // Ejecutar la sentencia
    $consultaPre->execute();

    // Mostrar resultados
    echo "<p>Filas agregadas: "
        . $consultaPre->affected_rows
        . "</p>";

    // Cerrar recursos
    $consultaPre->close();
    $db->close();
}
catch (mysqli_sql_exception $e) {
    echo "<h2>Error de base de datos</h2>";
    echo "<p>" . htmlspecialchars($e->getMessage()) . "</p>";
}
catch (Exception $e) {
    echo "<h2>Error general</h2>";
    echo "<p>" . htmlspecialchars($e->getMessage()) . "</p>";
}
?>