<?php
declare(strict_types=1); //Comprobación estricta de tipos

//300-Gestion-cursos.php
//Versión 1.0 28/Noviembre.2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo

class GestionCursos
{
    private mysqli $cn;

    public function __construct()
    {
        $this->cn = new mysqli(
            "localhost",
            "root",
            "",
            "gestion_cursos"
        );

        if ($this->cn->connect_error) {
            die("Error de conexión: " . $this->cn->connect_error);
        }

        $this->cn->set_charset("utf8");
    }

    /*==================================================
      ESTUDIANTES
    ==================================================*/

    public function insertarEstudiante(
        string $nombre,
        string $email
    ): bool {

        $sql = "INSERT INTO estudiantes(nombre,email)
                VALUES (?,?)";

        $stmt = $this->cn->prepare($sql);
        $stmt->bind_param("ss",$nombre,$email);

        return $stmt->execute();
    }

    public function modificarEstudiante(
        int $id,
        string $nombre,
        string $email
    ): bool {

        $sql = "
            UPDATE estudiantes
            SET nombre=?,
                email=?
            WHERE id_estudiante=?
        ";

        $stmt = $this->cn->prepare($sql);
        $stmt->bind_param(
            "ssi",
            $nombre,
            $email,
            $id
        );

        return $stmt->execute();
    }

    public function eliminarEstudiante(
        int $id
    ): bool {

        $sql = "
            DELETE FROM estudiantes
            WHERE id_estudiante=?
        ";

        $stmt = $this->cn->prepare($sql);
        $stmt->bind_param("i",$id);

        return $stmt->execute();
    }

    public function obtenerEstudiantes(): array
    {
        $datos=[];

        $res=$this->cn->query(
            "SELECT *
             FROM estudiantes
             ORDER BY nombre"
        );

        while($fila=$res->fetch_assoc())
        {
            $datos[]=$fila;
        }

        return $datos;
    }

    /*==================================================
      CURSOS
    ==================================================*/

    public function insertarCurso(
        string $nombre,
        string $descripcion
    ): bool {

        $sql="
            INSERT INTO cursos
            (
                nombre_curso,
                descripcion
            )
            VALUES (?,?)
        ";

        $stmt=$this->cn->prepare($sql);
        $stmt->bind_param(
            "ss",
            $nombre,
            $descripcion
        );

        return $stmt->execute();
    }

    public function modificarCurso(
        int $id,
        string $nombre,
        string $descripcion
    ): bool {

        $sql="
            UPDATE cursos
            SET nombre_curso=?,
                descripcion=?
            WHERE id_curso=?
        ";

        $stmt=$this->cn->prepare($sql);

        $stmt->bind_param(
            "ssi",
            $nombre,
            $descripcion,
            $id
        );

        return $stmt->execute();
    }

    public function eliminarCurso(
        int $id
    ): bool {

        $sql="
            DELETE FROM cursos
            WHERE id_curso=?
        ";

        $stmt=$this->cn->prepare($sql);
        $stmt->bind_param("i",$id);

        return $stmt->execute();
    }

    public function obtenerCursos(): array
    {
        $datos=[];

        $res=$this->cn->query(
            "SELECT *
             FROM cursos
             ORDER BY nombre_curso"
        );

        while($fila=$res->fetch_assoc())
        {
            $datos[]=$fila;
        }

        return $datos;
    }

    /*==================================================
      INSCRIPCIONES
    ==================================================*/

    public function insertarInscripcion(
        int $estudiante,
        int $curso
    ): bool {

        $fecha=date("Y-m-d");

        $sql="
            INSERT INTO inscripciones
            (
                id_estudiante,
                id_curso,
                fecha_inscripcion
            )
            VALUES (?,?,?)
        ";

        $stmt=$this->cn->prepare($sql);

        $stmt->bind_param(
            "iis",
            $estudiante,
            $curso,
            $fecha
        );

        return $stmt->execute();
    }

    public function eliminarInscripcion(
        int $id
    ): bool {

        $sql="
            DELETE FROM inscripciones
            WHERE id_inscripcion=?
        ";

        $stmt=$this->cn->prepare($sql);

        $stmt->bind_param("i",$id);

        return $stmt->execute();
    }

    public function obtenerInscripciones(): array
    {
        $datos=[];

        $sql="
            SELECT
                i.id_inscripcion,
                e.nombre estudiante,
                c.nombre_curso curso,
                i.fecha_inscripcion
            FROM inscripciones i
            JOIN estudiantes e
                ON e.id_estudiante=i.id_estudiante
            JOIN cursos c
                ON c.id_curso=i.id_curso
            ORDER BY estudiante
        ";

        $res=$this->cn->query($sql);

        while($fila=$res->fetch_assoc())
        {
            $datos[]=$fila;
        }

        return $datos;
    }
}

$gestion = new GestionCursos();

$mensaje="";

/*==================================================
  PROCESAMIENTO
==================================================*/

if(isset($_POST["insertar_estudiante"]))
{
    $gestion->insertarEstudiante(
        $_POST["nombre"],
        $_POST["email"]
    );

    $mensaje="Estudiante creado";
}

if(isset($_POST["modificar_estudiante"]))
{
    $gestion->modificarEstudiante(
        (int)$_POST["id_estudiante"],
        $_POST["nombre"],
        $_POST["email"]
    );

    $mensaje="Estudiante modificado";
}

if(isset($_POST["eliminar_estudiante"]))
{
    $gestion->eliminarEstudiante(
        (int)$_POST["id_estudiante"]
    );

    $mensaje="Estudiante eliminado";
}

if(isset($_POST["insertar_curso"]))
{
    $gestion->insertarCurso(
        $_POST["nombre_curso"],
        $_POST["descripcion"]
    );

    $mensaje="Curso creado";
}

