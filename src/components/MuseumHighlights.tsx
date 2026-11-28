import { ArrowUpRight, Play } from 'lucide-react';
import { museumPath } from './MuseumEntrance';

const activities = [
  {
    title: 'Encuentro en Pillco Mozo',
    date: '2026-11-27',
    dateLabel: '27 de noviembre de 2026',
    cover: 'fb-pillco-mozo-encuentro',
    description: 'El encuentro de la Facultad de Ciencias de la Educación en Huánuco, con el bailetón y la participación de las promociones de Matemática y Física.',
    photos: [
      ['fb-pillco-mozo-encuentro', 'Retrato de grupo'],
      ['fb-pillco-mozo-huanuco-amanecer', 'Huánuco al amanecer'],
      ['fb-pillco-mozo-inicio-de-la-ruta', 'Inicio de la caminata'],
      ['fb-pillco-mozo-sendero', 'Por el sendero'],
      ['fb-pillco-mozo-valle-en-el-ascenso', 'El valle durante el ascenso'],
      ['fb-pillco-mozo-subida-en-grupo', 'Subida en grupo'],
      ['fb-pillco-mozo-entre-las-rocas', 'Entre las rocas'],
      ['fb-pillco-mozo-delegacion-valle', 'La delegación frente al valle'],
      ['fb-pillco-mozo-delegacion-ingles', 'Delegación de Inglés'],
      ['fb-pillco-mozo-cima', 'En la cima'],
    ],
    films: [
      ['fb-pillco-mozo-baileton', 'Bailetón'],
      ['fb-pillco-mozo-promocion-2029', 'Promoción 2029'],
      ['fb-pillco-mozo-promocion-2027', 'Promoción 2027'],
      ['fb-pillco-mozo-encuentro-video', 'Encuentro entre carreras'],
    ],
  },
  {
    title: 'Q’eswachaka en el concurso de danzas',
    date: '2026-11-25',
    dateLabel: '25 de noviembre de 2026',
    cover: 'fb-qeswachaka-celebracion',
    description: 'El elenco de Q’eswachaka antes de salir a escena y la celebración tras ganar el primer puesto.',
    photos: [
      ['fb-qeswachaka-previa', 'Antes del concurso'],
      ['fb-qeswachaka-celebracion', 'Celebración del primer puesto'],
      ['fb-qeswachaka-elenco-en-la-plaza', 'El elenco en la plaza'],
      ['fb-qeswachaka-premio-del-elenco', 'El elenco con el premio'],
      ['fb-qeswachaka-trofeo', 'El trofeo del concurso'],
    ],
    films: [],
  },
];

export function MuseumHighlights() {
  return (
    <section className="museum-recent school-memories" id="recuerdos-destacados" aria-labelledby="destacados-title">
      <div className="school-memories__inner">
        <header className="school-memories__heading">
          <div>
            <h2 id="destacados-title">Nuevos recuerdos</h2>
            <p>Selección de las publicaciones del 28 de noviembre en el Facebook de la carrera.</p>
          </div>
          <a href={`${museumPath}#archivo`}>Explorar el archivo <ArrowUpRight size={18} aria-hidden="true" /></a>
        </header>
        <div className="museum-recent__grid">
          {activities.map(({ title, date, dateLabel, cover, description, photos, films }) => (
            <article className="museum-recent__story" key={cover}>
              <a className="museum-recent__cover" href={`${museumPath}#pieza=${cover}`} aria-label={`Foto: ${photos.find(([id]) => id === cover)?.[1]}`}>
                <img src={`${museumPath}recientes/${cover}-mini.webp`}
                  srcSet={`${museumPath}recientes/${cover}-mini.webp 680w, ${museumPath}recientes/${cover}.webp 2048w`}
                  sizes="(max-width: 760px) 92vw, (max-width: 1400px) 45vw, 650px"
                  alt="" width="680" height="306" loading="lazy" decoding="async" />
              </a>
              <div className="museum-recent__content">
                <time dateTime={date}>{dateLabel}</time>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="museum-recent__photos" aria-label={`Fotos de ${title}`}>
                  {photos.filter(([id]) => id !== cover).map(([id, label]) => (
                    <li key={id}><a href={`${museumPath}#pieza=${id}`} aria-label={`Foto: ${label}`}>
                      <img src={`${museumPath}recientes/${id}-mini.webp`} alt="" loading="lazy" decoding="async" />
                      <span>{label}</span>
                    </a></li>
                  ))}
                </ul>
                {films.length > 0 && (
                  <ul className="museum-recent__videos" aria-label={`Videos de ${title}`}>
                    {films.map(([id, label]) => (
                      <li key={id}><a href={`${museumPath}#pieza=${id}`} aria-label={`Video: ${label}`}>
                        <Play size={17} aria-hidden="true" />{label}
                      </a></li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
