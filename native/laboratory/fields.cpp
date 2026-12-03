#include "model.hpp"

namespace lab {

Point circuit_read(double time, Settings settings) {
    const double resistance = 1000 * settings.first;
    const double capacitance = 0.000001 * settings.second;
    const double supply = settings.third;
    const double time_constant = resistance * capacitance;
    const double decay = exp(-time / time_constant);
    const double voltage = supply * (1 - decay);
    const double current_milliamps = 1000 * supply * decay / resistance;
    const double energy_millijoules = 500 * capacitance * voltage * voltage;
    return {{voltage, current_milliamps, time_constant, energy_millijoules, 100 * (1 - decay), supply}};
}

Point wave_read(double x, double time, Settings settings) {
    const double wave_number = 2 * pi / settings.first;
    const double phase_shift = settings.second * pi / 180;
    const double rotation = 2 * pi * time;
    const double first = sin(wave_number * x - rotation);
    const double second = settings.third * sin(wave_number * x - rotation + phase_shift);
    const double envelope = sqrt(max(0, 1 + settings.third * settings.third + 2 * settings.third * cos(phase_shift)));
    return {{first, second, first + second, envelope, x, time}};
}

Point lens_read(double phase, Settings settings) {
    const double focal_length = settings.first;
    const double distance = phase < 0 ? -phase : settings.second + settings.third * sin(phase);
    const double denominator = distance - focal_length;
    constexpr double object_height = 2.2;
    if (abs(denominator) < 0.04) return {{distance, 0, 0, 0, focal_length, 1}};
    const double image_distance = focal_length * distance / denominator;
    const double magnification = -image_distance / distance;
    return {{distance, image_distance, magnification, object_height * magnification, focal_length, 0}};
}

Point diffusion_read(double x, double time, Settings settings) {
    const double diffusivity = settings.first;
    const double left = settings.second;
    const double right = settings.third;
    const double equilibrium = left + (right - left) * x;
    double temperature = equilibrium;
    double spatial_derivative = right - left;
    // Fourier coefficients for a uniform 20 °C rod with fixed endpoint temperatures.
    for (int mode = 1; mode <= 48; ++mode) {
        const double frequency = mode * pi;
        const double parity = mode % 2 == 0 ? 1 : -1;
        const double coefficient = 2 * ((20 - left) - parity * (20 - right)) / frequency;
        const double term = coefficient * exp(-diffusivity * frequency * frequency * time);
        temperature += term * sin(frequency * x);
        spatial_derivative += term * frequency * cos(frequency * x);
    }
    if (time == 0 && x > 0 && x < 1) temperature = 20;
    if (x == 0) temperature = left;
    if (x == 1) temperature = right;
    return {{temperature, equilibrium, -diffusivity * spatial_derivative, x, left, right}};
}

} // namespace lab
