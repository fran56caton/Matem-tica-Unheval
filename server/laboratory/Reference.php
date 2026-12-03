<?php
declare(strict_types=1);

namespace Unheval\Laboratory;

use DomainException;

final readonly class Reference
{
    private const STANDARD_GRAVITY = 9.81;
    private const ORBIT_RADIUS_AU = 1.3;
    private const INTEGRAL_LIMIT = 3.0;

    public function __construct(
        public float $value,
        public string $reasoning,
        public string $hint,
        public float $minimumTolerance = 0.03,
    ) {
    }

    public static function evaluate(Practice $practice, array $settings): self
    {
        [$a, $b, $c] = $settings;

        return match ($practice->slug) {
            'trayectoria' => new self(
                $a ** 2 * sin(2 * deg2rad($b)) / self::STANDARD_GRAVITY,
                'Al igualar la altura de lanzamiento con la de llegada, el tiempo de vuelo ideal es 2v₀ sen(θ)/g. Multiplícalo por la rapidez horizontal v₀ cos(θ).',
                'Usa el seno del doble del ángulo. Trabaja en grados o conviértelos a radianes según tu calculadora.',
            ),
            'resorte' => new self(
                2 * M_PI * sqrt($a / $b),
                'La frecuencia angular del oscilador sin rozamiento es √(k/m). El período es 2π dividido entre esa frecuencia.',
                'Divide la masa entre la rigidez antes de extraer la raíz.',
            ),
            'orbitas' => new self(
                2 * M_PI * sqrt($a / self::ORBIT_RADIUS_AU),
                'En unidades de ua, años y masas solares, μ = 4π²M. Para una órbita circular, la aceleración centrípeta iguala μ/r² y v = √(μ/r).',
                'Usa r = 1,3 ua y la masa estelar elegida. El factor de rapidez controla el lanzamiento.',
            ),
            'choques' => new self(
                (1 + $b) * $c / (1 + $a),
                'Combina el balance de momento con vᴮ − vᴬ = e·uᴬ. El carrito A tiene masa unitaria y el carrito B comienza en reposo.',
                'La restitución determina la velocidad relativa; combina esa relación con el balance de momento.',
            ),
            'circuito-rc' => new self(
                $a * $b / 1000,
                'La constante de tiempo es R·C. Al multiplicar kΩ por µF, la conversión a segundos introduce un factor de 10⁻³.',
                'Convierte kΩ a Ω y µF a F. Multiplica después de convertir.',
                0.005,
            ),
            'interferencia' => new self(
                sqrt(max(0, 1 + $c ** 2 + 2 * $c * cos(deg2rad($b)))),
                'Suma las amplitudes como vectores fasoriales. La magnitud del vector resultante depende del coseno del desfase.',
                'Considera la amplitud de la primera onda igual a uno y recuerda convertir el desfase si es necesario.',
            ),
            'lentes' => self::thinLens($a, $b),
            'difusion' => new self(
                ($b + $c) / 2,
                'En el equilibrio la segunda derivada espacial de la temperatura es cero. El perfil es lineal entre los extremos y el punto medio toma su promedio.',
                'La difusividad cambia el tiempo para llegar al equilibrio. El valor final depende de las temperaturas de ambos extremos.',
            ),
            'integracion' => self::integral((int) $b),
            'probabilidad' => self::binomial((int) $a, $b, (int) $c),
        };
    }

    private static function thinLens(float $focus, float $objectDistance): self
    {
        if (abs($objectDistance - $focus) < 1e-9) {
            throw new DomainException('En el foco los rayos salen paralelos. Cambia la distancia base antes de evaluar una distancia imagen finita.');
        }
        return new self(
            $focus * $objectDistance / ($objectDistance - $focus),
            'Despeja dᵢ de 1/f = 1/dₒ + 1/dᵢ. El signo negativo representa la ubicación virtual de la imagen en el lado del objeto.',
            'Resta 1/dₒ de 1/f antes de invertir el resultado. Conserva el signo.',
        );
    }

    private static function integral(int $curve): self
    {
        [$value, $primitive] = match ($curve) {
            1 => [self::INTEGRAL_LIMIT ** 3 / 3, 'x³/3'],
            2 => [self::INTEGRAL_LIMIT - cos(self::INTEGRAL_LIMIT) + 1, 'x − cos x'],
            3 => [2 * (exp(self::INTEGRAL_LIMIT / 2) - 1), '2e^(x/2)'],
        };
        return new self(
            $value,
            'Evalúa la primitiva ' . $primitive . ' en x = 3 y resta su valor en x = 0.',
            'Aplica el teorema fundamental del cálculo a los extremos del intervalo.',
        );
    }

    private static function binomial(int $trials, float $probability, int $threshold): self
    {
        $mass = (1 - $probability) ** $trials;
        $tail = $threshold === 0 ? $mass : 0.0;
        for ($successes = 1; $successes <= $trials; ++$successes) {
            $mass *= ($trials - $successes + 1) * $probability / ($successes * (1 - $probability));
            if ($successes >= $threshold) {
                $tail += $mass;
            }
        }
        return new self(
            min(1.0, $tail),
            'Acumula las probabilidades desde el umbral hasta n, ambos inclusive. Si el umbral es mayor que n, la suma es cero.',
            'Suma la cola superior de la distribución. El valor del umbral también se incluye.',
            0.002,
        );
    }

    public function assess(float $prediction): array
    {
        $error = abs($prediction - $this->value);
        $tolerance = max($this->minimumTolerance, 0.015 * abs($this->value));
        $correct = $error <= $tolerance;
        return [
            'correct' => $correct,
            'absoluteError' => round($error, 8),
            'tolerance' => round($tolerance, 8),
            'feedback' => $correct ? $this->reasoning : $this->hint,
        ];
    }
}
