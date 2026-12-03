import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Pause, Play, RotateCcw, Save, Trash2 } from 'lucide-react';
import { drawAngleChart, drawPendulum, type Sample } from '../lab/drawPendulum';
import { deleteExperiment, getExperiments, saveExperiment, type Experiment } from '../lab/experiments';
import { initialSettings, loadPendulum, stepSeconds, type PendulumEngine, type PendulumSettings } from '../lab/pendulum';
import './PendulumLab.css';

const decimal = new Intl.NumberFormat('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const number = (value: number) => decimal.format(Math.abs(value) < 0.005 ? 0 : value);
const degrees = (radians: number) => radians * 180 / Math.PI;

const controls: { key: keyof PendulumSettings; label: string; min: number; max: number; step: number; unit: string }[] = [
  { key: 'length', label: 'Longitud', min: 0.25, max: 3, step: 0.01, unit: 'm' },
  { key: 'gravity', label: 'Gravedad', min: 1, max: 25, step: 0.01, unit: 'm/s²' },
  { key: 'angle', label: 'Ángulo inicial', min: -120, max: 120, step: 1, unit: '°' },
];

function getReadings(engine: PendulumEngine) {
  return {
    time: engine.pendulum_elapsed(),
    angle: degrees(engine.pendulum_angle()),
    kinetic: engine.pendulum_kinetic(),
    potential: engine.pendulum_potential(),
    period: engine.pendulum_period(),
    approximation: engine.pendulum_small_angle_period(),
  };
}

export function PendulumLab() {
  const [settings, setSettings] = useState(initialSettings);
  const [engine, setEngine] = useState<PendulumEngine>();
  const [readings, setReadings] = useState<ReturnType<typeof getReadings>>();
  const [running, setRunning] = useState(false);
  const [engineError, setEngineError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const diagram = useRef<HTMLCanvasElement>(null);
  const chart = useRef<HTMLCanvasElement>(null);
  const firstControl = useRef<HTMLInputElement>(null);
  const samples = useRef<Sample[]>([]);

  useEffect(() => {
    let active = true;
    loadPendulum().then(
      (result) => { if (active) setEngine(result); },
      () => { if (active) setEngineError(true); },
    );
    return () => { active = false; };
  }, [attempt]);

  useEffect(() => {
    let active = true;
    getExperiments().then(
      (items) => { if (active) setExperiments(items); },
      () => { if (active) setNotice('El almacenamiento de este navegador no está disponible.'); },
    );
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const motionContext = diagram.current?.getContext('2d');
    const chartContext = chart.current?.getContext('2d');
    const theta = settings.angle * Math.PI / 180;
    engine?.pendulum_reset(settings.length, settings.gravity, settings.angle);
    samples.current = [{ time: 0, angle: theta }];
    if (motionContext) drawPendulum(motionContext, theta, settings.length);
    if (chartContext) drawAngleChart(chartContext, samples.current, settings.angle);
    if (engine) setReadings(getReadings(engine));
  }, [engine, settings, resetKey]);

  useEffect(() => {
    if (!engine || !running) return;
    const motionContext = diagram.current?.getContext('2d');
    const chartContext = chart.current?.getContext('2d');
    let animation: number;
    let previous: number | undefined;
    let accumulator = 0;
    let lastReading = Number.NEGATIVE_INFINITY;

    const animate = (now: number) => {
      accumulator += Math.min(0.1, (now - (previous ?? now)) / 1000);
      previous = now;
      while (accumulator >= stepSeconds) {
        engine.pendulum_step();
        accumulator -= stepSeconds;
      }
      const time = engine.pendulum_elapsed();
      const angle = engine.pendulum_angle();
      if (time - (samples.current.at(-1)?.time ?? 0) >= 1 / 30) {
        samples.current.push({ time, angle });
        while (samples.current.length > 1 && samples.current[1].time < time - 8) samples.current.shift();
        if (chartContext) drawAngleChart(chartContext, samples.current, settings.angle);
      }
      if (motionContext) drawPendulum(motionContext, angle, settings.length);
      if (now - lastReading >= 100) {
        setReadings(getReadings(engine));
        lastReading = now;
      }
      animation = requestAnimationFrame(animate);
    };
    animation = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animation);
  }, [running, engine, settings]);

  function configure(next: PendulumSettings) {
    setRunning(false);
    setSettings(next);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || saving) return;
    setSaving(true);
    try {
      setExperiments(await saveExperiment(name, settings));
      setNotice('Experimento guardado en este navegador.');
      setName('');
    } catch {
      setNotice('No se pudo guardar el experimento. Intenta de nuevo.');
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    setSaving(true);
    try {
      setExperiments(await deleteExperiment(id));
      setNotice('Experimento eliminado.');
    } catch {
      setNotice('No se pudo eliminar el experimento. Intenta de nuevo.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="pendulum" id="pendulo" aria-labelledby="pendulum-title">
      <div className="pendulum__wrap">
        <header className="pendulum__intro">
          <h2 id="pendulum-title">Péndulo interactivo</h2>
          <p>Cambia la longitud, la gravedad o el ángulo inicial. Suelta el péndulo y compara el período del modelo con la aproximación para oscilaciones pequeñas.</p>
        </header>

        <div className="pendulum__workbench">
          <div className="pendulum__stage">
            <canvas ref={diagram} width={760} height={450} aria-hidden="true" className="pendulum__diagram" />
            <dl className="pendulum__measurements" aria-label="Mediciones del péndulo">
              <div><dt>Tiempo</dt><dd>{number(readings?.time ?? 0)} <span>s</span></dd></div>
              <div><dt>Ángulo</dt><dd>{readings ? number(readings.angle) : settings.angle}<span>°</span></dd></div>
              <div><dt>Energía por kg</dt><dd>{readings ? number(readings.kinetic + readings.potential) : '—'} <span>J/kg</span></dd></div>
            </dl>
            <div className="pendulum__transport">
              <div className="pendulum__actions">
                <button type="button" className="pendulum__primary" disabled={!engine} onClick={() => {
                  if (running && engine) setReadings(getReadings(engine));
                  setRunning(!running);
                }}>
                  {running ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
                  {running ? 'Pausar' : readings?.time ? 'Continuar' : 'Iniciar'}
                </button>
                <button type="button" disabled={!engine} onClick={() => {
                  setRunning(false);
                  setResetKey((value) => value + 1);
                }}><RotateCcw size={17} aria-hidden="true" /> Reiniciar</button>
              </div>
              {engineError && <p role="status">El motor no cargó. <button type="button" onClick={() => {
                setEngineError(false);
                setAttempt((value) => value + 1);
              }}>Reintentar</button></p>}
              {!engine && !engineError && <p role="status">Cargando el simulador…</p>}
            </div>
            <div className="pendulum__chart">
              <h3>Ángulo en el tiempo</h3>
              <canvas ref={chart} width={660} height={188} aria-hidden="true" />
            </div>
          </div>

          <div className="pendulum__controls">
            <h3>Condiciones de la prueba</h3>
            {controls.map(({ key, label, min, max, step, unit }) => (
              <label className="pendulum__range" key={key}>
                <span className="pendulum__range-label"><strong>{label}</strong><span>{key === 'angle' ? settings[key] : number(settings[key])} {unit}</span></span>
                <input aria-label={label} aria-valuetext={`${settings[key]} ${unit}`} type="range"
                  ref={key === 'length' ? firstControl : undefined}
                  min={min} max={max} step={step} value={settings[key]}
                  onChange={(event) => configure({ ...settings, [key]: event.currentTarget.valueAsNumber })} />
              </label>
            ))}
            <div className="pendulum__presets" aria-label="Gravedad de referencia" role="group">
              <button type="button" aria-pressed={settings.gravity === 9.81} onClick={() => configure({ ...settings, gravity: 9.81 })}>Tierra</button>
              <button type="button" aria-pressed={settings.gravity === 1.62} onClick={() => configure({ ...settings, gravity: 1.62 })}>Luna</button>
            </div>
            <dl className="pendulum__periods">
              <div><dt>Período del modelo</dt><dd>{readings ? number(readings.period) + ' s' : '—'}</dd></div>
              <div><dt>Aproximación de ángulo pequeño</dt><dd>{readings ? number(readings.approximation) + ' s' : '—'}</dd></div>
            </dl>
            <p className="pendulum__note">Modelo ideal sin rozamiento. A 0° el péndulo queda en reposo y el período indicado es el límite de oscilaciones pequeñas.</p>
          </div>
        </div>

        <section className="pendulum__saved" aria-labelledby="experiments-title">
          <div>
            <h3 id="experiments-title">Mis experimentos</h3>
            <p>Guarda una configuración para repetir la prueba después en este navegador.</p>
          </div>
          <form onSubmit={save} className="pendulum__save">
            <label htmlFor="experiment-name">Nombre del experimento</label>
            <div>
              <input id="experiment-name" maxLength={60} placeholder="Ej. Péndulo en la Luna" value={name}
                onChange={(event) => setName(event.currentTarget.value)} required />
              <button type="submit" disabled={saving || !name.trim()}><Save size={17} aria-hidden="true" /> Guardar</button>
            </div>
          </form>
          {experiments.length > 0 && (
            <ul className="pendulum__experiments">
              {experiments.map((experiment) => (
                <li key={experiment.id}>
                  <div><strong>{experiment.name}</strong><span>{number(experiment.length)} m · {number(experiment.gravity)} m/s² · {experiment.angle}°</span></div>
                  <div>
                    <button type="button" aria-label={`Restaurar ${experiment.name}`} onClick={() => {
                      configure({ length: experiment.length, gravity: experiment.gravity, angle: experiment.angle });
                      setNotice('Configuración restaurada.');
                      firstControl.current?.focus();
                    }}>Restaurar</button>
                    <button type="button" aria-label={`Eliminar ${experiment.name}`} disabled={saving} onClick={() => void remove(experiment.id)}>
                      <Trash2 size={18} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {notice && <p className="pendulum__notice" role="status">{notice}</p>}
        </section>
      </div>
    </section>
  );
}
