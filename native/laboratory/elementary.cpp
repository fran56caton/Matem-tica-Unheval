#include "model.hpp"

namespace lab {

double sin(double angle) {
    constexpr double turn = 2 * pi;
    const double cycles = angle / turn;
    double x = angle - turn * static_cast<int>(cycles + (cycles >= 0 ? 0.5 : -0.5));
    if (x > pi / 2) x = pi - x;
    if (x < -pi / 2) x = -pi - x;

    double term = x;
    double sum = x;
    for (int order = 3; order <= 17; order += 2) {
        term *= -x * x / (order * (order - 1));
        sum += term;
    }
    return sum;
}

double cos(double angle) { return sin(angle + pi / 2); }

double exp(double x) {
    if (x < -700) return 0;
    constexpr double log_two = 0.69314718055994530942;
    const int exponent = static_cast<int>(x / log_two + (x >= 0 ? 0.5 : -0.5));
    const double residual = x - exponent * log_two;
    double term = 1;
    double sum = 1;
    for (int order = 1; order <= 14; ++order) {
        term *= residual / order;
        sum += term;
    }

    double scale = 1;
    double factor = exponent < 0 ? 0.5 : 2;
    for (int power = exponent < 0 ? -exponent : exponent; power > 0; power >>= 1) {
        if (power & 1) scale *= factor;
        if (power > 1) factor *= factor;
    }
    return sum * scale;
}

} // namespace lab
