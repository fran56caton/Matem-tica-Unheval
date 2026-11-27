import { ArrowUpRight, Play } from 'lucide-react';
import { useState } from 'react';
import { museumMedia, museumPath } from './MuseumEntrance';

type DanceClip = {
  id: string;
  title: string;
  description: string;
  poster: string;
} & (
  | { source: 'archivo' }
  | { source: 'facebook'; facebookId: string; year: number }
);

const clips: DanceClip[] = [
  {
    id: 'danza-qeswachaka-2026-parte-1',
    title: 'Q’eswachaka Ruway · Primera parte',
    description: 'La comparsa de Matemática y Física entra al espacio del concurso con sus estandartes y da inicio a la presentación.',
    poster: `${museumPath}recientes/danza-qeswachaka-2026-parte-1`,
    source: 'archivo',
  },
  {
    id: 'danza-qeswachaka-2026-parte-2',
    title: 'Q’eswachaka Ruway · Segunda parte',
    description: 'La puesta en escena continúa con la representación del puente de cuerdas.',
    poster: `${museumPath}recientes/danza-qeswachaka-2026-parte-2`,
    source: 'archivo',
  },
  {
    id: 'concurso-de-danzas-2026-escenario',
    title: 'Concurso de danzas · Junto al escenario',
    description: 'Una grabación desde el público conserva el ambiente de la jornada y la actuación de la comparsa.',
    poster: `${museumPath}recientes/concurso-de-danzas-2026-escenario`,
    source: 'archivo',
  },
  {
    id: 'qeswachaka-presentacion-completa',
    title: 'Q’eswachaka Ruway · Presentación completa',
    description: 'Presentación con la que Matemática y Física ganó el concurso de danzas en el 62.º aniversario institucional de la UNHEVAL.',
    poster: `${museumPath}recientes/danza-qeswachaka-2026-parte-1`,
    source: 'facebook',
    facebookId: '1734852528012170',
    year: 2026,
  },
  {
    id: 'herranza-de-huanec',
    title: 'Herranza de Huañec',
    description: 'La danza con la que la carrera obtuvo el segundo puesto en el Concurso de Danzas de la UNHEVAL en 2025.',
    poster: `${museumMedia}comparsa-premiada-2025`,
    source: 'facebook',
    facebookId: '892918886890965',
    year: 2025,
  },
];

const photographs = [
  {
    id: 'comparsa-premiada-2025',
    title: 'La comparsa premiada',
    caption: 'Integrantes del elenco con sus trajes y el reconocimiento del certamen de 2025.',
    dimensions: [600, 270],
  },
  {
    id: 'premiacion-danzas-y-barras-2025',
    title: 'Premiación de danzas y barras',
    caption: 'La delegación celebra el segundo puesto de Matemática y Física en el Concurso de Danzas de 2025.',
    dimensions: [600, 450],
  },
  {
    id: 'elenco-danza-en-el-campus',
    title: 'Elenco de danza en el campus',
    caption: 'Una foto de grupo con trajes tradicionales y elementos de la presentación.',
    dimensions: [600, 450],
  },
  {
    id: 'clase-de-matematica-y-fisica',
    title: 'Una clase de la carrera',
    caption: 'Estudiantes toman apuntes mientras un docente explica el tema con una proyección.',
    dimensions: [600, 450],
  },
  {
    id: 'encuentro-de-docentes',
    title: 'Encuentro de docentes',
    caption: 'Docentes reunidos en una mesa de trabajo con documentos y materiales.',
    dimensions: [600, 219],
  },
  {
    id: 'delegacion-en-la-plaza',
    title: 'La delegación en la plaza',
    caption: 'Integrantes de la comunidad de la carrera posan en una plaza de Huánuco.',
    dimensions: [600, 450],
  },
];

export function Recuerdos() {
  const [selected, setSelected] = useState(0);
  const clip = clips[selected];
  const facebookUrl = clip.source === 'facebook' ? `https://www.facebook.com/reel/${clip.facebookId}/` : null;

  return (
    <section className="school-memories" id="recuerdos" aria-labelledby="recuerdos-title">
      <div className="school-memories__inner">
        <header className="school-memories__heading">
          <h2 id="recuerdos-title">Recuerdos de la escuela</h2>
          <a href={`${museumPath}#archivo`}>Abrir el archivo <ArrowUpRight size={18} aria-hidden="true" /></a>
        </header>
        <div className="school-memories__screen">
          <figure className="school-memories__film" id="recuerdos-reproductor">
            {facebookUrl ? (
              <div className="school-memories__facebook">
                <iframe key={clip.id} title={clip.title}
                  src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(facebookUrl)}&show_text=false&width=560`}
                  allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
              </div>
            ) : (
              <video key={clip.id}
                src={`${museumPath}recientes/${clip.id}.mp4`}
                poster={`${clip.poster}.webp`}
                aria-label={clip.title} controls playsInline preload="none">
                Tu navegador no puede reproducir este video.
              </video>
            )}
            <figcaption aria-live="polite">
              {clip.source === 'facebook'
                ? <time dateTime={String(clip.year)}>{clip.year} · Facebook de la carrera</time>
                : <time dateTime="2026-11-25">25 de noviembre de 2026 · Archivo del museo</time>}
              <h3>{clip.title}</h3>
              <p>{clip.description}</p>
              {facebookUrl && <a className="school-memories__source" href={facebookUrl} target="_blank" rel="noopener noreferrer">Ver publicación original <ArrowUpRight size={15} aria-hidden="true" /></a>}
            </figcaption>
          </figure>
          <div className="school-memories__playlist" role="group" aria-label="Elegir video de danza">
            {clips.map(({ id, title, poster, source }, index) => (
              <button key={id} type="button" aria-pressed={selected === index} aria-controls="recuerdos-reproductor" onClick={() => setSelected(index)}>
                <img src={`${poster}-mini.webp`} alt="" loading="lazy" width="96" height="64" />
                <span>{title}<small>{source === 'facebook' ? 'Facebook' : 'Archivo del museo'}</small></span>
                <Play size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <h3 className="school-memories__photo-title">Fotografías de la carrera</h3>
        <div className="school-memories__photos">
          {photographs.map(({ id, title, caption, dimensions: [width, height] }) => (
            <figure key={id}>
              <a href={`${museumPath}#pieza=${id}`} aria-label={`Abrir foto: ${title}`}>
                <img src={`${museumMedia}${id}-mini.webp`} alt="" width={width} height={height} loading="lazy" decoding="async" />
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <figcaption><strong>{title}</strong><p>{caption}</p></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
