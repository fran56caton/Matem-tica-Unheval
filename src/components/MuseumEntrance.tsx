import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';

export const museumPath = '/museo/recorrido/';
export const museumMedia = `${museumPath}media/`;

const featured = [
  { id: 'danza', label: 'Danza de los docentes' },
  { id: 'promo-1992', label: 'Promoción 1992' },
  { id: 'congreso', label: 'Congreso en Huancayo' },
];

export function MuseumEntrance() {
  return (
    <>
      <section className="editorial-hero" aria-labelledby="museum-title">
        <div className="editorial-wrap editorial-hero__layout">
          <div className="editorial-hero__copy">
            <h1 id="museum-title">Museo de <em>Matemática y Física</em></h1>
            <p>Las promociones, los desfiles y las tradiciones que compartimos en la UNHEVAL. Recorre las salas o encuentra un recuerdo en el archivo de la carrera.</p>
            <div className="editorial-actions">
              <a className="editorial-button editorial-button--primary" href={museumPath}>
                Entrar al museo <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="editorial-button" href={`${museumPath}#archivo`}>
                Explorar el archivo <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <figure className="editorial-hero__photo">
            <img
              src={`${museumMedia}desfile.webp`}
              alt="Delegación de Matemática y Física con su estandarte durante un desfile"
              fetchPriority="high"
            />
            <figcaption>Desfile de Matemática y Física en Huánuco</figcaption>
          </figure>
        </div>
      </section>

      <nav aria-label="Secciones del museo" className="editorial-navigation">
        <div className="editorial-wrap">
          <a href="#piezas-destacadas">Piezas destacadas <ArrowDown size={15} aria-hidden="true" /></a>
          <a href="#recuerdos">Recuerdos y danzas <ArrowDown size={15} aria-hidden="true" /></a>
          <a href="#coleccion-historica">Colección histórica <ArrowDown size={15} aria-hidden="true" /></a>
        </div>
      </nav>

      <section id="piezas-destacadas" className="editorial-wrap editorial-section" aria-labelledby="featured-title">
        <h2 id="featured-title">Piezas destacadas</h2>
        <div className="editorial-featured">
          {featured.map(({ id, label }) => (
            <a href={`${museumPath}#pieza=${id}`} key={id}>
              <img src={`${museumMedia}${id}.webp`} alt="" width="640" height="400" loading="lazy" decoding="async" />
              <span>{label}<ArrowUpRight size={16} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
