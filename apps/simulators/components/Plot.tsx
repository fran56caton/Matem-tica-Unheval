import type { Experiment } from '../lib/catalog';
import { number } from '../lib/catalog';
import type { Frame, Item } from '../lib/engine';

function trace(series: Item[], x: (value: number) => number, y: (value: number) => number, value: (item: Item) => number) {
  let continues = false;
  return series.map((item) => {
    const measure = value(item);
    if (!Number.isFinite(measure)) { continues = false; return ''; }
    const command = (continues ? 'L' : 'M') + x(item.x).toFixed(2) + ' ' + y(measure).toFixed(2);
    continues = true;
    return command;
  }).join(' ');
}

type Props = { lab: Experiment; frame: Frame; baseline?: Frame; settings: number[]; limit: number };

export function Plot({ lab, frame, baseline, settings, limit }: Props) {
  const { slug, chart } = lab;
  const current = frame.curve;
  const reference = baseline?.curve ?? [];
  const composite = [...current, ...reference];
  const wave = slug === 'interferencia';
  const binomial = slug === 'probabilidad';
  const riemann = slug === 'integracion';
  const lens = slug === 'lentes';
  const xMax = Math.max(0.1, ...composite.map(({ x }) => x),
    slug === 'trayectoria' ? frame.data[3] : ['resorte', 'orbitas', 'choques'].includes(slug) ? limit : 0);
  const measured = composite.map(({ y }) => y).filter(Number.isFinite);
  const yMin = wave ? -3 : lens ? -65 : Math.min(0, ...measured);
  const yMax = wave ? 3 : lens ? 65 : slug === 'difusion' ? 100 : Math.max(0.1, ...measured) * 1.10;
  const xTo = (value: number) => 65 + 540 * value / xMax;
  const yTo = (value: number) => 208 - 178 * (value - yMin) / (yMax - yMin);
  const ticks = [0, .25, .5, .75, 1];
  const baselineValue = (item: Item) => item.y;
  const marker = slug === 'circuito-rc'
    ? { x: frame.time, y: frame.data[0] }
    : slug === 'interferencia' ? { x: 2, y: frame.data[2] }
      : slug === 'difusion' ? { x: .5, y: frame.data[0] }
        : lens && !frame.data[5] && Math.abs(frame.data[1]) <= 65 ? { x: frame.data[0], y: frame.data[1] } : undefined;
  const aria = chart.y + ' frente a ' + chart.x;

  return (
    <svg className="plot" viewBox="0 0 640 260" role="img" aria-label={aria} preserveAspectRatio="xMidYMid meet">
      <text x="65" y="18" className="plot-unit">{chart.y}{chart.yu && ' (' + chart.yu + ')'}</text>
      {ticks.map((tick) => {
        const value = yMin + tick * (yMax - yMin);
        return <g key={tick}><path d={'M65 ' + yTo(value) + 'H605'} className="grid-line" />
          <text x="58" y={yTo(value) + 4} textAnchor="end">{number(value)}</text></g>;
      })}
      {ticks.map((tick) => <g key={tick}>
        <path d={'M' + xTo(tick * xMax) + ' 30V208'} className="grid-line" />
        <text x={xTo(tick * xMax)} y="229" textAnchor="middle">{number(tick * xMax)}</text>
      </g>)}
      {riemann && Array.from({ length: settings[0] }, (_, i) => {
        const width = 3 / settings[0];
        const value = current.find((item) => item.x >= (i + .05) * width)?.values[1] ?? 0;
        return <rect key={i} x={xTo(i * width)} y={yTo(value)} width={540 * width / xMax} height={yTo(0) - yTo(value)} className="plot-bar riemann-bar" />;
      })}
      {binomial && current.map((item) => <rect key={item.x} x={xTo(item.x) - Math.min(8, 180 / xMax)}
        y={yTo(item.y)} width={Math.min(16, 360 / xMax)} height={Math.max(0, yTo(0) - yTo(item.y))}
        className={item.x >= settings[2] ? 'plot-bar tail' : 'plot-bar'} />)}
      {wave && [0, 1].map((channel) => <path key={channel} d={trace(current, xTo, yTo, (item) => item.values[channel])}
        className={'wave-component wave-' + channel} />)}
      {slug === 'difusion' && <path d={trace(current, xTo, yTo, (item) => item.values[1])} className="compare-line" />}
      {lens && <path d={'M' + xTo(settings[0]) + ' 30V208'} className="compare-line" />}
      {reference.length > 0 && <path d={trace(reference, xTo, yTo, baselineValue)} className="compare-line reference-line" />}
      {!binomial && <path d={trace(current, xTo, yTo, baselineValue)} className="data-line" />}
      {marker && <circle cx={xTo(marker.x)} cy={yTo(marker.y)} r="4.5" className="data-dot" />}
      {current.length === 1 && <circle cx={xTo(current[0].x)} cy={yTo(current[0].y)} r="4.5" className="data-dot" />}
      <text x="605" y="249" textAnchor="end" className="plot-unit">{chart.x}{chart.xu && ' (' + chart.xu + ')'}</text>
    </svg>
  );
}
