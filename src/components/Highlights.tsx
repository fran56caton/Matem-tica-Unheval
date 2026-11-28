import { ArrowUpRight } from 'lucide-react';
import { museumMedia, museumPath } from './MuseumEntrance';

const articles = [
  {
    id: 1,
    category: "ANIVERSARIO",
    title: "Celebramos el 65.º aniversario de la Facultad de Ciencias de la Educación",
    description: "La delegación de Matemática y Física llevó el estandarte de la escuela durante el pasacalle conmemorativo.",
    image: `${museumMedia}aniversario-facultad.webp`,
    featured: true
  },
  {
    id: 2,
    category: "CONGRESO INTERNACIONAL",
    title: "IV Congreso Internacional de Física Cuántica y Matemáticas Aplicadas",
    date: "12 de Septiembre, 2026",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: 3,
    category: "COMUNICADO OFICIAL",
    title: "Apertura de inscripciones para los Semilleros de Investigación 2026-II",
    date: "05 de Agosto, 2026",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: 4,
    category: "LOGROS ACADÉMICOS",
    title: "Estudiantes de nuestra facultad ganan concurso nacional de robótica y algoritmos",
    date: "28 de Julio, 2026",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: 5,
    category: "AVISO IMPORTANTE",
    title: "Actualización de la Malla Curricular y nuevos electivos disponibles",
    date: "15 de Julio, 2026",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2000&auto=format&fit=crop"
  }
];

export function Highlights() {
  const featured = articles[0];
  const regular = articles.slice(1);

  return (
    <section className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-300 pb-8">
            <div>
              <span className="text-[#00205B] font-bold text-sm tracking-widest uppercase mb-3 block">Actualidad Académica</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#00205B] font-medium tracking-tight">
                Noticias y Comunicados
              </h2>
            </div>
            <button className="hidden md:flex items-center text-[#990000] font-bold text-sm tracking-widest uppercase hover:text-red-700 transition-colors mt-4 md:mt-0 pb-2 border-b-2 border-transparent hover:border-[#990000]">
              Ir al portal de noticias
            </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Featured Article */}
          <article className="lg:col-span-6 flex flex-col group">
            <a href={`${museumPath}#pieza=aniversario-facultad`} className="block overflow-hidden relative w-full aspect-[16/9] mb-5 rounded-sm" aria-label="Abrir la foto del pasacalle de aniversario">
              <img 
                src={featured.image} 
                alt="Estudiantes de Matemática y Física con su estandarte durante el pasacalle"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 left-4 bg-[#990000] text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                {featured.category}
              </div>
            </a>
            <div className="flex flex-col px-2">
              <h3 className="text-[#00205B] font-serif text-3xl md:text-4xl leading-tight mb-4 group-hover:text-blue-800 transition-colors">
                {featured.title}
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                {featured.description}
              </p>
              <a className="mt-4 inline-flex w-fit items-center gap-2 font-bold text-[#00205B] underline underline-offset-4" href={`${museumPath}#pieza=pasacalle`}>
                Ver el pasacalle en el museo <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Grid Articles */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {regular.map((article, index) => (
              <div 
                key={article.id} 
                className={`flex flex-col sm:flex-row gap-6 group cursor-pointer ${
                  index !== regular.length - 1 ? 'border-b border-gray-200 pb-8' : ''
                }`}
              >
                <div className="w-full sm:w-2/5 aspect-[4/3] overflow-hidden relative rounded-sm shadow-sm">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="w-full sm:w-3/5 flex flex-col justify-center">
                  <span className="text-[#990000] font-bold text-[11px] tracking-[0.15em] uppercase mb-2">
                    {article.category}
                  </span>
                  <h3 className="text-[#00205B] font-serif text-xl md:text-2xl leading-snug mb-3 group-hover:text-blue-800 transition-colors">
                    {article.title}
                  </h3>
                  <span className="text-gray-500 font-mono text-sm">
                    {article.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