if(isset($_POST["modificar_curso"]))
{
    $gestion->modificarCurso(
        (int)$_POST["id_curso"],
        $_POST["nombre_curso"],
        $_POST["descripcion"]
    );

    $mensaje="Curso modificado";
}

if(isset($_POST["eliminar_curso"]))
{
    $gestion->eliminarCurso(
        (int)$_POST["id_curso"]
    );

    $mensaje="Curso eliminado";
}

if(isset($_POST["insertar_inscripcion"]))
{
    $gestion->insertarInscripcion(
        (int)$_POST["id_estudiante"],
        (int)$_POST["id_curso"]
    );

    $mensaje="Inscripción creada";
}

if(isset($_POST["eliminar_inscripcion"]))
{
    $gestion->eliminarInscripcion(
        (int)$_POST["id_inscripcion"]
    );

    $mensaje="Inscripción eliminada";
}

$estudiantes = $gestion->obtenerEstudiantes();
$cursos = $gestion->obtenerCursos();
$inscripciones = $gestion->obtenerInscripciones();
?>

<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Gestión de Cursos</title>

<style>

body{
    font-family:Arial, Helvetica, sans-serif;
    margin:1.5em;
}

fieldset{
    margin-bottom:0.5em;
}

table{
    border-collapse:collapse;
    width:100%;
}

th,td{
    border:1px solid #ccc;
    padding:0.5em;
}

th{
    background:#dddddd;
}

.mensaje{
    color:green;
    font-weight:bold;
}


input[type=text],
input[type=email]{
    width:95%;
}

</style>


</head>
<body>

<h1>Gestión de Cursos</h1>

<h3 style="color:green;">
<?= $mensaje ?>
</h3>

<fieldset>
<legend>Nuevo estudiante</legend>

<form method="post">
Nombre:
<input type="text" name="nombre" required>

Email:
<input type="email" name="email" required>

<input type="submit"
       name="insertar_estudiante"
       value="Guardar">
</form>

</fieldset>

<fieldset>
<legend>Nuevo curso</legend>

<form method="post">

Nombre:
<input type="text"
       name="nombre_curso"
       required>

Descripción:
<input type="text"
       name="descripcion"
       required>

<input type="submit"
       name="insertar_curso"
       value="Guardar">

</form>
</fieldset>

<fieldset>
<legend>Nueva inscripción</legend>

<form method="post">

<select name="id_estudiante">

<?php foreach($estudiantes as $e): ?>
<option value="<?= $e['id_estudiante']; ?>">
<?= htmlspecialchars($e['nombre']); ?>
</option>
<?php endforeach; ?>

</select>

<select name="id_curso">

<?php foreach($cursos as $c): ?>
<option value="<?= $c['id_curso']; ?>">
<?= htmlspecialchars($c['nombre_curso']); ?>
</option>
<?php endforeach; ?>

</select>

<input type="submit"
       name="insertar_inscripcion"
       value="Inscribir">

</form>

</fieldset>

<h2>Estudiantes</h2>

<table>

<tr>
<th>ID</th>
<th>Nombre</th>
<th>Email</th>
<th>Modificar</th>
<th>Eliminar</th>
</tr>

<?php foreach($estudiantes as $e): ?>

<tr>

<form method="post">

<td>
<input type="hidden"
       name="id_estudiante"
       value="<?= $e['id_estudiante']; ?>">
<?= $e['id_estudiante']; ?>
</td>

<td>
<input type="text"
       name="nombre"
       value="<?= htmlspecialchars($e['nombre']); ?>">
</td>

<td>
<input type="email"
       name="email"
       value="<?= htmlspecialchars($e['email']); ?>">
</td>

<td>
<input type="submit"
       name="modificar_estudiante"
       value="Modificar">
</td>

<td>
<input type="submit"
       name="eliminar_estudiante"
       value="Eliminar">
</td>

</form>

</tr>

<?php endforeach; ?>

</table>

<h2>Cursos</h2>

<table>

<tr>
<th>ID</th>
<th>Curso</th>
<th>Descripción</th>
<th>Modificar</th>
<th>Eliminar</th>
</tr>

<?php foreach($cursos as $c): ?>

<tr>

<form method="post">

<td>
<input type="hidden"
       name="id_curso"
       value="<?= $c['id_curso']; ?>">
<?= $c['id_curso']; ?>
</td>

<td>
<input type="text"
       name="nombre_curso"
       value="<?= htmlspecialchars($c['nombre_curso']); ?>">
</td>

<td>
<input type="text"
       name="descripcion"
       value="<?= htmlspecialchars($c['descripcion']); ?>">
</td>

<td>
<input type="submit"
       name="modificar_curso"
       value="Modificar">
</td>

<td>
<input type="submit"
       name="eliminar_curso"
       value="Eliminar">
</td>

</form>

</tr>

<?php endforeach; ?>

</table>

<h2>Inscripciones</h2>

<table>

<tr>
<th>ID</th>
<th>Estudiante</th>
<th>Curso</th>
<th>Fecha</th>
<th>Eliminar</th>
</tr>

<?php foreach($inscripciones as $i): ?>

<tr>

<td><?= $i['id_inscripcion']; ?></td>
<td><?= htmlspecialchars($i['estudiante']); ?></td>
<td><?= htmlspecialchars($i['curso']); ?></td>
<td><?= $i['fecha_inscripcion']; ?></td>

<td>

<form method="post">

<input type="hidden"
       name="id_inscripcion"
       value="<?= $i['id_inscripcion']; ?>">

<input type="submit"
       name="eliminar_inscripcion"
       value="Eliminar">

</form>

</td>

</tr>

<?php endforeach; ?>

</table>

</body>
</html>