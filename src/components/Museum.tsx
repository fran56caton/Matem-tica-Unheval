import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

const collection = [
  {
    src: "/museo/recorrido/media/aniversario-facultad.webp",
    year: "2024",
    title: "Momentos Institucionales",
    description: "Capturando la esencia de nuestra comunidad educativa en eventos significativos."
  },
  {
    src: "/museo/recorrido/media/congreso.webp",
    year: "2024",
    title: "Encuentro Académico",
    description: "Espacios de diálogo e intercambio de conocimientos entre estudiantes y docentes."
  },
  {
    src: "/museo/recorrido/media/premiacion-danzas-y-barras-2025.webp",
    year: "2025",
    title: "Vida Universitaria",
    description: "La delegación de Matemática y Física celebra el segundo puesto en el Concurso de Danzas 2025."
  },
  {
    src: "/museo/recorrido/media/congreso.webp",
    year: "2024",
    title: "Laboratorios de Innovación",
    description: "Nuestros estudiantes explorando nuevas fronteras en laboratorios de última generación."
  },
  {
    src: "/museo/recorrido/media/grupo-jornada.webp",
    year: "2024",
    title: "Comunidad Educativa",
    description: "Trabajo en equipo y colaboración en cada rincón del campus universitario."
  },
  {
    src: "/museo/recorrido/media/docentes-premiacion.webp",
    year: "2024",
    title: "Ceremonias y Reconocimientos",
    description: "Celebrando los logros y el esfuerzo de nuestra comunidad académica."
  },
  {
    src: "/museo/recorrido/media/congreso.webp",
    year: "2024",
    title: "Innovación y Desarrollo",
    description: "Proyectos que marcan la diferencia y preparan a los líderes del mañana."
  },
  {
    src: "/museo/recorrido/media/congreso.webp",
    year: "2024",
    title: "Excelencia Académica",
    description: "Comprometidos con la formación integral y la investigación de vanguardia."
  },
  {
    src: "/museo/recorrido/media/grupo-camino.webp",
    year: "2024",
    title: "Prácticas de Campo",
    description: "Llevando el conocimiento teórico a la práctica en entornos reales."
  },
  {
    src: "/museo/recorrido/media/congreso.webp",
    year: "2024",
    title: "Instalaciones Modernas",
    description: "Espacios diseñados para potenciar el aprendizaje y la creatividad."
  },
  {
    src: "/museo/recorrido/media/desfile.webp",
    year: "2024",
    title: "Historia y Tradición",
    description: "Una retrospectiva de los momentos que han marcado nuestra institución."
  }
];

export function Museum() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const preview = useRef<HTMLDialogElement>(null);
  const current = collection[currentIndex];

  function changePhoto(step: number) {
    setCurrentIndex((index) => (index + step + collection.length) % collection.length);
  }

  return (
    <section className="editorial-wrap editorial-section editorial-history" id="coleccion-historica" aria-labelledby="history-title">
      <div className="editorial-history__heading">
        <h2 id="history-title">Colección histórica</h2>
        <p>Fichas de la colección permanente, acompañadas por fotografías de referencia del archivo.</p>
      </div>

      <figure className="editorial-history__exhibit">
        <div className="editorial-history__image">
          <img src={current.src} alt={current.title} loading="lazy" decoding="async" />
        </div>
        <figcaption>
          <div aria-live="polite">
            <p className="editorial-history__year">{current.year} · {currentIndex + 1} de {collection.length}</p>
            <h3>{current.title}</h3>
            <p>{current.description}</p>
          </div>
          <div className="editorial-actions editorial-history__controls">
            <button className="editorial-button editorial-icon-button" type="button" onClick={() => changePhoto(-1)} aria-label="Ficha anterior">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button className="editorial-button editorial-icon-button" type="button" onClick={() => changePhoto(1)} aria-label="Siguiente ficha">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <button className="editorial-button" type="button" onClick={() => preview.current?.showModal()}>
              Ampliar foto <Maximize2 size={15} aria-hidden="true" />
            </button>
          </div>
        </figcaption>
      </figure>

      <ul className="editorial-history__index" aria-label="Elegir ficha de la colección">
        {collection.map((item, index) => (
          <li key={item.title}>
            <button type="button" onClick={() => setCurrentIndex(index)} aria-pressed={currentIndex === index}>
              <img src={item.src} alt="" width="152" height="106" loading="lazy" decoding="async" />
              <span>{item.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={preview}
        className="editorial-photo-dialog"
        aria-labelledby="history-preview-title"
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') changePhoto(-1);
          if (event.key === 'ArrowRight') changePhoto(1);
        }}
      >
        <div className="editorial-photo-dialog__header">
          <h3 id="history-preview-title">{current.title}</h3>
          <button className="editorial-button" type="button" onClick={() => preview.current?.close()}>
            Cerrar foto <X size={18} aria-hidden="true" />
          </button>
        </div>
        <img src={current.src} alt={current.title} loading="lazy" />
      </dialog>
    </section>
  );
}
