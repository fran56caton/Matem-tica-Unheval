import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Camera, Maximize2, X, ChevronRight, ChevronLeft } from 'lucide-react';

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
  const [isFullscreen, setIsFullscreen] = useState(false);
  const reducedMotion = useReducedMotion();

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % collection.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? collection.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (isFullscreen || reducedMotion) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [isFullscreen, reducedMotion]);

  useEffect(() => {
    if (!isFullscreen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsFullscreen(false);
      if (event.key === 'ArrowLeft') prevSlide();
      if (event.key === 'ArrowRight') nextSlide();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isFullscreen]);

  return (
    <div className="bg-[var(--school-navy)] min-h-screen" id="coleccion-historica">
      
      {/* Museum Intro Header */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 text-center border-b border-white/10">
        <h2 className="text-4xl md:text-6xl font-serif text-white font-medium mb-6">Colección histórica</h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
          Las fichas de la colección permanente del sitio original, acompañadas por fotografías de referencia del museo.
        </p>
      </div>

      {/* Main Exhibition Gallery */}
      <section className="relative overflow-hidden">
        <div className="relative w-full h-[70vh] md:h-[80vh] bg-black">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img 
                src={collection[currentIndex].src} 
                alt={collection[currentIndex].title} 
                className="w-full h-full object-contain md:object-cover opacity-80"
              />
              {/* Cinematic gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute inset-0 p-8 md:p-16 lg:px-24 flex flex-col justify-end max-w-7xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="max-w-2xl"
                >
                  <span className="text-amber-500/90 text-sm font-mono tracking-widest uppercase mb-3 block border-l-2 border-amber-500 pl-3">
                    Año {collection[currentIndex].year}
                  </span>
                  <h3 className="text-4xl md:text-6xl font-serif font-medium tracking-tight text-white mb-6 leading-tight">
                    {collection[currentIndex].title}
                  </h3>
                  <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                    {collection[currentIndex].description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute inset-y-0 left-4 md:left-8 flex items-center z-20">
            <button onClick={prevSlide} aria-label="Ficha anterior" className="w-12 h-12 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all backdrop-blur-md">
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="absolute inset-y-0 right-4 md:right-8 flex items-center z-20">
            <button onClick={nextSlide} aria-label="Siguiente ficha" className="w-12 h-12 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all backdrop-blur-md">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="absolute top-6 right-6 md:right-12 flex gap-2 z-20">
            <button 
              onClick={() => setIsFullscreen(true)}
              aria-label="Ampliar foto de referencia"
              className="w-12 h-12 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-white/10 transition-all backdrop-blur-md"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>
          
          {/* Progress Indicators */}
          <div className="absolute bottom-3 left-7 right-7 flex justify-center gap-2 z-20">
            {collection.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className="grid h-8 w-8 place-items-center"
                aria-label={`Ver ficha ${idx + 1}`}
                aria-current={currentIndex === idx}
              >
                <span className={`h-1.5 w-full rounded-full ${currentIndex === idx ? "bg-amber-500" : "bg-white/50"}`} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid Thumbnail View */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24">
        <h2 className="text-2xl font-serif text-white mb-8 border-b border-white/10 pb-4">Catálogo de la colección</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {collection.map((item, idx) => (
            <button
              type="button"
              key={idx} 
              onClick={() => { setCurrentIndex(idx); setIsFullscreen(true); }}
              className={`cursor-pointer group relative aspect-square overflow-hidden rounded-md border transition-all duration-300 ${currentIndex === idx ? 'border-amber-500' : 'border-white/10 hover:border-white/30'}`}
            >
              <img src={item.src} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                <span className="text-white text-sm font-medium leading-tight">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div 
            role="dialog"
            aria-modal="true"
            aria-label="Foto de referencia de la colección histórica"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-4"
          >
            <button 
              onClick={() => setIsFullscreen(false)}
              aria-label="Cerrar foto"
              autoFocus
              className="absolute top-8 right-8 text-white/50 hover:text-white p-2 z-50 transition-colors"
            >
              <X className="w-10 h-10" />
            </button>
            <img src={collection[currentIndex].src} alt={collection[currentIndex].title} className="max-w-full max-h-[90vh] object-contain" />
            <div className="absolute bottom-8 left-8 right-8 text-center">
              <h3 className="text-white text-2xl font-serif">{collection[currentIndex].title}</h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
