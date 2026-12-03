<?php
declare(strict_types=1);

use Unheval\Laboratory\Practice;
use Unheval\Laboratory\Reference;
use Unheval\Laboratory\Report;

require_once __DIR__ . '/../server/laboratory/Practice.php';
require_once __DIR__ . '/../server/laboratory/Reference.php';
require_once __DIR__ . '/../server/laboratory/Report.php';

function respond(int $status, array $payload): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'Envía una predicción mediante POST.']);
}

$type = strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]));
if ($type !== 'application/json') {
    respond(415, ['error' => 'La solicitud debe estar en formato JSON.']);
}

try {
    $raw = file_get_contents('php://input', false, null, 0, 8193);
    if ($raw === false || strlen($raw) > 8192) {
        respond(413, ['error' => 'La solicitud supera el tamaño permitido.']);
    }
    $body = json_decode($raw, true, 16, JSON_THROW_ON_ERROR);
    if (!is_array($body) || !is_string($body['lab'] ?? null) || strlen($body['lab']) > 40 ||
        !in_array($body['action'] ?? null, ['evaluate', 'report'], true)) {
        respond(422, ['error' => 'Indica la práctica y el tipo de consulta.']);
    }

    $practice = Practice::fromCatalog($body['lab']);
    $settings = $practice->settings($body['settings'] ?? null);
    $prediction = Practice::number($body['prediction'] ?? null);
    $reference = Reference::evaluate($practice, $settings);

    if ($body['action'] === 'report') {
        $observation = Report::observation($body['observation'] ?? '');
        $document = Report::create($practice, $settings, $reference, $prediction, $observation);
        header('Content-Type: text/markdown; charset=utf-8');
        header('Content-Disposition: attachment; filename="informe-' . $practice->slug . '.md"');
        echo $document;
        exit;
    }
    respond(200, $reference->assess($prediction));
} catch (JsonException) {
    respond(400, ['error' => 'No se pudo interpretar el JSON.']);
} catch (DomainException $error) {
    respond(422, ['error' => $error->getMessage()]);
} catch (Throwable $error) {
    error_log('UNHEVAL laboratory: ' . $error::class);
    respond(500, ['error' => 'No se pudo evaluar la práctica. Inténtalo nuevamente.']);
}
