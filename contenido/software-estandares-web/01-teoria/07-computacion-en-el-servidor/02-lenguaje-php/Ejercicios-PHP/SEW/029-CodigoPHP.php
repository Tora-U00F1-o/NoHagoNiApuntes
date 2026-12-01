// 029-CodigoPHP.php
// Métodos mágicos
// Los métodos mágicos no se llaman directamente
// Se invocan automáticamente cuando ocurre un determinado evento en un objeto

// Creación de propiedades y métodos de un objeto en tiempo de ejecución
// Ejemplo de meta-programación
// Versión 1.0 22/11/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo

declare(strict_types=1); //Activa comprobación estricta de tipos

class PrototipoEstudiante
{
    private string $nombre;
    private array $propiedades = [];
    private array $metodos = [];

    // Se ejecuta al crear el objeto
    public function __construct(string $nombre)
    {
        $this->nombre = $nombre;
        echo "<p>Método mágico: __construct: Crea objeto</p>";
    }

    // Se ejecuta al asignar una propiedad
    public function __set(string $clave, $valor): void
    {
        echo "<p>Método mágico: __set: Asignando '$clave' = '$valor'</p>";
        $this->propiedades[$clave] = $valor;
    }

    // Se ejecuta al obtener una propiedad
    public function __get(string $clave): mixed
    {
        echo "<p>Método mágico: __get: Leyendo '$clave'</p>";

        return $this->propiedades[$clave] ?? null;
    }

    //Añade métodos dinámicos usando closures y __call()
    public function agregarMetodo(string $nombre, Closure $funcion): void
    {
        // Para asociar el closure al objeto y poder usar $this
        // bindTo() convierte una función anónima en un método dinámico 
        // asociado a un objeto concreto. 
        // A partir de ese momento, dentro del closure, $this apunta al objeto 
        // y puede acceder a sus propiedades y métodos como si la función 
        // hubiera sido declarada originalmente dentro de la clase.
        $this->metodos[$nombre] = $funcion->bindTo($this, self::class);
    }

    // Se ejecuta cuando se invocar un método inexistente
    public function __call(string $nombre, array $argumentos): mixed
    {
        if (isset($this->metodos[$nombre])) {

            return $this->metodos[$nombre](...$argumentos);
        }

        throw new BadMethodCallException(
            "El método '$nombre' no existe."
        );
    }

    // Se ejecuta al convertir un objeto a un string
    public function __toString(): string
    {
        return "<p>Método mágico: __toString: Estudiante: {$this->nombre}</p>";
    }

    // Se ejecuta al destruir el objeto
    public function __destruct()
    {
        echo "<p>Método mágico: __destruct: Objeto eliminado</p>";
    }
}

// Crear objeto
$juan = new PrototipoEstudiante("Juan Manuel");

// __set()
$juan->carrera = "Ingeniería Informática del Software";
$juan->edad = 27;
$juan->ojos = "verdes amarronados";
$juan->asignatura = "";
$juan->curso = "";


// __get()
echo $juan->curso;
echo $juan->edad;
echo $juan->ojos;

$juan->agregarMetodo(
    'matricular',
    function (string $asignatura, string $curso): void {
        $this->asignatura = $asignatura;
        $this->curso = $curso;
        echo "<p>Matriculado en '$asignatura' en el curso '$curso'</p>";
    }
);

$juan->matricular(
    "Software y estándares para la Web",
    "2026-27"
);

$juan->agregarMetodo(
    'ver',
    function (): string {
        return "<p>Estudiante: {$this->nombre}</p>"
             . "<p>con {$this->edad} años y ojos {$this->ojos}</p>"
             . "<p>matriculado en {$this->carrera}</p>"
             . "<p>asignatura {$this->asignatura}</p>"
             . "<p>curso {$this->curso}</p>";
    }
);

echo $juan->ver();

// __toString()
echo $juan;
