<?php
declare(strict_types=1);

//295-agenda.php
//Versión 1.0 29/Noviembre/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo

error_reporting(E_ALL);
ini_set('display_errors', '1');

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

class AgendaDAO
{
    private mysqli $db;

    public function __construct()
    {
        try {

            $this->db = new mysqli(
                "localhost",
                "DBUSERSEW",
                "DBPSWDSEW",
                "agenda"
            );

            $this->db->set_charset("utf8mb4");

        } catch (mysqli_sql_exception $e) {

            throw new Exception(
                "Error de conexión: " . $e->getMessage()
            );
        }
    }

    public function insertar(
        string $nombre,
        string $apellidos,
        string $dni,
        string $telefono,
        string $direccion,
        string $ciudad,
        string $codigoPostal,
        string $pais
    ): void {

        try {

            $sql = "
                INSERT INTO persona
                (
                    nombre,
                    apellidos,
                    dni,
                    telefono,
                    direccion,
                    ciudad,
                    codigo_postal,
                    pais
                )
                VALUES (?,?,?,?,?,?,?,?)
            ";

            $stmt = $this->db->prepare($sql);

            $stmt->bind_param(
                "ssssssss",
                $nombre,
                $apellidos,
                $dni,
                $telefono,
                $direccion,
                $ciudad,
                $codigoPostal,
                $pais
            );

            $stmt->execute();

            $stmt->close();

            echo "<p>Persona insertada correctamente.</p>";

        } catch (mysqli_sql_exception $e) {

            if ($e->getCode() === 1062) {
                throw new Exception(
                    "Ya existe una persona con ese DNI."
                );
            }

            throw $e;
        }
    }

    public function buscar(string $dni): void
    {
        $sql = "SELECT * FROM persona WHERE dni=?";

        $stmt = $this->db->prepare($sql);

        $stmt->bind_param("s", $dni);

        $stmt->execute();

        $resultado = $stmt->get_result();

        $fila = $resultado->fetch_assoc();

        if (!$fila) {
            throw new Exception(
                "No existe ninguna persona con DNI $dni"
            );
        }

        echo "<h3>Persona encontrada</h3>";

        echo "<table border='1' cellpadding='5'>";

        foreach ($fila as $campo => $valor) {

            echo "<tr>";
            echo "<th>" . htmlspecialchars($campo) . "</th>";
            echo "<td>" . htmlspecialchars((string)$valor) . "</td>";
            echo "</tr>";
        }

        echo "</table>";

        $stmt->close();
    }

    public function modificar(
        string $nombre,
        string $apellidos,
        string $dni,
        string $telefono,
        string $direccion,
        string $ciudad,
        string $codigoPostal,
        string $pais
    ): void {

        $sql = "
            UPDATE persona
            SET
                nombre=?,
                apellidos=?,
                telefono=?,
                direccion=?,
                ciudad=?,
                codigo_postal=?,
                pais=?
            WHERE dni=?
        ";

        $stmt = $this->db->prepare($sql);

        $stmt->bind_param(
            "ssssssss",
            $nombre,
            $apellidos,
            $telefono,
            $direccion,
            $ciudad,
            $codigoPostal,
            $pais,
            $dni
        );

        $stmt->execute();

        if ($stmt->affected_rows === 0) {
            throw new Exception(
                "No existe ninguna persona con DNI $dni."
            );
        }

        echo "<p>Registro modificado correctamente.</p>";

        $stmt->close();
    }

    public function eliminar(string $dni): void
    {
        $sql = "DELETE FROM persona WHERE dni=?";

        $stmt = $this->db->prepare($sql);

        $stmt->bind_param("s", $dni);

        $stmt->execute();

        if ($stmt->affected_rows === 0) {
            throw new Exception(
                "No existe ninguna persona con DNI $dni."
            );
        }

        echo "<p>Registro eliminado correctamente.</p>";

        $stmt->close();
    }

