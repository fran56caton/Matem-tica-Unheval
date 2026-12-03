#pragma once

namespace lab {

constexpr double pi = 3.14159265358979323846;
constexpr double gravity = 9.81;
constexpr int channels = 6;

struct Settings {
    double first, second, third;
};

struct State {
    double x{}, y{}, vx{}, vy{}, time{};
    bool stopped{};
};

struct Point {
    double value[channels]{};
};

inline double max(double a, double b) { return a > b ? a : b; }
inline double min(double a, double b) { return a < b ? a : b; }
inline double abs(double a) { return a < 0 ? -a : a; }
inline double sqrt(double a) { return __builtin_sqrt(a); }
inline double length(double x, double y) { return sqrt(x * x + y * y); }

extern "C" {
double sin(double);
double cos(double);
double exp(double);
}

State projectile_start(Settings settings);
void projectile_step(State& state, Settings settings, double dt);
Point projectile_read(State state, Settings settings);

State spring_start(Settings settings);
void spring_step(State& state, Settings settings, double dt);
Point spring_read(State state, Settings settings);

State orbit_start(Settings settings);
void orbit_step(State& state, Settings settings, double dt);
Point orbit_read(State state, Settings settings);

State collision_start(Settings settings);
void collision_step(State& state, Settings settings, double dt);
Point collision_read(State state, Settings settings);

Point circuit_read(double time, Settings settings);
Point wave_read(double x, double time, Settings settings);
Point lens_read(double phase, Settings settings);
Point diffusion_read(double x, double time, Settings settings);
Point integral_read(double x, Settings settings);
Point probability_read(int successes, Settings settings);

} // namespace lab
