<?php
declare(strict_types=1);

namespace Unheval\Laboratory;

use DomainException;

final readonly class Report
{
    public static function create(
        Practice $practice,
        array $settings,
        Reference $reference,
        float $prediction,
        string $observation,
    ): string {
        $assessment = $reference->assess($prediction);
        $status = $assessment['correct'] ? 'Dentro de la tolerancia' : 'Fuera de la tolerancia';
        $parameters = implode("\n", array_map(static fn (string $line): string => '- ' . $line, $practice->describe($settings)));
        $unit = $practice->unit;
        $expected = self::decimal($reference->value);
        $submitted = self::decimal($prediction);
        $error = self::decimal($assessment['absoluteError']);
        $tolerance = self::decimal($assessment['tolerance']);
        $observation = trim($observation) ?: 'Sin observaciones registradas.';
        $quotedObservation = implode("\n", array_map(static fn (string $line): string => '> ' . $line, preg_split('/\R/u', $observation)));

        return <<<MARKDOWN
# {$practice->title}
Escuela Profesional de Matemática y Física · UNHEVAL

## Enunciado
{$practice->question}

## Actividad
{$practice->activity}

## Parámetros
{$parameters}

## Evaluación
- Predicción: {$submitted} {$unit}
- Referencia: {$expected} {$unit}
- Error absoluto: {$error} {$unit}
- Tolerancia: {$tolerance} {$unit}
- Resultado: {$status}

## Desarrollo
{$reference->reasoning}

Modelo: `{$practice->formula}`

## Observaciones
{$quotedObservation}
MARKDOWN . "\n";
    }

    public static function observation(mixed $observation): string
    {
        if (!is_string($observation) || strlen($observation) > 3600 ||
            !preg_match('/\A[^\x00-\x08\x0B\x0C\x0E-\x1F]*\z/u', $observation)) {
            throw new DomainException('La observación debe ser texto y tener hasta 800 caracteres.');
        }
        if (preg_match_all('/./us', $observation) > 800) {
            throw new DomainException('La observación debe tener hasta 800 caracteres.');
        }
        return $observation;
    }

    private static function decimal(float $value): string
    {
        return rtrim(rtrim(number_format($value, 8, ',', ''), '0'), ',');
    }
}
