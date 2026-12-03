'use client';

import { useState } from 'react';
import { Check, Download } from 'lucide-react';
import { number, type Experiment } from '../lib/catalog';

type Assessment = { correct: boolean; absoluteError: number; tolerance: number; feedback: string };

export function download(text: string | Blob, filename: string, type: string) {
  const url = URL.createObjectURL(text instanceof Blob ? text : new Blob([text], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Challenge({ lab, settings }: { lab: Experiment; settings: number[] }) {
  const [prediction, setPrediction] = useState('');
  const [observation, setObservation] = useState('');
  const [assessment, setAssessment] = useState<{ key: string; result: Assessment }>();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const key = settings.join(',') + ':' + prediction;
  const current = assessment?.key === key ? assessment.result : undefined;

  async function submit(action: 'evaluate' | 'report') {
    const entered = prediction.trim().replace(',', '.');
    if (!/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(entered) || !Number.isFinite(Number(entered))) {
      setMessage('Escribe una predicción numérica.');
      return;
    }
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch('/api/lab-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, lab: lab.slug, settings, prediction: Number(entered), observation }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null) as { error?: string } | null;
        throw new Error(body?.error || 'No se pudo comunicar con el servicio de evaluación.');
      }
      if (action === 'evaluate') setAssessment({ key, result: await response.json() as Assessment });
      else download(await response.blob(), 'informe-' + lab.slug + '.md', 'text/markdown');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Inténtalo nuevamente.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="challenge-title" className="challenge">
      <div className="challenge-copy">
        <h2 id="challenge-title">Práctica guiada</h2>
        <p>{lab.activity}</p>
        <details className="model"><summary>Modelo y supuestos</summary><p>{lab.concept}</p><p className="formula">{lab.formula}</p></details>
      </div>
      <form onSubmit={(event) => { event.preventDefault(); void submit('evaluate'); }} className="report-form">
        <label className="question" htmlFor="prediction">{lab.question}</label>
        <div className="prediction"><input id="prediction" inputMode="decimal" type="text" autoComplete="off"
          placeholder="Tu predicción" value={prediction} onChange={(event) => setPrediction(event.target.value)} maxLength={28} required />
          {lab.unit && <span>{lab.unit}</span>}</div>
        <button className="button primary" disabled={busy} type="submit"><Check size={17} /> Evaluar predicción</button>
        <div aria-live="polite" className="feedback">
          {busy ? 'Procesando la práctica…' : message || (current && <><strong>{current.correct ? 'Resultado dentro de la tolerancia' : 'Revisa tu cálculo'}</strong>
            <p>{current.feedback}</p><small>Error absoluto {number(current.absoluteError)} · Tolerancia {number(current.tolerance)} {lab.unit}</small></>)}
        </div>
        <label htmlFor="observation">Observaciones para el informe</label>
        <textarea id="observation" value={observation} onChange={(event) => setObservation(event.target.value)}
          rows={3} maxLength={800} placeholder="Anota qué cambió y qué observaste." />
        <button className="button secondary" type="button" disabled={busy} onClick={() => void submit('report')}><Download size={17} /> Descargar informe</button>
      </form>
    </section>
  );
}
