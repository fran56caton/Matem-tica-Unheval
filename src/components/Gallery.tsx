import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const slides = [
  {
    id: 8,
    image: "/museo/recorrido/media/congreso.webp",
    title: "XI Congreso sobre la Enseñanza de la Matemática · Huancayo",
  },
  {
    id: 1,
    image: "/museo/recorrido/media/docentes-equipo.webp",
    title: "Deporte y Comunidad",
  },
  {
    id: 2,
    image: "/museo/recorrido/media/elenco-danza-en-el-campus.webp",
    title: "Estudiantes en Acción",
    alt: "Elenco de danza de Matemática y Física con trajes tradicionales en el campus",
  },
  {
    id: 3,
    image: "/museo/recorrido/media/fulbito.webp",
    title: "Vida Estudiantil",
  },
  {
    id: 4,
    image: "/museo/recorrido/media/desfile.webp",
    title: "Eventos Institucionales",
  },
  {
    id: 5,
    image: "/museo/recorrido/media/danza.webp",
    title: "Compartir Estudiantil",
  },
  {
    id: 6,
    image: "/museo/recorrido/media/aniversario-facultad.webp",
    title: "Nuestra Facultad",
  },
  {
    id: 7,
    image: "/museo/recorrido/media/aniversario-carrera.webp",
    title: "Momentos Especiales",
  },
  {
    id: 9,
    image: "/museo/recorrido/media/clase-de-matematica-y-fisica.webp",
    title: "Vida en el aula",
  },
  {
    id: 10,
    image: "/museo/recorrido/media/grupo-jornada.webp",
    title: "Trabajo en Equipo",
  },
  {
    id: 11,
    image: "/museo/recorrido/media/docentes-premiacion.webp",
    title: "Dedicación y Esfuerzo",
  },
  {
    id: 12,
    image: "/1996.jpg",
    title: "Promoción 1996",
  },
  {
    id: 13,
    image: "/1998.jpg",
    title: "Promoción 1998",
  },
  {
    id: 14,
    image: "/1999.jpg",
    title: "Promoción 1999",
  },
  {
    id: 15,
    image: "/2006.jpg",
    title: "Promoción 2006",
  },
  {
    id: 16,
    image: "/2021.jpg",
    title: "Promoción 2021",
  },
  {
    id: 17,
    image: "/2024.jpg",
    title: "Promoción 2024",
  },
  {
    id: 18,
    image: "/2025.jpg",
    title: "Promoción 2025",
  }
];

export function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const getPosition = (index: number) => {
    const diff = (index - currentIndex + slides.length) % slides.length;
    if (diff === 0) return 'center';
    if (diff === 1) return 'right';
    if (diff === slides.length - 1) return 'left';
    if (diff === 2) return 'hidden-right';
    if (diff === slides.length - 2) return 'hidden-left';
    return 'hidden';
  };

  return (
    <section 
      className="relative w-full overflow-hidden bg-white py-12 md:py-20 group"
    >
      {/* Top Blue Background */}
      <div className="absolute top-0 left-0 w-full h-[65%] bg-[#00205B] z-0">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:24px_24px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-[100vw] mx-auto h-[400px] md:h-[600px] flex items-center justify-center mt-8">
        
        {slides.map((slide, index) => {
          const position = getPosition(index);
          
          let styles = "";
          if (position === 'center') {
            styles = "z-20 w-[85%] md:w-[65%] lg:w-[55%] opacity-100 scale-100 translate-x-0";
          } else if (position === 'left') {
            styles = "z-10 w-[60%] md:w-[45%] lg:w-[40%] opacity-50 scale-90 -translate-x-[65%] md:-translate-x-[75%] lg:-translate-x-[85%] cursor-pointer blur-[1px]";
          } else if (position === 'right') {
            styles = "z-10 w-[60%] md:w-[45%] lg:w-[40%] opacity-50 scale-90 translate-x-[65%] md:translate-x-[75%] lg:translate-x-[85%] cursor-pointer blur-[1px]";
          } else if (position === 'hidden-right') {
            styles = "z-0 w-[50%] opacity-0 scale-75 translate-x-[100%] pointer-events-none";
          } else if (position === 'hidden-left') {
            styles = "z-0 w-[50%] opacity-0 scale-75 -translate-x-[100%] pointer-events-none";
          } else {
            styles = "z-0 w-[50%] opacity-0 scale-75 translate-x-0 hidden pointer-events-none";
          }

          return (
            <div 
              key={slide.id}
              className={cn(
                "absolute h-[85%] transition-all duration-300 ease-in-out",
                styles
              )}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (position === 'left') prevSlide();
                if (position === 'right') nextSlide();
              }}
            >
              <img
                src={slide.image}
                alt={slide.alt ?? slide.title}
                loading="lazy"
                decoding="async"
                className={cn(
                  'w-full h-full object-cover shadow-2xl',
                  slide.alt && 'object-[center_63%] max-md:bg-[#00205B] max-md:object-contain max-md:object-center max-md:pb-16',
                )}
              />
              
              <div 
                className={cn(
                  "absolute bottom-0 left-0 w-full flex items-stretch bg-white border-b-4 border-[#00205B] shadow-2xl transition-all duration-300 transform",
                  position === 'center' ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-4 opacity-0 pointer-events-none"
                )}
              >
                <div className="flex-grow px-6 py-4 flex items-center justify-start">
                  <h3 className="text-xl md:text-2xl font-serif text-[#00205B] leading-tight text-left">{slide.title}</h3>
                </div>
                <button className="bg-[#990000] px-6 md:px-8 flex items-center justify-center text-white hover:bg-[#7a0000] transition-colors">
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </div>
            </div>
          );
        })}

        {/* Navigation Buttons */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            prevSlide();
          }}
          className="absolute left-2 md:left-12 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-white/50 hover:border-white flex items-center justify-center text-white hover:bg-white/10 transition-colors backdrop-blur-md shadow-lg cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            nextSlide();
          }}
          className="absolute right-2 md:right-12 top-1/2 -translate-y-1/2 z-40 w-12 h-12 md:w-16 md:h-16 rounded-full bg-white flex items-center justify-center text-[#00205B] hover:bg-gray-100 transition-colors shadow-xl cursor-pointer"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>
        
      </div>
    </section>
  );
}
