#include "model.hpp"

namespace lab {

namespace {

struct Derivative {
    double x, y, vx, vy;
};

State offset(State state, Derivative rates, double dt) {
    state.x += rates.x * dt;
    state.y += rates.y * dt;
    state.vx += rates.vx * dt;
    state.vy += rates.vy * dt;
    state.time += dt;
    return state;
}

template<class Force>
void runge_kutta(State& state, double dt, Force derivative) {
    const auto a = derivative(state);
    const auto b = derivative(offset(state, a, dt / 2));
    const auto c = derivative(offset(state, b, dt / 2));
    const auto d = derivative(offset(state, c, dt));
    const auto mean = [](double a, double b, double c, double d) {
        return (a + 2 * b + 2 * c + d) / 6;
    };
    state = offset(state, {
        mean(a.x, b.x, c.x, d.x), mean(a.y, b.y, c.y, d.y),
        mean(a.vx, b.vx, c.vx, d.vx), mean(a.vy, b.vy, c.vy, d.vy)
    }, dt);
}

Derivative orbital_force(State state, double mass) {
    const double radius = max(length(state.x, state.y), 0.12);
    const double scale = -mass / (radius * radius * radius);
    return {state.vx, state.vy, scale * state.x, scale * state.y};
}

} // namespace

State projectile_start(Settings settings) {
    const double radians = settings.second * pi / 180;
    return {0, 0, settings.first * cos(radians), settings.first * sin(radians)};
}

void projectile_step(State& state, Settings settings, double dt) {
    if (state.stopped) return;
    const State previous = state;
    runge_kutta(state, dt, [drag = settings.third](State current) {
        const double friction = drag * length(current.vx, current.vy);
        return Derivative{current.vx, current.vy, -friction * current.vx, -gravity - friction * current.vy};
    });
    if (state.y < 0) {
        const double fraction = previous.y / (previous.y - state.y);
        state.x = previous.x + (state.x - previous.x) * fraction;
        state.time = previous.time + dt * fraction;
        state.vx = previous.vx + (state.vx - previous.vx) * fraction;
        state.vy = previous.vy + (state.vy - previous.vy) * fraction;
        state.y = 0;
        state.stopped = true;
    }
}

Point projectile_read(State state, Settings settings) {
    const double ideal_range = settings.first * settings.first
        * sin(2 * settings.second * pi / 180) / gravity;
    return {{state.x, state.y, length(state.vx, state.vy), ideal_range, state.vx, state.vy}};
}

State spring_start(Settings) { return {0.65}; }

void spring_step(State& state, Settings settings, double dt) {
    runge_kutta(state, dt, [settings](State current) {
        return Derivative{current.vx, 0, -(settings.second * current.x + settings.third * current.vx) / settings.first, 0};
    });
}

Point spring_read(State state, Settings settings) {
    const double kinetic = 0.5 * settings.first * state.vx * state.vx;
    const double potential = 0.5 * settings.second * state.x * state.x;
    return {{state.x, state.vx, kinetic, potential, kinetic + potential, 2 * pi * sqrt(settings.first / settings.second)}};
}

State orbit_start(Settings settings) {
    constexpr double initial_radius = 1.3;
    constexpr double tau = 2 * pi;
    const double circular_speed = tau * sqrt(settings.first / initial_radius);
    return {initial_radius, 0, 0, circular_speed * settings.second};
}

void orbit_step(State& state, Settings settings, double dt) {
    if (state.stopped) return;
    const double gravitational_parameter = 4 * pi * pi * settings.first;
    const auto start = orbital_force(state, gravitational_parameter);
    // Velocity Verlet preserves the geometry of bound orbits over long runs.
    state.x += state.vx * dt + start.vx * dt * dt / 2;
    state.y += state.vy * dt + start.vy * dt * dt / 2;
    const auto end = orbital_force(state, gravitational_parameter);
    state.vx += (start.vx + end.vx) * dt / 2;
    state.vy += (start.vy + end.vy) * dt / 2;
    state.time += dt;
    state.stopped = length(state.x, state.y) < 0.20 || length(state.x, state.y) > 25;
}

Point orbit_read(State state, Settings settings) {
    const double radius = length(state.x, state.y);
    const double speed = length(state.vx, state.vy);
    const double energy = speed * speed / 2 - 4 * pi * pi * settings.first / max(radius, 0.12);
    return {{state.x, state.y, radius, speed, energy, state.x * state.vy - state.y * state.vx}};
}

State collision_start(Settings settings) { return {-2.8, 0, settings.third, 0}; }

void collision_step(State& state, Settings settings, double dt) {
    constexpr double spacing = 0.54;
    const double approach_speed = state.vx - state.vy;
    const double contact_time = (state.y - state.x - spacing) / max(approach_speed, 0.00001);
    if (!state.stopped && approach_speed > 0 && contact_time <= dt) {
        const double before_contact = max(0.0, contact_time);
        state.x += state.vx * before_contact;
        state.y += state.vy * before_contact;
        const double impulse = (1 + settings.second) * approach_speed / (1 + 1 / settings.first);
        state.vx -= impulse;
        state.vy += impulse / settings.first;
        state.stopped = true;
        dt -= before_contact;
    }
    state.x += state.vx * dt;
    state.y += state.vy * dt;
}

Point collision_read(State state, Settings settings) {
    return {{state.x, state.y, state.vx, state.vy, state.vx + settings.first * state.vy,
        (state.vx * state.vx + settings.first * state.vy * state.vy) / 2}};
}

} // namespace lab
