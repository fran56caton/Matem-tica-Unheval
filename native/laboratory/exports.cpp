#include "model.hpp"

namespace {

enum class Experiment {
    trajectory, spring, orbit, collision, circuit, waves, lens, heat, riemann, probability
};

Experiment experiment;
lab::Settings settings{};
lab::State state{};
double output[lab::channels]{};

void advance(double dt) {
    const double before = state.time;
    switch (experiment) {
        case Experiment::trajectory: lab::projectile_step(state, settings, dt); return;
        case Experiment::spring: lab::spring_step(state, settings, dt); return;
        case Experiment::orbit: lab::orbit_step(state, settings, dt); return;
        case Experiment::collision: lab::collision_step(state, settings, dt); break;
        default: break;
    }
    state.time = before + dt;
}

lab::Point sample(double x) {
    switch (experiment) {
        case Experiment::trajectory: return lab::projectile_read(state, settings);
        case Experiment::spring: return lab::spring_read(state, settings);
        case Experiment::orbit: return lab::orbit_read(state, settings);
        case Experiment::collision: return lab::collision_read(state, settings);
        case Experiment::circuit: return lab::circuit_read(x, settings);
        case Experiment::waves: return lab::wave_read(x, state.time, settings);
        case Experiment::lens: return lab::lens_read(x, settings);
        case Experiment::heat: return lab::diffusion_read(x, state.time, settings);
        case Experiment::riemann: return lab::integral_read(x, settings);
        case Experiment::probability: return lab::probability_read(static_cast<int>(x), settings);
    }
    return {};
}

} // namespace

extern "C" {

void lab_reset(int model, double first, double second, double third) {
    experiment = static_cast<Experiment>(model);
    settings = {first, second, third};
    switch (experiment) {
        case Experiment::trajectory: state = lab::projectile_start(settings); break;
        case Experiment::spring: state = lab::spring_start(settings); break;
        case Experiment::orbit: state = lab::orbit_start(settings); break;
        case Experiment::collision: state = lab::collision_start(settings); break;
        default: state = {}; break;
    }
}

double lab_tick(double delta) {
    constexpr double step = 1.0 / 240;
    double remaining = lab::min(0.1, lab::max(0, delta));
    while (remaining > step) {
        advance(step);
        remaining -= step;
    }
    if (remaining > 0) advance(remaining);
    return state.time;
}

const double* lab_sample(double x) {
    const auto point = sample(x);
    for (int channel = 0; channel < lab::channels; ++channel) output[channel] = point.value[channel];
    return output;
}

int lab_finished() {
    return state.stopped && (experiment == Experiment::trajectory || experiment == Experiment::orbit);
}

} // extern "C"
