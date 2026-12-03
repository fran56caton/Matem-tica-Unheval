import type { Experiment } from './catalog';

type Exports = {
  memory: WebAssembly.Memory;
  lab_reset: (model: number, ...settings: number[]) => void;
  lab_tick: (delta: number) => number;
  lab_sample: (x: number) => number;
  lab_finished: () => number;
};

export type Item = { x: number; y: number; values: number[]; time?: number };
export type Frame = { time: number; data: number[]; curve: Item[]; finished: boolean };
type ModuleCache = Promise<WebAssembly.Module>;
let moduleCache: ModuleCache | undefined;

async function loadModule() {
  const response = await fetch('/laboratorios-assets/laboratory.wasm');
  if (!response.ok) throw new Error('No se pudo cargar el motor de simulación.');
  return WebAssembly.compile(await response.arrayBuffer());
}

export class Engine {
  private time = 0;
  private settings: number[] = [];
  private history: Item[] = [];
  private lastPoint = -1;

  private constructor(private native: Exports, private model: number, private lab: Experiment) {}

  static async load(model: number, lab: Experiment) {
    moduleCache ??= loadModule().catch((error) => {
      moduleCache = undefined;
      throw error;
    });
    const instance = await WebAssembly.instantiate(await moduleCache);
    return new Engine(instance.exports as unknown as Exports, model, lab);
  }

  reset(settings: number[]) {
    this.settings = [...settings];
    this.native.lab_reset(this.model, ...settings);
    this.time = 0;
    this.history = [];
    this.lastPoint = -1;
    return this.frame();
  }

  advance(delta: number) {
    const limit = this.limit();
    this.time = this.native.lab_tick(Math.min(delta, Math.max(0, limit - this.time)));
    return this.frame();
  }

  limit() {
    if (this.lab.slug === 'circuito-rc') return Math.max(1, 5 * this.settings[0] * this.settings[1] / 1000);
    return this.lab.duration;
  }

  private sample(x: number) {
    const address = this.native.lab_sample(x);
    return Array.from(new Float64Array(this.native.memory.buffer, address, 6));
  }

  private frame(): Frame {
    const slug = this.lab.slug;
    const probe = slug === 'circuito-rc' ? this.time : slug === 'interferencia' ? 2 :
      slug === 'difusion' ? 0.5 : slug === 'lentes' ? this.time * Math.PI / 3 : 0;
    const data = this.sample(probe);
    const finished = Boolean(this.native.lab_finished()) || (this.limit() > 0 && this.time >= this.limit() - 0.00001);
    const channel = this.lab.chart.channel;
    const isHistory = ['trayectoria', 'resorte', 'orbitas', 'choques'].includes(slug);

    if (isHistory) {
      const x = slug === 'trayectoria' ? data[0] : this.time;
      if (this.time - this.lastPoint >= 0.035 || (finished && this.time !== this.lastPoint)) {
        this.history.push({ x, y: data[channel], values: data, time: this.time });
        this.lastPoint = this.time;
      }
      return { time: this.time, data, curve: [...this.history], finished };
    }

    const max = slug === 'circuito-rc' ? this.limit() : slug === 'interferencia' ? 6 :
      slug === 'difusion' ? 1 : slug === 'probabilidad' ? this.settings[0] : 3;
    const steps = slug === 'probabilidad' ? this.settings[0] : 80;
    const curve = Array.from({ length: steps + 1 }, (_, i): Item => {
      if (slug === 'lentes') {
        const distance = 1 + i * 0.36;
        const focus = this.settings[0];
        const values = this.sample(-distance);
        const image = values[1];
        // The graph excludes the neighborhood of the focal singularity.
        const y = Math.abs(distance - focus) < 0.48 || Math.abs(image) > 65 ? NaN : image;
        return { x: distance, y, values };
      }
      const x = max * i / steps;
      const values = this.sample(x);
      return { x, y: values[channel], values };
    });
    return { time: this.time, data, curve, finished };
  }
}