    public function listar(): void
    {
        $sql = "
            SELECT *
            FROM persona
            ORDER BY apellidos,nombre
        ";

        $resultado = $this->db->query($sql);

        echo "<h2>Listado de personas</h2>";

        echo "<table border='1' cellpadding='5'>";

        echo "
        <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellidos</th>
            <th>DNI</th>
            <th>Teléfono</th>
            <th>Dirección</th>
            <th>Ciudad</th>
            <th>Código Postal</th>
            <th>País</th>
        </tr>
        ";

        while ($fila = $resultado->fetch_assoc()) {

            echo "<tr>";

            echo "<td>" . htmlspecialchars((string)$fila['id']) . "</td>";
            echo "<td>" . htmlspecialchars($fila['nombre']) . "</td>";
            echo "<td>" . htmlspecialchars($fila['apellidos']) . "</td>";
            echo "<td>" . htmlspecialchars($fila['dni']) . "</td>";
            echo "<td>" . htmlspecialchars($fila['telefono']) . "</td>";
            echo "<td>" . htmlspecialchars($fila['direccion']) . "</td>";
            echo "<td>" . htmlspecialchars($fila['ciudad']) . "</td>";
            echo "<td>" . htmlspecialchars($fila['codigo_postal']) . "</td>";
            echo "<td>" . htmlspecialchars($fila['pais']) . "</td>";

            echo "</tr>";
        }

        echo "</table>";
    }

    public function cerrar(): void
    {
        $this->db->close();
    }
}

$agenda = null;
?>

<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Agenda-MySQLi</title>
</head>
<body>
<h1>Agenda</h1>
<hr>
<h2>Buscar</h2>
<form method="post">
    <p>
        <input type="hidden" name="accion" value="buscar">
        DNI: <input type="text" name="dni" required>
        <input type="submit" value="Buscar">
    </p>
</form>
<hr>
<?php

try {

    $agenda = new AgendaDAO();

    if (isset($_POST['accion'])) {

        switch ($_POST['accion']) {

            case 'insertar':

                $agenda->insertar(
                    $_POST['nombre'],
                    $_POST['apellidos'],
                    $_POST['dni'],
                    $_POST['telefono'] ?? '',
                    $_POST['direccion'] ?? '',
                    $_POST['ciudad'] ?? '',
                    $_POST['codigo_postal'] ?? '',
                    $_POST['pais'] ?? ''
                );
                break;

            case 'buscar':

                $agenda->buscar(
                    $_POST['dni']
                );
                break;

            case 'modificar':

                $agenda->modificar(
                    $_POST['nombre'],
                    $_POST['apellidos'],
                    $_POST['dni'],
                    $_POST['telefono'] ?? '',
                    $_POST['direccion'] ?? '',
                    $_POST['ciudad'] ?? '',
                    $_POST['codigo_postal'] ?? '',
                    $_POST['pais'] ?? ''
                );
                break;

            case 'eliminar':

                $agenda->eliminar(
                    $_POST['dni']
                );
                break;

            case 'listar':

                $agenda->listar();
                break;
        }
    }

} catch (mysqli_sql_exception $e) {

    echo "<h3>Error MySQL</h3>";
    echo "<p>Código: {$e->getCode()}</p>";
    echo "<p>{$e->getMessage()}</p>";

} catch (Exception $e) {

    echo "<h3>Error de aplicación</h3>";
    echo "<p>{$e->getMessage()}</p>";

} finally {

    if ($agenda instanceof Agenda) {
        $agenda->cerrar();
    }
}
?>

<h2>Listado</h2>
<form method="post">
    <input type="hidden" name="accion" value="listar">
    <input type="submit" value="Listar Personas">
</form>
<hr>

<h2>Insertar</h2>
<form method="post">
    <input type="hidden" name="accion" value="insertar">
    <p>Nombre: <input type="text" name="nombre" required></p>
    <p>Apellidos:<input type="text" name="apellidos" required></p>
    <p>DNI: <input type="text" name="dni" required>
    <p>Teléfono: <input type="text" name="telefono">
    <p>Dirección: <input type="text" name="direccion">
    <p>Ciudad: <input type="text" name="ciudad">
    <p>Código Postal: <input type="text" name="codigo_postal">
    <p>País: <input type="text" name="pais">
    <p><input type="submit" value="Insertar"></p>
</form>
<hr>

<h2>Modificar</h2>
<form method="post">
    <input type="hidden" name="accion" value="modificar">
    <p>DNI: <input type="text" name="dni" required>
    <p>Nombre: <input type="text" name="nombre" required>
    <p>Apellidos: <input type="text" name="apellidos" required>
    <p>Teléfono: <input type="text" name="telefono">
    <p>Dirección: <input type="text" name="direccion">
    <p>Ciudad: <input type="text" name="ciudad">
    <p>Código Postal: <input type="text" name="codigo_postal">
    <p>País: <input type="text" name="pais">
    <p><input type="submit" value="Modificar"></p>
</form>
<hr>

<h2>Eliminar</h2>
<form method="post">
    <input type="hidden" name="accion" value="eliminar">
    DNI: <input type="text" name="dni" required>
    <input type="submit" value="Eliminar">
</form>
<hr>

</body>
</html>
