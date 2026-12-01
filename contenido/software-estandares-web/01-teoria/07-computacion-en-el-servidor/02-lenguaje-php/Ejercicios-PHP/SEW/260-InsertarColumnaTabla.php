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
    <h1>260 - Insertar columna en una tabla con MySQLi manejaando excepciones</h1>
    <section>
        <h2>Resultado interpretado</h2> 
        <?php
// Versión 1.2 29/Noviembre/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo
//Maneja excepciones

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

$servername = "localhost";
$username   = "DBUSERSEW";
$password   = "DBPSWDSEW";
$database   = "agenda";

$db = null;

try {

    $db = new mysqli(
        $servername,
        $username,
        $password,
        $database
    );

    $db->set_charset("utf8");

    echo "<p>Conexión establecida.</p>";

    $consulta = "
        ALTER TABLE persona
        ADD telefono VARCHAR(12) NOT NULL
        AFTER apellidos
    ";

    $db->query($consulta);

    echo "<p>Insertada la columna 'telefono' después de 'apellidos'.</p>";

} catch (mysqli_sql_exception $e) {

    echo "<p>Error MySQL:</p>";
    echo "<ul>";
    echo "<li>Código: " . $e->getCode() . "</li>";
    echo "<li>Mensaje: " . htmlspecialchars($e->getMessage()) . "</li>";
    echo "</ul>";

} catch (Exception $e) {

    echo "<p>Error general:</p>";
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