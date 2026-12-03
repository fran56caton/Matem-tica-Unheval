namespace {

constexpr double pi = 3.14159265358979323846;
constexpr double step_seconds = 1.0 / 240.0;

extern "C" double host_sin(double) __attribute__((import_module("math"), import_name("sin")));
extern "C" double host_cos(double) __attribute__((import_module("math"), import_name("cos")));

struct State {
    double angle;
    double angular_velocity;
};

State state{};
double length = 1;
double gravity = 9.81;
double elapsed = 0;
double initial_angle = 0;

State derivative(State value) {
    return {value.angular_velocity, -gravity / length * host_sin(value.angle)};
}

State advance(State value, State rate, double seconds) {
    return {value.angle + rate.angle * seconds, value.angular_velocity + rate.angular_velocity * seconds};
}

}  // namespace

extern "C" {

void pendulum_reset(double new_length, double new_gravity, double angle_degrees) {
    length = new_length;
    gravity = new_gravity;
    initial_angle = angle_degrees * pi / 180.0;
    state = {initial_angle, 0};
    elapsed = 0;
}

void pendulum_step() {
    // Classical fourth-order Runge–Kutta for θ'' = −(g/L) sin(θ).
    const State first = derivative(state);
    const State second = derivative(advance(state, first, step_seconds / 2));
    const State third = derivative(advance(state, second, step_seconds / 2));
    const State fourth = derivative(advance(state, third, step_seconds));
    state.angle += step_seconds / 6 * (first.angle + 2 * second.angle + 2 * third.angle + fourth.angle);
    state.angular_velocity += step_seconds / 6 *
        (first.angular_velocity + 2 * second.angular_velocity + 2 * third.angular_velocity + fourth.angular_velocity);
    elapsed += step_seconds;
}

double pendulum_angle() {
    return state.angle;
}

double pendulum_elapsed() {
    return elapsed;
}

double pendulum_kinetic() {
    const double speed = length * state.angular_velocity;
    return 0.5 * speed * speed;
}

double pendulum_potential() {
    return gravity * length * (1 - host_cos(state.angle));
}

double pendulum_small_angle_period() {
    return 2 * pi * __builtin_sqrt(length / gravity);
}

double pendulum_period() {
    // Elliptic integral via the arithmetic-geometric mean, for a release from rest.
    double arithmetic = 1;
    double geometric = host_cos(initial_angle / 2);
    for (int iteration = 0; iteration < 8; iteration++) {
        const double next = (arithmetic + geometric) / 2;
        geometric = __builtin_sqrt(arithmetic * geometric);
        arithmetic = next;
    }
    return pendulum_small_angle_period() / arithmetic;
}

}
