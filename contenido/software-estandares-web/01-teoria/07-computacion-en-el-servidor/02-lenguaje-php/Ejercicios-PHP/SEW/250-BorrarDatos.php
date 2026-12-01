<?php
// 250-BorrarDatos.php
// Versión 1.2 28/Noviembre/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo
// Maneja excepciones y pide confirmación antes de borrar

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

$servername = "localhost";
$username   = "DBUSERSEW";
$password   = "DBPSWDSEW";
$database   = "agenda";

try {

    $db = new mysqli(
        $servername,
        $username,
        $password,
        $database
    );

    $db->set_charset("utf8");

    echo "<h2>Conexión establecida</h2>";

    // FASE 1: Confirmación del borrado
    if (
        isset($_POST["nombre"]) &&
        !isset($_POST["confirmar"])
    ) {

        $nombre = trim($_POST["nombre"]);

        $consultaPre = $db->prepare(
            "SELECT * FROM persona WHERE nombre = ?"
        );

        $consultaPre->bind_param("s", $nombre);
        $consultaPre->execute();

        $resultado = $consultaPre->get_result();

        if ($resultado->num_rows > 0) {

            echo "<h3>Registros encontrados</h3>";

            while ($fila = $resultado->fetch_assoc()) {

                echo "<p>";
                echo "id = " . $fila["id"];
                echo " / dni = " . $fila["dni"];
                echo " / nombre = " . $fila["nombre"];
                echo " / apellidos = " . $fila["apellidos"];
                echo "</p>";
            }

            echo "<h3>¿Desea borrar estos registros?</h3>";

            echo '<form method="post">';
            echo '<input type="hidden" name="nombre" value="' .
                 htmlspecialchars($nombre) . '">';
            echo '<input type="hidden" name="confirmar" value="SI">';
            echo '<input type="submit" value="Confirmar borrado">';
            echo '</form>';

        } else {

            echo "<p>No se encontraron registros con ese nombre.</p>";
        }
    }

    // FASE 2: Borrado después de confirmar
    elseif (
        isset($_POST["nombre"]) &&
        isset($_POST["confirmar"]) &&
        $_POST["confirmar"] === "SI"
    ) {

        $nombre = trim($_POST["nombre"]);

        $consultaPre = $db->prepare(
            "DELETE FROM persona WHERE nombre = ?"
        );

        $consultaPre->bind_param("s", $nombre);
        $consultaPre->execute();

        echo "<p>";
        echo "Borrados "
             . $consultaPre->affected_rows
             . " registros.";
        echo "</p>";

    }

    // Mostrar siempre el contenido actual de la tabla
    echo "<hr>";
    echo "<h3>Contenido actual de la tabla persona</h3>";

    $resultado = $db->query(
        "SELECT * FROM persona"
    );

    if ($resultado->num_rows > 0) {

        echo "<p>id - dni - nombre - apellidos</p>";

        while ($fila = $resultado->fetch_assoc()) {

            echo "<p>";
            echo $fila["id"] . " - ";
            echo $fila["dni"] . " - ";
            echo $fila["nombre"] . " - ";
            echo $fila["apellidos"];
            echo "</p>";
        }

    } else {
        echo "<p>Tabla vacía</p>";
    }
}
catch (mysqli_sql_exception $e) {

    echo "<h2>Error de MySQL</h2>";
    echo "<p>" .
         htmlspecialchars($e->getMessage()) .
         "</p>";

}
catch (Exception $e) {

    echo "<h2>Error de aplicación</h2>";
    echo "<p>" .
         htmlspecialchars($e->getMessage()) .
         "</p>";

}
finally {

    if (isset($db) && $db instanceof mysqli) {
        $db->close();
    }
}
?>