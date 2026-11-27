import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Calendar } from 'lucide-react';
import { museumMedia, museumPath } from './MuseumEntrance';

const years = [...Array.from({ length: 2026 - 1995 + 1 }, (_, i) => 2026 - i), 1992];
const documentedYears = new Set([1992, 1996, 1998, 1999, 2000, 2006, 2008, 2021, 2024, 2025]);
const memoryLinks = ['#promociones', '#archivo', '', '#campus-actividades', '#archivo', '#promociones'];

const facebookImages = [
  "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1524901548305-08eeddc35080?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2000&auto=format&fit=crop"
];

const getPromotionData = (year: number) => {
  // Use specific images for requested years, fallback to default facebook images
  let mainImage = facebookImages[(year + 0) % facebookImages.length];
  
  if ([1992, 2000, 2008].includes(year)) {
    mainImage = `${museumMedia}promo-${year}.webp`;
  } else if (year === 2006) {
    mainImage = "/2006.jpg"; // Path for uploaded image 2006
  } else if (year === 1999) {
    mainImage = "/1999.jpg"; // Path for uploaded image 1999
  } else if (year === 2025) {
    mainImage = "/2025.jpg";
  } else if (year === 2024) {
    mainImage = "/2024.jpg";
  } else if (year === 1996) {
    mainImage = "/1996.jpg";
  } else if (year === 1998) {
    mainImage = "/1998.jpg";
  } else if (year === 2021) {
    mainImage = "/2021.jpg";
  }

  return [
    {
      title: `Ceremonia de Graduación ${year}`,
      description: `Los momentos más emotivos de la ceremonia de entrega de diplomas de la promoción ${year}. Una celebración de esfuerzo y dedicación.`,
      image: mainImage,
      linkText: "Ver galería completa"
    },
    {
      title: "Recuerdos del Campus",
      description: "Tardes de estudio, proyectos en los laboratorios y momentos compartidos que forjaron amistades para toda la vida.",
      image: facebookImages[(year + 1) % facebookImages.length],
      linkText: "Explorar memorias"
    },
    {
      title: "Logros y Proyectos",
      description: "Las tesis, investigaciones y proyectos destacados que marcaron el legado de esta generación en la facultad.",
      image: facebookImages[(year + 2) % facebookImages.length],
      linkText: "Conocer proyectos"
    },
    {
      title: "Actividades Culturales",
      description: "Participación en danzas, deportes y eventos de integración que fortalecieron el espíritu universitario.",
      image: facebookImages[(year + 3) % facebookImages.length],
      linkText: "Ver actividades"
    },
    {
      title: "Viajes de Estudio",
      description: "Recorridos académicos y congresos que ampliaron la visión profesional y personal de la promoción.",
      image: facebookImages[(year + 4) % facebookImages.length],
      linkText: "Ver viajes"
    },
    {
      title: "Último Día de Clases",
      description: "La despedida de las aulas, abrazos y la clásica foto grupal en el frontis de la facultad.",
      image: facebookImages[(year + 5) % facebookImages.length],
      linkText: "Ver despedida"
    }
  ];
};

export function Promociones() {
  const [selectedYear, setSelectedYear] = useState(2006);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const data = getPromotionData(selectedYear);
  const slideshowImages = data.map(d => d.image);

  // Auto slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideshowImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slideshowImages.length]);

  return (
    <div className="bg-white min-h-screen pt-24 pb-24">
      {/* Top Section - Split Layout */}
      <div className="w-full flex flex-col lg:flex-row min-h-[80vh] border-b border-gray-200">
        
        {/* Left Side - Slideshow */}
        <div className="w-full lg:w-7/12 relative bg-gray-900 overflow-hidden min-h-[50vh] lg:min-h-full">
          <AnimatePresence initial={false}>
            <motion.img
              key={currentSlide}
              src={slideshowImages[currentSlide]}
              alt={currentSlide === 0 && documentedYears.has(selectedYear) ? `Fotografía de la promoción ${selectedYear}` : 'Imagen de referencia'}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/20" />
          
          {/* Slideshow indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {slideshowImages.map((_, idx) => (
              <button 
                key={idx}
                aria-label={`Ver imagen ${idx + 1}`}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentSlide === idx ? 'bg-[#e2f146] w-8' : 'bg-white/50 hover:bg-white/80'}`}
              />
            ))}
          </div>
        </div>

        {/* Right Side - Lime Green / Colored Block */}
        <div className="w-full lg:w-5/12 bg-[#def048] p-12 lg:p-20 flex flex-col justify-center relative">
          <span className="text-gray-800 font-bold text-sm tracking-widest uppercase mb-6 block">
            Legado y Memoria
          </span>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-sans font-bold text-gray-900 mb-8 leading-[1.1] tracking-tight">
            Promociones, <br/> Historias, <br/> Recuerdos y más
          </h1>
          
          <p className="text-gray-800 text-xl leading-relaxed mb-12 max-w-md font-sans">
            Revive los momentos más memorables de nuestros egresados. Selecciona tu año de promoción para explorar las galerías fotográficas y el legado que dejaron en nuestra facultad.
          </p>

          {/* Improved Dropdown */}
          <div className="relative w-full max-w-md z-30">
            <label className="block text-sm font-bold text-gray-800 uppercase tracking-widest mb-3">
              Selecciona tu promoción
            </label>
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full flex items-center justify-between bg-[#1932f7] hover:bg-[#1223b5] text-white px-8 py-5 rounded-none transition-colors shadow-lg"
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-6 h-6" />
                <span className="font-sans text-xl font-bold tracking-wide">Promoción {selectedYear}</span>
              </div>
              <ChevronDown className={`w-6 h-6 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 w-full mt-2 bg-white border border-gray-200 shadow-2xl max-h-[400px] overflow-y-auto z-50 rounded-none scrollbar-thin scrollbar-thumb-[#1932f7]"
                >
                  <div className="grid grid-cols-2 gap-1 p-2 bg-gray-50">
                    {years.map(year => (
                      <button
                        key={year}
                        onClick={() => {
                          setSelectedYear(year);
                          setIsDropdownOpen(false);
                          setCurrentSlide(0);
                        }}
                        className={`w-full text-center px-4 py-4 font-sans text-lg font-bold transition-all ${
                          selectedYear === year 
                            ? 'bg-[#1932f7] text-white shadow-md' 
                            : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-[#1932f7]'
                        }`}
                      >
                        {year}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* Bottom Grid Section */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-24">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#00205B] font-bold">
            Galería Promoción {selectedYear}
          </h2>
          <div className="w-24 h-1.5 bg-[#1932f7] mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {data.map((item, index) => (
              <motion.a
                key={`${selectedYear}-${index}`}
                href={index === 0 && documentedYears.has(selectedYear)
                  ? `${museumPath}#pieza=promo-${selectedYear}`
                  : index === 2 ? '/investigacion' : `${museumPath}${memoryLinks[index]}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                className="group relative overflow-hidden bg-gray-100 aspect-square cursor-pointer rounded-sm"
              >
                <img 
                  src={item.image} 
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#00205B]/95 via-[#00205B]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-serif text-white font-bold mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-200 leading-relaxed font-light mb-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 line-clamp-3">
                    {item.description}
                  </p>
                  <span className="inline-flex items-center text-[#def048] font-bold text-sm tracking-widest uppercase translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150">
                    {item.linkText}
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </span>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
