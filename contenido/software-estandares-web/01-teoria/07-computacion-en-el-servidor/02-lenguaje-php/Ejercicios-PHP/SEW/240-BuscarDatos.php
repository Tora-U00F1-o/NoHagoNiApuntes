<?php
// Versión 1.1 22/Noviembre/2020 Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Versión 1.2 28/Noviembre/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo

// Activar excepciones MySQLi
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

    // Preparar la consulta
    $consultaPre = $db->prepare(
        "SELECT * FROM persona WHERE nombre = ?"
    );

    // Obtener el parámetro de búsqueda
    $consultaPre->bind_param(
        's',
        $_POST["nombre"]
    );

    // Ejecutar la consulta
    $consultaPre->execute();

    // Obtener los resultados
    $resultado = $consultaPre->get_result();

    // Visualización de los resultados
    if ($resultado->num_rows > 0) {

        echo "<p>Las filas de la tabla 'persona' que coinciden con la búsqueda son:</p>";

        while ($fila = $resultado->fetch_assoc()) {

            echo "<p>";
            echo "id = " . $fila["id"];
            echo " dni = " . $fila["dni"];
            echo " nombre = " . $fila["nombre"];
            echo " apellidos = " . $fila["apellidos"];
            echo "</p>";
        }

    } else {

        echo "<p>Búsqueda sin resultados</p>";

    }

    // Liberar recursos
    $resultado->free();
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

