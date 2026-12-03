import { ArrowUpRight, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { museumMedia, museumPath } from './MuseumEntrance';
import { parsePanelCatalog, type MuseumPhoto } from '../lib/museumPhotoData';

type MuseumClip = {
  id: string;
  title: string;
  description: string;
  poster: string;
} & (
  | { source: 'archivo' }
  | { source: 'facebook'; url: string; year: number; eventDate?: string }
);

const recentMedia = `${museumPath}recientes/`;
const dateFormat = new Intl.DateTimeFormat('es-PE', { dateStyle: 'long', timeZone: 'UTC' });

const clips: MuseumClip[] = [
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
    url: 'https://www.facebook.com/reel/1734852528012170/',
    year: 2026,
  },
  {
    id: 'herranza-de-huanec',
    title: 'Herranza de Huañec',
    description: 'La danza con la que la carrera obtuvo el segundo puesto en el Concurso de Danzas de la UNHEVAL en 2025.',
    poster: `${museumMedia}comparsa-premiada-2025`,
    source: 'facebook',
    url: 'https://www.facebook.com/reel/892918886890965/',
    year: 2025,
  },
  {
    id: 'fb-pillco-mozo-baileton',
    title: "Pillco Mozo · Bailetón",
    description: "Video del bailetón de Matemática y Física durante el encuentro en el cerro Pillco Mozo.",
    poster: `${museumPath}recientes/fb-pillco-mozo-encuentro`,
    source: 'facebook',
    url: 'https://www.facebook.com/61586416705231/videos/pcb.122131640685213890/1870853267701941',
    year: 2026,
    eventDate: '2026-11-27',
  },
  {
    id: 'fb-pillco-mozo-promocion-2029',
    title: "Pillco Mozo · Promoción 2029",
    description: "La promoción 2029 de Matemática y Física en el encuentro en Pillco Mozo.",
    poster: `${museumPath}recientes/fb-pillco-mozo-encuentro`,
    source: 'facebook',
    url: 'https://www.facebook.com/reel/1803781217545755/',
    year: 2026,
    eventDate: '2026-11-27',
  },
  {
    id: 'fb-pillco-mozo-promocion-2027',
    title: "Pillco Mozo · Promoción 2027",
    description: "Uno de los videos que la carrera publicó de la promoción 2027 durante la visita al cerro.",
    poster: `${museumPath}recientes/fb-pillco-mozo-cima`,
    source: 'facebook',
    url: 'https://www.facebook.com/61586416705231/videos/pcb.122131638243213890/1194513642910564',
    year: 2026,
    eventDate: '2026-11-27',
  },
  {
    id: 'fb-pillco-mozo-encuentro-video',
    title: "Pillco Mozo · Encuentro entre carreras",
    description: "Video de la jornada en la que participaron Matemática y Física y Biología, Química y Ciencia del Ambiente.",
    poster: `${museumPath}recientes/fb-pillco-mozo-cima`,
    source: 'facebook',
    url: 'https://www.facebook.com/reel/3100747326933594/',
    year: 2026,
    eventDate: '2026-11-27',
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
  { id: 'fb-pillco-mozo-encuentro', title: "Pillco Mozo · Retrato de grupo", caption: "Estudiantes y acompañantes posan sobre las rocas durante la jornada de la Facultad de Ciencias de la Educación.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-pillco-mozo-cima', title: "Pillco Mozo · En la cima", caption: "Un grupo celebra su llegada a la cima mientras la neblina cubre el valle.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-qeswachaka-previa', title: "Q’eswachaka · Antes del concurso", caption: "El elenco se reúne con sus trajes y accesorios antes de salir al concurso de danzas.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-qeswachaka-celebracion', title: "Q’eswachaka · Celebración del primer puesto", caption: "La delegación de Matemática y Física celebra el triunfo de Q’eswachaka en el concurso de danzas 2026.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-qeswachaka-elenco-en-la-plaza', title: "Q’eswachaka · El elenco en la plaza", caption: "La comparsa se reúne en la plaza antes de la presentación.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-qeswachaka-premio-del-elenco', title: "Q’eswachaka · El elenco con el premio", caption: "Integrantes de la delegación muestran el reconocimiento de primer puesto en el festival de danzas.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-qeswachaka-trofeo', title: "Q’eswachaka · El trofeo del concurso", caption: "Un grupo posa junto al trofeo y el cartel del primer puesto durante la celebración.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-pillco-mozo-huanuco-amanecer', title: "Pillco Mozo · Huánuco al amanecer", caption: "Las luces de la ciudad todavía se veían desde la ladera al inicio del recorrido.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-pillco-mozo-inicio-de-la-ruta', title: "Pillco Mozo · Inicio de la caminata", caption: "La delegación se reúne en el camino mientras amanece sobre Huánuco.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-pillco-mozo-sendero', title: "Pillco Mozo · Por el sendero", caption: "Una toma vertical muestra la fila de caminantes en la ladera.", dimensions: [306, 680], folder: recentMedia },
  { id: 'fb-pillco-mozo-valle-en-el-ascenso', title: "Pillco Mozo · El valle durante el ascenso", caption: "Desde la ladera se ven los barrios de Huánuco y las montañas que rodean el valle.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-pillco-mozo-subida-en-grupo', title: "Pillco Mozo · Subida en grupo", caption: "Los participantes siguen la ruta por una ladera cubierta de neblina.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-pillco-mozo-entre-las-rocas', title: "Pillco Mozo · Entre las rocas", caption: "Una pausa para la foto en un tramo rocoso de la caminata.", dimensions: [306, 680], folder: recentMedia },
  { id: 'fb-pillco-mozo-delegacion-valle', title: "Pillco Mozo · La delegación frente al valle", caption: "Otro grupo de delegados posa en la cima, con Huánuco al fondo.", dimensions: [680, 306], folder: recentMedia },
  { id: 'fb-pillco-mozo-delegacion-ingles', title: "Pillco Mozo · Delegación de Inglés", caption: "Retrato de integrantes de la carrera de Inglés, una de las delegaciones que participó en el encuentro.", dimensions: [306, 680], folder: recentMedia },
];

export function Recuerdos() {
  const [selected, setSelected] = useState(0);
  const [panelPhotos, setPanelPhotos] = useState<MuseumPhoto[]>([]);
  const panelIds = new Set(panelPhotos.map(({ id }) => id));
  const clip = clips[selected];
  const facebookUrl = clip.source === 'facebook' ? clip.url : null;

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${museumPath}panel-aportes.js`, { signal: controller.signal })
      .then((response) => response.ok ? response.text() : '')
      .then((text) => { if (text && !controller.signal.aborted) setPanelPhotos(parsePanelCatalog(text)); })
      .catch(() => { /* The original gallery is available when the optional catalog fails. */ });
    return () => controller.abort();
  }, []);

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
                ? <time dateTime={clip.eventDate ?? String(clip.year)}>{clip.eventDate ? dateFormat.format(new Date(clip.eventDate)) : clip.year} · Facebook de la carrera</time>
                : <time dateTime="2026-11-25">25 de noviembre de 2026 · Archivo del museo</time>}
              <h3>{clip.title}</h3>
              <p>{clip.description}</p>
              {facebookUrl && <a className="school-memories__source" href={facebookUrl} target="_blank" rel="noopener noreferrer">Ver publicación original <ArrowUpRight size={15} aria-hidden="true" /></a>}
            </figcaption>
          </figure>
          <div className="school-memories__playlist" role="group" aria-label="Elegir video de la carrera">
            {clips.map(({ id, title, poster, source }, index) => (
              <button key={id} type="button" aria-pressed={selected === index} aria-controls="recuerdos-reproductor" onClick={() => setSelected(index)}>
                <img src={`${poster}-mini.webp`} alt="" loading="lazy" width="96" height="64" />
                <span>{title}<small>{source === 'facebook' ? 'Facebook' : 'Archivo del museo'}</small></span>
                <Play size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <h3 className="school-memories__photo-title" id="fotografias">Fotografías de la carrera</h3>
        <div className="school-memories__photos" role="group" aria-labelledby="fotografias">
          {panelPhotos.map(({ id, title, description, alt, thumb, width, height }) => (
            <figure key={id}>
              <a href={`${museumPath}#pieza=${id}`} aria-label={`Abrir foto: ${title}`}>
                <img src={museumPath + thumb} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <figcaption><strong>{title}</strong><p>{description}</p></figcaption>
            </figure>
          ))}
          {photographs.filter(({ id }) => !panelIds.has(id)).map(({ id, title, caption, folder = museumMedia, dimensions: [width, height] }) => (
            <figure key={id}>
              <a href={`${museumPath}#pieza=${id}`} aria-label={`Abrir foto: ${title}`}>
                <img src={`${folder}${id}-mini.webp`} alt="" width={width} height={height} loading="lazy" decoding="async" />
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
