<?php

declare(strict_types=1);

//031-Scraper-Vuelta.php
//Versión 1.0 26/Noviembre/2026. Juan Manuel Cueva Lovelle. Universidad de Oviedo

/**
 * Obtiene y valida la etapa.
 */
function obtenerEtapa(): int
{
    $etapa = filter_input(
        INPUT_GET,
        'etapa',
        FILTER_VALIDATE_INT,
        [
            'options' => [
                'min_range' => 1,
                'max_range' => 21
            ]
        ]
    );

    return $etapa ?: 1;
}

if (isset($_GET['descargar'])) {

    $etapa = obtenerEtapa();

    $url =
        "https://www.lavuelta.es/es/clasificaciones/etapa-$etapa";

    $scraper = new ScraperVuelta($url);

    $scraper->procesar();

    $scraper->enviarCsv(
        "etapa{$etapa}.csv"
    );

    exit;
}

class Corredor
{
    public function __construct(
        public string $puesto,
        public string $corredor,
        public string $dorsal,
        public string $equipo,
        public string $tiempo,
        public string $diferencia,
        public string $bonificacion,
        public string $penalizacion
    ) {
    }

    public function toArray(): array
    {
        return [
            $this->puesto,
            $this->corredor,
            $this->dorsal,
            $this->equipo,
            $this->tiempo,
            $this->diferencia,
            $this->bonificacion,
            $this->penalizacion
        ];
    }
}

class ScraperVuelta
{
    private array $corredores = [];

    public function __construct(
        private string $url
    ) {
    }

    public function getCorredores(): array
    {
        return $this->corredores;
    }

    public function getNumeroCorredores(): int
    {
        return count($this->corredores);
    }

    private function descargarHtml(): string
    {
        $context = stream_context_create([
            'http' => [
                'header' => "User-Agent: Mozilla/5.0\r\n",
                'timeout' => 30
            ]
        ]);

        $html = file_get_contents(
            $this->url,
            false,
            $context
        );

        if ($html === false) {
            throw new RuntimeException(
                'No se pudo descargar la página'
            );
        }

        return $html;
    }

    public function procesar(): void
    {
        $html = $this->descargarHtml();

        libxml_use_internal_errors(true);

        $dom = new DOMDocument();

        $dom->loadHTML($html);

        $xpath = new DOMXPath($dom);

        $filas = $xpath->query(
            "//tr[contains(@class,'rankingTables__row')]"
        );

        foreach ($filas as $fila) {

            $columnas = $xpath->query(
                "./td",
                $fila
            );

            if ($columnas->length < 9) {
                continue;
            }

            $corredorNodo = $xpath->query(
                ".//*[contains(@class,'rankingTables__row__profile--name')]",
                $fila
            )->item(0);

            $corredor = $corredorNodo
                ? trim($corredorNodo->textContent)
                : '';

            $this->corredores[] = new Corredor(
                trim($columnas->item(0)->textContent),
                $corredor,
                trim($columnas->item(3)->textContent),
                trim(preg_replace('/\s+/', ' ', $columnas->item(4)->textContent)),
                trim(preg_replace('/\s+/', ' ', $columnas->item(5)->textContent)),
                trim(preg_replace('/\s+/', ' ', $columnas->item(6)->textContent)),
                trim(preg_replace('/\s+/', ' ', $columnas->item(7)->textContent)),
                trim(preg_replace('/\s+/', ' ', $columnas->item(8)->textContent))
            );
        }
    }

    public function mostrar(int $limite = 15): void
    {
        echo "<pre>";

        foreach (
            array_slice(
                $this->corredores,
                0,
                $limite
            ) as $corredor
        ) {
            printf(
                "%3s %-30s %4s %-35s %-15s %-18s %-10s %-10s\n",
                $corredor->puesto,
                $corredor->corredor,
                $corredor->dorsal,
                $corredor->equipo,
                $corredor->tiempo,
                $corredor->diferencia,
                $corredor->bonificacion,
                $corredor->penalizacion
            );
        }

        echo "</pre>";
    }

    public function enviarCsv(
        string $nombreFichero
    ): void
    {
        header(
            'Content-Type: text/csv; charset=UTF-8'
        );

        header(
            'Content-Disposition: attachment; filename="' .
            $nombreFichero .
            '"'
        );

        $fp = fopen(
            'php://output',
            'w'
        );

        fprintf(
            $fp,
            chr(0xEF) .
            chr(0xBB) .
            chr(0xBF)
        );

        fputcsv(
            $fp,
            [
                'Puesto',
                'Corredor',
                'Dorsal',
                'Equipo',
                'Tiempo',
                'Diferencia',
                'Bonificacion',
                'Penalizacion'
            ],
            ';'
        );

        foreach (
            $this->corredores
            as $corredor
        ) {
            fputcsv(
                $fp,
                $corredor->toArray(),
                ';'
            );
        }

        fclose($fp);
    }
}

$etapa = obtenerEtapa();

$url =
    "https://www.lavuelta.es/es/clasificaciones/etapa-$etapa";

$scraper = new ScraperVuelta($url);

$scraper->procesar();

?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Scraper Vuelta</title>
    <link rel="stylesheet" href="031-Scraper-Vuelta.css">
</head>
<body>

<h1>Scraper Vuelta</h1>

<section>

    <h2>Seleccionar etapa</h2>

    <form method="get">

        <label for="etapa">
            Etapa (1 a 21):
        </label>

        <input
            type="number"
            id="etapa"
            name="etapa"
            min="1"
            max="21"
            required
            value="<?= $etapa ?>"
        >

        <button type="submit">
            Consultar
        </button>

    </form>

</section>

<section>

    <h2>Resultados etapa <?= $etapa ?></h2>

    <p>
        Corredores encontrados:
        <?= $scraper->getNumeroCorredores() ?>
    </p>

    <?php
    $scraper->mostrar();
    ?>

    <p>
        <a href="?etapa=<?= $etapa ?>&descargar=1">
            Descargar CSV
        </a>
    </p>

</section>
<section>
        <h2>Código fuente PHP</h2>
        <?php
            $archivo = "031-CodigoPHP.php";
            $codigoFuente = implode('', file($archivo));
            echo '<pre><code>', htmlentities($codigoFuente), '</code></pre>';
        ?>
</section>

</body>
</html>