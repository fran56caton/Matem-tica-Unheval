<?php
declare(strict_types=1);

namespace Unheval\Laboratory;

use DomainException;
use RuntimeException;

final readonly class Practice
{
    public function __construct(
        public string $slug,
        public string $title,
        public string $formula,
        public string $activity,
        public string $question,
        public string $unit,
        private array $parameters,
    ) {
    }

    public static function fromCatalog(string $slug): self
    {
        $source = file_get_contents(__DIR__ . '/../../shared/laboratory/experiments.json');
        if ($source === false) {
            throw new RuntimeException('No se pudo leer el catálogo de prácticas.');
        }

        foreach (json_decode($source, true, 32, JSON_THROW_ON_ERROR) as $entry) {
            if ($entry['slug'] === $slug) {
                return new self(
                    $slug, $entry['title'], $entry['formula'], $entry['activity'],
                    $entry['question'], $entry['unit'], $entry['params'],
                );
            }
        }
        throw new DomainException('El laboratorio solicitado no existe.');
    }

    public function settings(mixed $values): array
    {
        if (!is_array($values) || !array_is_list($values) || count($values) !== count($this->parameters)) {
            throw new DomainException('Se requieren los tres parámetros de la práctica.');
        }
        $settings = [];
        foreach ($this->parameters as $index => $parameter) {
            $value = self::number($values[$index]);
            if ($value < $parameter['min'] - 1e-9 || $value > $parameter['max'] + 1e-9) {
                throw new DomainException('El parámetro «' . $parameter['name'] . '» está fuera del rango.');
            }
            $steps = ($value - $parameter['min']) / $parameter['step'];
            if (abs($steps - round($steps)) > 1e-6) {
                throw new DomainException('El parámetro «' . $parameter['name'] . '» debe respetar el intervalo del control.');
            }
            $settings[] = $value;
        }
        return $settings;
    }

    public function describe(array $settings): array
    {
        $lines = [];
        foreach ($this->parameters as $index => $parameter) {
            $value = $settings[$index];
            $option = $parameter['choices'][(int) ($value - $parameter['min'])] ?? null;
            $lines[] = $parameter['name'] . ' = ' . ($option ?? ($value . ' ' . $parameter['unit']));
        }
        return $lines;
    }

    public static function number(mixed $value): float
    {
        if ((!is_int($value) && !is_float($value)) || !is_finite((float) $value) || abs((float) $value) > 1e6) {
            throw new DomainException('Ingresa un número finito dentro de un rango razonable.');
        }
        return (float) $value;
    }
}
