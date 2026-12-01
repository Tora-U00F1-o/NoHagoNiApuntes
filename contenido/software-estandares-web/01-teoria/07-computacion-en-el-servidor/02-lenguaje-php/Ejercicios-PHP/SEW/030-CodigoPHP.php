// 030-CodigoPHP.php
// Gestión de memoria
// Versión 1.0 23/11/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo

echo "<p>Memoria inicial: "
    . memory_get_usage()/1024
    . " Kbytes utilizados</p>";

$datos = range(1, 100000);

echo "<p>Tras crear array datos: "
    . memory_get_usage()/1024
    . " Kbytes utilizados</p>";

$copia = $datos;

echo "<p>Tras copiar array: "
    . memory_get_usage()/1024
    . " Kbytes utilizados</p>";

echo "<p>No aumenta el consumo de memoria porque utiliza Copy-On-Write</p>";

$copia[0] = 999;

echo "<p>Tras modificar copia: "
    . memory_get_usage()/1024
    . " Kbytes utilizados</p>";

unset($copia);

echo "<p>Tras eliminar copia: "
    . memory_get_usage()/1024
    . " Kbytes utilizados</p>";

unset($datos);

echo "<p>Tras eliminar el array datos: "
    . memory_get_usage()/1024
    . " Kbytes utilizados</p>";

// Lista circular

class Nodo
{
    public string $dato;

    public ?Nodo $otro = null;

    public function __construct(string $dato)
    {
        $this->dato = $dato;
    }

    public function __destruct()
    {
        echo "<p>Destruyendo nodo {$this->dato}</p>";
    }
}

$a = new Nodo("Juan");
$b = new Nodo("Manuel");
$c = new Nodo("Cris");

$a->otro = $b;
$b->otro = $c;
$c->otro = $a;

echo "<p>Nodo A: {$a->dato}</p>";
echo "<p>Nodo B: {$b->dato}</p>";
echo "<p>Nodo C: {$c->dato}</p>";

echo "<p>A apunta a: {$a->otro->dato}</p>";
echo "<p>B apunta a: {$b->otro->dato}</p>";
echo "<p>C apunta a: {$c->otro->dato}</p>";

echo "<p>Intento de eliminar variables de lista circular</p>";

unset($a);
unset($b);
unset($c);

echo "<p>El contador de referencias no es cero</p>";

echo "<p>Antes de pasar el recolector de basura: "
    . memory_get_usage()/1024
    . " Kbytes utilizados</p>";

gc_collect_cycles();

echo "<p>Después de pasar el recolector de basura: "
    . memory_get_usage()/1024
    . " Kbytes utilizados</p>";
