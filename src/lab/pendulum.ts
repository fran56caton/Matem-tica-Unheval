export type PendulumSettings = {
  length: number;
  gravity: number;
  angle: number;
};

export const initialSettings: PendulumSettings = { length: 1, gravity: 9.81, angle: 30 };
export const stepSeconds = 1 / 240;

type PendulumExports = {
  pendulum_reset: (length: number, gravity: number, angle: number) => void;
  pendulum_step: () => void;
  pendulum_angle: () => number;
  pendulum_elapsed: () => number;
  pendulum_kinetic: () => number;
  pendulum_potential: () => number;
  pendulum_small_angle_period: () => number;
  pendulum_period: () => number;
};

let modulePromise: Promise<WebAssembly.Module> | undefined;

export async function loadPendulum() {
  modulePromise ??= fetch('/laboratorios-assets/pendulum.wasm')
    .then((response) => {
      if (!response.ok) throw new Error('No se pudo descargar el simulador');
      return response.arrayBuffer();
    })
    .then((bytes) => WebAssembly.compile(bytes))
    .catch((error: unknown) => {
      modulePromise = undefined;
      throw error;
    });

  const { exports } = await WebAssembly.instantiate(await modulePromise, {
    math: { sin: Math.sin, cos: Math.cos },
  });
  return exports as unknown as PendulumExports;
}

export type PendulumEngine = Awaited<ReturnType<typeof loadPendulum>>;
