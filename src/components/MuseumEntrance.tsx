import { ArrowDown, ArrowUpRight } from 'lucide-react';

export const museumPath = '/museo/recorrido/';
export const museumMedia = `${museumPath}media/`;

const featured = [
  { id: 'danza', label: 'Danza de los docentes' },
  { id: 'promo-1992', label: 'Promoción 1992' },
  { id: 'congreso', label: 'Congreso en Huancayo' },
];

export function MuseumEntrance() {
  return (
    <section className="museum-entrance" aria-labelledby="museum-title">
      <figure className="museum-entrance__cover">
        <img src={`${museumMedia}desfile.webp`} alt="Delegación de Matemática y Física con su estandarte en el desfile de Huánuco" fetchPriority="high" />
        <figcaption>Desfile de Matemática y Física · Huánuco</figcaption>
      </figure>
      <div className="museum-entrance__content">
        <h1 id="museum-title">Museo de <em>Matemática y Física</em></h1>
        <p>Las promociones, danzas, desfiles y encuentros que marcaron a nuestra escuela. Recorre las salas en 3D o vuelve a un recuerdo desde el álbum.</p>
        <div className="memory-actions">
          <a className="memory-action memory-action--primary" href={museumPath}>Entrar al museo <ArrowUpRight aria-hidden="true" size={18} /></a>
          <a className="memory-action" href={`${museumPath}#archivo`}>Explorar el archivo <ArrowUpRight aria-hidden="true" size={18} /></a>
        </div>
        <div className="museum-entrance__filmstrip" aria-label="Recuerdos destacados">
          {featured.map(({ id, label }) => (
            <a href={`${museumPath}#pieza=${id}`} key={id}>
              <img src={`${museumMedia}${id}-mini.webp`} alt="" width="144" height="92" />
              <span>{label}</span>
            </a>
          ))}
        </div>
        <div className="museum-entrance__sections">
          <a className="museum-entrance__collection" href="#recuerdos-destacados">Nuevos recuerdos <ArrowDown aria-hidden="true" size={16} /></a>
          <a className="museum-entrance__collection" href="#recuerdos">Recuerdos y danzas <ArrowDown aria-hidden="true" size={16} /></a>
          <a className="museum-entrance__collection" href="#coleccion-historica">Colección histórica <ArrowDown aria-hidden="true" size={16} /></a>
        </div>
      </div>
    </section>
  );
}
