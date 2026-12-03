import type { Experiment } from '../lib/catalog';
import { number } from '../lib/catalog';
import type { Frame } from '../lib/engine';

const view = '0 0 640 240';

export function Scene({ lab, frame, settings }: { lab: Experiment; frame: Frame; settings: number[] }) {
  const [a, b, c, d, e, f] = frame.data;
  const id = lab.slug;

  if (id === 'trayectoria') {
    const scale = 490 / Math.max(14, d, a);
    const height = Math.min(scale, 145 / Math.max(3, settings[0] ** 2 / 19.62));
    const points = frame.curve.map((item) => (62 + item.x * scale) + ',' + (200 - item.y * height)).join(' ');
    return <svg className="scene" viewBox={view} role="img" aria-label="Posición y vector velocidad de la pelota">
      <path d="M62 29V200H599" className="instrument-line" />
      <text x="62" y="225">Lanzamiento</text><text x="599" y="225" textAnchor="end">Suelo</text>
      <polyline points={points} className="scene-line" />
      <circle cx={62 + a * scale} cy={200 - b * height} r="7" className="scene-point" />
      <path d={'M' + (62 + a * scale) + ' ' + (200 - b * height) + 'l' + (e * 1.7) + ' ' + (-f * 1.7)} className="velocity" />
    </svg>;
  }
  if (id === 'resorte') {
    const position = 330 + 220 * a;
    const spring = Array.from({ length: 26 }, (_, i) => (64 + (position - 95) * i / 25) + ',' + (i === 0 || i === 25 ? 109 : 109 + (i % 2 ? 15 : -15))).join(' ');
    return <svg className="scene" viewBox={view} role="img" aria-label="Movimiento de la masa unida al resorte">
      <path d="M64 42v124M64 159h516M330 52v124" className="instrument-line" strokeDasharray="5 4" />
      <polyline points={spring} className="scene-line" />
      <rect x={position - 31} y="86" width="62" height="48" rx="4" className="scene-point" />
      <text x="330" y="195" textAnchor="middle">Equilibrio</text>
      <text x="580" y="195" textAnchor="end">{number(a)} m</text>
    </svg>;
  }
  if (id === 'orbitas') {
    const extent = Math.max(1.6, ...frame.curve.map((point) => point.values[2]));
    const scale = 93 / extent;
    const trail = frame.curve.map(({ values }) => (320 + values[0] * scale) + ',' + (120 - values[1] * scale)).join(' ');
    return <svg className="scene" viewBox={view} role="img" aria-label="Trayectoria orbital calculada en torno a la estrella">
      <path d="M55 120h530M320 20v200" className="instrument-line" />
      <circle cx="320" cy="120" r={1.3 * scale} className="instrument-line" strokeDasharray="5 4" />
      <polyline points={trail} className="scene-line" />
      <path d={'M320 120L' + (320 + a * scale) + ' ' + (120 - b * scale)} className="velocity" />
      <circle cx="320" cy="120" r="8" className="scene-point" />
      <circle cx={320 + a * scale} cy={120 - b * scale} r="6" className="orbit-point" />
      <text x="56" y="221">{number(extent)} ua del centro al borde vertical</text>
    </svg>;
  }
  if (id === 'choques') {
    const scale = 450 / Math.max(8, b + 3.5, a + 3.5);
    const ax = 83 + (a + 2.8) * scale;
    const bx = 83 + (b + 2.8) * scale;
    return <svg className="scene" viewBox={view} role="img" aria-label="Dos carritos se desplazan y chocan en un carril horizontal">
      <path d="M38 148h568M38 157h568" className="instrument-line" />
      {[{ x: ax, label: 'A', speed: c }, { x: bx, label: 'B', speed: d }].map(({ x, label, speed }) =>
        <g key={label}><rect x={x - 16} y="102" width="32" height="33" className={label === 'A' ? 'scene-point' : 'orbit-point'} />
          <circle cx={x - 10} cy="141" r="5" className="scene-point" /><circle cx={x + 10} cy="141" r="5" className="scene-point" />
          <text x={x} y="91" textAnchor="middle">{label}</text>
          <path d={'M' + x + ' 72h' + (speed * 16)} className="velocity" />
        </g>)}
      <text x="38" y="196">Carril horizontal</text>
    </svg>;
  }
  if (id === 'circuito-rc') {
    const fill = 140 * Math.min(1, a / f);
    return <svg className="scene" viewBox={view} role="img" aria-label="Circuito en serie con batería, resistencia y capacitor">
      <path d="M90 107V50h124l9-10 12 20 12-20 12 20 12-20 9 10h145v49m0 25v45H90v-40M66 107h48m-36 18h24m321-26h42m-42 25h42" className="scene-line" />
      <rect x="470" y="97" width="140" height="24" rx="2" className="instrument-line" />
      <rect x="470" y="97" width={fill} height="24" rx="2" className="scene-point" />
      <text x="216" y="27">Resistencia</text><text x="62" y="199">Fuente</text>
      <text x="470" y="147">Capacitor {number(e)} %</text>
    </svg>;
  }
  if (id === 'lentes') {
    const origin = 302;
    const opticalAxis = 120;
    const scale = 8.6;
    const ox = origin - a * scale;
    const objectTop = opticalAxis - 36;
    const ix = origin + b * scale;
    const imageTop = opticalAxis - d * 16.36;
    const inFrame = !f && ix > 27 && ix < 611 && imageTop > 18 && imageTop < 210;
    const endX = 611;
    const endLine = (x1: number, y1: number, slope: number) => 'M' + x1 + ' ' + y1 + ' L' + endX + ' ' + (y1 + (endX - x1) * slope);
    return <svg className="scene" viewBox={view} role="img" aria-label={f ? 'Objeto en el foco, rayos emergentes paralelos' : 'Trayectoria de rayos en lente convergente'}>
      <path d="M26 120h585M302 23q47 97 0 194-47-97 0-194Z" className="instrument-line" />
      <path d={'M' + ox + ' 120V84M' + (ox - 5) + ' 91l5-7 5 7'} className="scene-line" />
      <path d={'M' + ox + ' 84H302' + endLine(origin, objectTop, 36 / (e * scale)) + endLine(ox, objectTop, 36 / (a * scale))} className="velocity" />
      {!f && b < 0 && inFrame && <path d={'M302 84L' + ix + ' ' + imageTop} className="instrument-line" strokeDasharray="3 4" />}
      {inFrame && <path d={'M' + ix + ' 120V' + imageTop} className="scene-line" strokeDasharray={b < 0 ? '5 4' : undefined} />}
      {[origin - e * scale, origin + e * scale].map((x) => <g key={x}><circle cx={x} cy="120" r="3" className="scene-point" /><text x={x} y="143" textAnchor="middle">F</text></g>)}
      <text x="26" y="222">{f ? 'Rayos paralelos' : b < 0 ? 'Imagen virtual' : 'Imagen real'}</text>
      {!f && !inFrame && <text x="611" y="222" textAnchor="end">Imagen fuera de escala</text>}
    </svg>;
  }
  if (id === 'difusion') {
    return <svg className="scene heat-scene" viewBox="0 0 640 128" role="img" aria-label="Mapa térmico de la barra de un metro">
      {frame.curve.map((point, index) => <rect key={index} x={38 + index * 6.95} y="42" width="7.15" height="41"
        fill={'hsl(' + (215 - 2.12 * Math.max(0, Math.min(100, point.y))) + ' 80% 54%)'} />)}
      <path d="M319 24v15m0 47v14" stroke="#fff" strokeWidth="2" />
      <text x="38" y="105">0 m · {number(e)} °C</text>
      <text x="319" y="21" textAnchor="middle">Sonda · {number(a)} °C</text>
      <text x="600" y="105" textAnchor="end">1 m · {number(f)} °C</text>
    </svg>;
  }
  return null;
}
