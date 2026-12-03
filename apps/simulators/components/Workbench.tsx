'use client';

import { useEffect, useRef, useState } from 'react';
import { Bookmark, Download, Pause, Play, RotateCcw, StepForward, X } from 'lucide-react';
import { number, type Experiment } from '../lib/catalog';
import { Engine, type Frame } from '../lib/engine';
import { Challenge, download } from './Challenge';
import { Plot } from './Plot';
import { Scene } from './Scene';

const hasScene = new Set(['trayectoria', 'resorte', 'orbitas', 'choques', 'circuito-rc', 'lentes', 'difusion']);

export function Workbench({ lab, model }: { lab: Experiment; model: number }) {
  const initial = lab.params.map((parameter) => parameter.initial);
  const [settings, setSettings] = useState(initial);
  const [frame, setFrame] = useState<Frame>();
  const [reference, setReference] = useState<Frame>();
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const engine = useRef<Engine>(null);
  const options = useRef(settings);
  const [showChart, setShowChart] = useState(false);
  const timeUnit = lab.slug === 'orbitas' ? 'años' : 's';
  const temporal = lab.duration > 0;

  useEffect(() => {
    let cancelled = false;
    Engine.load(model, lab).then((instance) => {
      if (cancelled) return;
      engine.current = instance;
      setFrame(instance.reset(options.current));
    }).catch(() => {
      if (!cancelled) setError('El simulador no pudo iniciar. Revisa la conexión e inténtalo otra vez.');
    });
    return () => { cancelled = true; engine.current = null; };
  }, [lab, model, attempt]);

  useEffect(() => {
    if (!running) return;
    let request = 0;
    let last = 0;
    let elapsed = 0;
    const orbitRate = lab.slug === 'orbitas' ? options.current[2] : 1;
    const update = (now: number) => {
      if (last) elapsed += Math.min(.05, (now - last) / 1000);
      last = now;
      if (elapsed >= 1 / 36) {
        const next = engine.current?.advance(Math.min(elapsed * speed * orbitRate, .1));
        elapsed = 0;
        if (!next) return;
        setFrame(next);
        if (next.finished) {
          setRunning(false);
          return;
        }
      }
      request = requestAnimationFrame(update);
    };
    request = requestAnimationFrame(update);
    return () => cancelAnimationFrame(request);
  }, [running, speed, lab.slug]);

  function reset(values = options.current) {
    options.current = [...values];
    setSettings(options.current);
    setRunning(false);
    setFrame(engine.current?.reset(options.current));
  }

  function play() {
    if (running) { setRunning(false); return; }
    if (frame?.finished) setFrame(engine.current?.reset(options.current));
    setRunning(true);
  }

  function step() {
    setRunning(false);
    if (frame?.finished) setFrame(engine.current?.reset(options.current));
    setFrame(engine.current?.advance(.1));
  }

  function exportData() {
    if (!frame) return;
    const label = (name: string, unit: string) => unit ? name + ' (' + unit + ')' : name;
    const includeTime = lab.slug === 'trayectoria';
    const extraMetrics = lab.metrics.filter(({ index, name }) => index !== lab.chart.channel && name !== lab.chart.x);
    const headers = [
      ...(includeTime ? ['Tiempo (s)'] : []),
      label(lab.chart.x, lab.chart.xu),
      label(lab.chart.y, lab.chart.yu),
      ...extraMetrics.map(({ name, unit }) => label(name, unit)),
    ];
    const records = frame.curve.filter((point) => Number.isFinite(point.y)).map((point) => [
      ...(includeTime ? [point.time ?? 0] : []), point.x, point.y,
      ...extraMetrics.map(({ index }) => point.values[index]),
    ].map((value) => value.toFixed(8)).join(','));
    const csv = [headers.join(','), ...records].join('\r\n');
    download('\uFEFF' + csv, 'datos-' + lab.slug + '.csv', 'text/csv;charset=utf-8');
  }

  const currentLimit = engine.current?.limit() ?? lab.duration;
  const scene = hasScene.has(lab.slug);
  const visualize = frame && (!scene || showChart);

  return (
    <>
      <section className="workbench" aria-label="Mesa de experimentación">
        <div className="observation">
          <div className="stage-toolbar">
            <h2>Observación</h2>
            {scene && <div className="view-buttons" aria-label="Vista de observación">
              <button type="button" aria-pressed={!showChart} onClick={() => setShowChart(false)}>Simulación</button>
              <button type="button" aria-pressed={showChart} onClick={() => setShowChart(true)}>Gráfica</button>
            </div>}
          </div>
          <div className="stage">
            {!frame && <div className="engine-message" role="status">{error || 'Cargando el motor C++…'}
              {error && <button className="button secondary" type="button" onClick={() => { setError(''); setAttempt(attempt + 1); }}>Reintentar</button>}
            </div>}
            {frame && scene && !showChart && <Scene lab={lab} frame={frame} settings={settings} />}
            {visualize && <Plot lab={lab} frame={frame} baseline={reference} settings={settings} limit={currentLimit} />}
          </div>
          <div className="figure-caption">
            {temporal ? <span>Tiempo <strong>{number(frame?.time ?? 0)} {timeUnit}</strong></span> : <span>Modelo actualizado al mover los controles</span>}
            {reference && <span><i className="legend-reference" /> Referencia fijada</span>}
            {lab.slug === 'interferencia' && <span>Suma y dos componentes</span>}
            {lab.slug === 'probabilidad' && <span><i className="legend-tail" /> Probabilidad desde el umbral</span>}
            {lab.slug === 'difusion' && showChart && <span>Línea punteada azul · equilibrio</span>}
          </div>
          <div className="playback">
            {temporal && <>
              <button className="button primary" type="button" disabled={!frame} onClick={play}>
                {running ? <Pause size={17} /> : <Play size={17} />} {running ? 'Pausar' : frame?.finished ? 'Repetir' : 'Simular'}
              </button>
              <button className="button secondary icon-label" type="button" disabled={!frame} onClick={step}><StepForward size={17} /> Paso</button>
              <label className="speed"><span>Reproducción</span><select value={speed} onChange={(event) => setSpeed(Number(event.target.value))} aria-label="Velocidad de reproducción">
                {[.25, .5, 1, 1.5].map((rate) => <option key={rate} value={rate}>{number(rate)}×</option>)}
              </select></label>
            </>}
            <button className="button secondary icon-label" type="button" disabled={!frame} onClick={() => reset()}><RotateCcw size={17} /> Reiniciar</button>
          </div>
        </div>
        <aside className="controls" aria-labelledby="controls-title">
          <h2 id="controls-title">Condiciones</h2>
          {lab.params.map((parameter, index) => {
            const change = (value: number) => reset(settings.map((old, entry) => entry === index ? value : old));
            const id = 'parameter-' + index;
            return <div className="parameter" key={parameter.name}>
              <label htmlFor={id}>{parameter.name}{!parameter.choices && <output htmlFor={id}>{number(settings[index])} {parameter.unit}</output>}</label>
              {parameter.choices
                ? <select id={id} value={settings[index]} onChange={(event) => change(Number(event.target.value))}>
                  {parameter.choices.map((choice, option) => <option key={choice} value={parameter.min + option}>{choice}</option>)}
                </select>
                : <input id={id} type="range" min={parameter.min} max={parameter.max} step={parameter.step} value={settings[index]}
                  aria-valuetext={number(settings[index]) + ' ' + parameter.unit} onChange={(event) => change(Number(event.target.value))} />}
            </div>;
          })}
          <h3>Escenarios</h3>
          <div className="presets">
            {lab.presets.map((preset) => <button key={preset.name} className="button secondary" type="button"
              aria-pressed={settings.every((value, index) => Math.abs(value - preset.values[index]) < 1e-9)}
              onClick={() => reset(preset.values)}>{preset.name}</button>)}
          </div>
        </aside>
      </section>
      <section className="measurements" aria-labelledby="measurements-title">
        <h2 id="measurements-title">Mediciones</h2>
        <dl className="readings">{lab.metrics.map(({ index, name, unit }) => <div key={name}><dt>{name}</dt>
          <dd>{frame && (lab.slug !== 'lentes' || !frame.data[5] || index === 0) ? number(frame.data[index]) : '—'} <small>{unit}</small></dd>
        </div>)}</dl>
        <div className="actions read-actions">
          <button className="button secondary" type="button" disabled={!frame || frame.curve.length < 2} onClick={() => { setReference(frame); setShowChart(true); }}><Bookmark size={16} /> Fijar referencia</button>
          {reference && <button className="button secondary" type="button" onClick={() => setReference(undefined)}><X size={16} /> Quitar referencia</button>}
          <button className="button secondary" type="button" disabled={!frame} onClick={exportData}><Download size={16} /> Datos CSV</button>
        </div>
      </section>
      <Challenge lab={lab} settings={settings} />
    </>
  );
}
