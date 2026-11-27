import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { museumPath } from './MuseumEntrance';

type PromotionPhoto = {
  id: string;
  title: string;
  description: string;
  alt: string;
  year: number;
  image: string;
  thumb: string;
};

type MuseumPhoto = PromotionPhoto & {
  room: string;
  reference?: boolean;
  video?: string | null;
};

const years = [1992, ...Array.from({ length: 32 }, (_, index) => 1995 + index)].reverse();

async function readMuseumCatalog<Catalog>(file: string, variable: string, signal: AbortSignal): Promise<Catalog> {
  const response = await fetch(museumPath + file, { signal });
  if (!response.ok) throw new Error('El catálogo no está disponible');
  const text = (await response.text()).trim();
  const assignment = 'window.' + variable + ' = ';
  if (!text.startsWith(assignment) || !text.endsWith(';')) throw new Error('El catálogo tiene un formato inesperado');
  return JSON.parse(text.slice(assignment.length, -1));
}

export function Promociones() {
  const [query, setQuery] = useSearchParams();
  const requestedYear = Number(query.get('anio'));
  const year = years.includes(requestedYear) ? requestedYear : 2006;
  const [photos, setPhotos] = useState<PromotionPhoto[] | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    Promise.all([
      readMuseumCatalog<{ pieces: MuseumPhoto[] }>('catalogo.js', 'MUSEUM', signal),
      readMuseumCatalog<MuseumPhoto[]>('aportes.js', 'MUSEUM_APORTES', signal),
    ]).then(([catalog, contributions]) => {
      if (signal.aborted) return;
      const records = [...catalog.pieces, ...contributions];
      setPhotos(records.filter(piece =>
        piece.room === 'promociones' && years.includes(piece.year) && !piece.reference &&
        !piece.video && piece.image && piece.thumb
      ));
    }).catch(() => {
      if (!signal.aborted) setError(true);
    });
    return () => controller.abort();
  }, [attempt]);

  const documented = new Set(photos?.map(photo => photo.year));
  const selection = photos?.filter(photo => photo.year === year) ?? [];
  const [cover, ...more] = selection;

  return (
    <main className="school-promotions" aria-labelledby="promotions-title">
      <div className="school-promotions__inner">
        <header className="school-promotions__header">
          <div>
            <h1 id="promotions-title">Promociones <em>de la escuela</em></h1>
            <p>Encuentra las fotografías que el museo conserva de cada generación.</p>
          </div>
          <div className="school-promotions__select">
            <label htmlFor="promotion-year">Año de promoción</label>
            <select id="promotion-year" value={year} onChange={event => setQuery({ anio: event.target.value }, { replace: true })}>
              {years.map(item => <option key={item} value={item}>{item}{documented.has(item) ? ' · Con fotografías' : ''}</option>)}
            </select>
          </div>
        </header>
        <section className="school-promotions__selection" aria-labelledby="promotion-selection">
          <h2 id="promotion-selection">Promoción {year}</h2>
          {error ? (
            <div className="school-promotions__message" role="status">
              <p>El álbum no pudo cargarse.</p>
              <button type="button" onClick={() => { setError(false); setAttempt(previous => previous + 1); }}>Reintentar</button>
            </div>
          ) : !photos ? (
            <p className="school-promotions__message" role="status">Cargando fotografías del museo…</p>
          ) : cover ? (
            <div className="school-promotions__photos">
              {[cover, ...more].map((photo, index) => (
                <figure key={photo.id}>
                  <a href={museumPath + '#pieza=' + photo.id} aria-label={'Abrir ficha: ' + photo.title}>
                    <img src={museumPath + (index === 0 ? photo.image : photo.thumb)} alt={photo.alt} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                  <figcaption><strong>{photo.title}</strong>{photo.description && <p>{photo.description}</p>}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="school-promotions__message" role="status">El museo todavía no tiene fotografías identificadas de la promoción {year}.</p>
          )}
          <a className="school-promotions__archive" href={museumPath + '#promociones'}>Ver todas las promociones en el museo <ArrowUpRight size={17} aria-hidden="true" /></a>
        </section>
      </div>
    </main>
  );
}
