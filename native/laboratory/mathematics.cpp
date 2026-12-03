#include "model.hpp"

namespace lab {

namespace {

double function_value(int curve, double x) {
    switch (curve) {
        case 1: return x * x;
        case 2: return sin(x) + 1;
        default: return exp(x / 2);
    }
}

double antiderivative(int curve, double x) {
    switch (curve) {
        case 1: return x * x * x / 3;
        case 2: return x - cos(x);
        default: return 2 * exp(x / 2);
    }
}

double riemann_sum(int curve, int count, double method, double width) {
    double sum = 0;
    for (int interval = 0; interval < count; ++interval) {
        sum += function_value(curve, (interval + method) * width);
    }
    return sum * width;
}

double binomial_mass(int trials, int successes, double probability) {
    if (successes < 0 || successes > trials) return 0;
    double result = 1;
    // Multiply the combination and Bernoulli factors together.
    for (int index = 1; index <= successes; ++index) {
        result *= (trials - successes + index) * probability / index;
    }
    for (int index = successes; index < trials; ++index) result *= 1 - probability;
    return result;
}

} // namespace

Point integral_read(double x, Settings settings) {
    constexpr double end = 3;
    const int count = static_cast<int>(settings.first);
    const int curve = static_cast<int>(settings.second);
    const double method = settings.third / 2;
    const double width = end / count;
    const int part = static_cast<int>(min(count - 1, max(x, 0) / width));
    const double exact_area = antiderivative(curve, end) - antiderivative(curve, 0);
    const double estimate = riemann_sum(curve, count, method, width);
    const double height = function_value(curve, (part + method) * width);
    return {{function_value(curve, x), height, estimate, exact_area, estimate - exact_area, width}};
}

Point probability_read(int successes, Settings settings) {
    const int trials = static_cast<int>(settings.first);
    const double probability = settings.second;
    const int threshold = static_cast<int>(settings.third);
    double tail = 0;
    for (int value = threshold; value <= trials; ++value) {
        tail += binomial_mass(trials, value, probability);
    }
    const double mean = trials * probability;
    return {{binomial_mass(trials, successes, probability), mean,
        sqrt(mean * (1 - probability)), min(1, tail), static_cast<double>(threshold), static_cast<double>(successes)}};
}

} // namespace lab
