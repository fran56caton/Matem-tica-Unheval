import { ArrowDown, ArrowRight, ChevronDown } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const PendulumLab = lazy(() => import('./PendulumLab').then((module) => ({ default: module.PendulumLab })));
const photoPath = '/museo/recorrido/media/';

const resources = [
  {
    title: 'Física y experimentación',
    description: 'Consulta los cursos de física y las asignaturas de especialidad del plan de estudios.',
    image: 'grupo-jornada.webp',
    to: '/malla-curricular',
    link: 'Ver la malla curricular',
  },
  {
    title: 'Investigación educativa',
    description: 'Explora las líneas y los proyectos de investigación vinculados a la carrera.',
    image: 'congreso.webp',
    to: '/investigacion',
    link: 'Explorar investigación',
  },
  {
    title: 'Formación y práctica docente',
    description: 'Encuentra el diseño curricular y el reglamento de prácticas pedagógicas preprofesionales.',
    image: 'encuentro-de-docentes.webp',
    to: '/documentos',
    link: 'Consultar documentos',
  },
];

const sports = [
  { title: 'Olimpiadas universitarias', image: 'docentes-equipo.webp' },
  { title: 'Fútbol', image: 'fulbito.webp' },
  { title: 'Atletismo', image: 'atletismo.webp' },
];

export function Laboratorios() {
  const { hash } = useLocation();
  const [pendulumOpen, setPendulumOpen] = useState(hash === '#pendulo');

  useEffect(() => {
    if (hash === '#pendulo') setPendulumOpen(true);
  }, [hash]);

  return (
    <>
      <section className="editorial-hero" aria-labelledby="lab-title">
        <div className="editorial-wrap editorial-hero__layout">
          <div className="editorial-hero__copy">
            <h1 id="lab-title">Laboratorios y <em>vida universitaria</em></h1>
            <p>De la clase a la práctica. Explora simuladores de Matemática y Física, consulta recursos académicos y conoce las actividades de nuestra comunidad.</p>
            <div className="editorial-actions">
              <a href="/simuladores/" className="editorial-button editorial-button--primary">
                Abrir simuladores <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a href="#galeria-laboratorios" className="editorial-link">
                Ver laboratorios <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <figure className="editorial-hero__photo editorial-hero__photo--classroom">
            <img
              src={photoPath + 'clase-de-matematica-y-fisica.webp'}
              alt="Estudiantes de Matemática y Física durante una clase con un docente"
              fetchPriority="high"
            />
            <figcaption>Una clase de Matemática y Física en la UNHEVAL</figcaption>
          </figure>
        </div>
      </section>

      <nav aria-label="Secciones de Laboratorios" className="editorial-navigation">
        <div className="editorial-wrap">
          <a href="#galeria-laboratorios">Laboratorios y recursos <ArrowDown size={15} aria-hidden="true" /></a>
          <a href="#vida-universitaria">Vida universitaria <ArrowDown size={15} aria-hidden="true" /></a>
        </div>
      </nav>

      <section id="galeria-laboratorios" aria-labelledby="laboratory-gallery-title" className="editorial-wrap editorial-section">
        <h2 id="laboratory-gallery-title">Laboratorios y recursos</h2>
        <p className="editorial-lab-loading">
          <a className="editorial-link" href="/simuladores/">Explorar las diez prácticas virtuales <ArrowRight size={16} aria-hidden="true" /></a>
        </p>
        <div className="editorial-labs">
          {resources.map((resource) => (
            <article className="editorial-lab-card" key={resource.title}>
              <img src={photoPath + resource.image} alt="" width="640" height="400" loading="lazy" decoding="async" />
              <div>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                <Link className="editorial-link" to={resource.to}>
                  {resource.link} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
          <article id="pendulo" className="editorial-lab-card editorial-lab-card--simulator">
            <img
              src="/laboratorios-assets/pendulo-galeria.webp"
              alt="Diagrama del péndulo desviado de la vertical"
              width="800"
              height="450"
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3>Laboratorio de péndulo interactivo</h3>
              <p>Ajusta la longitud, la gravedad y el ángulo de salida. Observa la oscilación y compara el período en la Tierra y en la Luna.</p>
              <button
                type="button"
                aria-expanded={pendulumOpen}
                aria-controls="pendulum-simulator"
                onClick={() => setPendulumOpen(!pendulumOpen)}
                className="editorial-button editorial-button--primary"
              >
                {pendulumOpen ? 'Cerrar simulador' : 'Abrir simulador'}
                <ChevronDown aria-hidden="true" size={17} />
              </button>
            </div>
          </article>
        </div>

        <div id="pendulum-simulator" hidden={!pendulumOpen}>
          {pendulumOpen && (
            <Suspense fallback={<p role="status" className="editorial-lab-loading">Cargando el simulador…</p>}>
              <PendulumLab />
            </Suspense>
          )}
        </div>
      </section>

      <section id="vida-universitaria" className="editorial-life" aria-labelledby="life-title">
        <div className="editorial-wrap editorial-section">
          <h2 id="life-title">Vida universitaria</h2>
          <div className="editorial-featured">
            {sports.map(({ title, image }) => (
              <figure key={title}>
                <img src={photoPath + image} alt="" width="640" height="400" loading="lazy" decoding="async" />
                <figcaption>{title}</figcaption>
              </figure>
            ))}
          </div>
          <div className="editorial-actions editorial-life__links">
            <a className="editorial-link" href="/museo/recorrido/#archivo">Ver recuerdos deportivos <ArrowRight size={16} aria-hidden="true" /></a>
            <Link className="editorial-link" to="/biblioteca">Biblioteca <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="editorial-link" to="/autoridades-estudiantiles">Representación estudiantil <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
