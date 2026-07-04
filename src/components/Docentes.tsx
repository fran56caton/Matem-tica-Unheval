import { useRef, useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { DirectorioModal } from './DirectorioModal';

const teachers = [
  {
    id: 1,
    htmlText: "<span class='font-bold text-white'>Dr. Pío Trujillo Atapoma</span>, docente especialista en <span class='font-bold text-white'>física cuántica</span> y matemática aplicada.",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=800",
    buttonColor: "bg-[#b3b3ff]" // light periwinkle
  },
  {
    id: 2,
    htmlText: "<span class='font-bold text-white'>Dr. Andrés Avelino Cámara Acero</span> es profesor distinguido del área de <span class='font-bold text-white'>matemática pura</span>.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
    buttonColor: "bg-[#ffb3e6]" // light pink
  },
  {
    id: 3,
    htmlText: "Nuestro especialista <span class='font-bold text-white'>Dr. Melecio Paragua Morales</span>, transformando la comprensión de la <span class='font-bold text-white'>termodinámica</span> experimental.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800",
    buttonColor: "bg-[#b3ffb3]" // light green
  },
  {
    id: 4,
    htmlText: "<span class='font-bold text-white'>Dr. Arnulfo Ortega Mallqui</span>, impulsa el desarrollo de <span class='font-bold text-white'>modelos matemáticos</span> avanzados.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800",
    buttonColor: "bg-[#ffe6b3]" // light orange/yellow
  },
  {
    id: 5,
    htmlText: "<span class='font-bold text-white'>Dr. Jesús Vilchez Guisado</span>, dedicado a la investigación en <span class='font-bold text-white'>cosmología</span> y didáctica.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800",
    buttonColor: "bg-[#b3ffff]" // cyan
  },
  {
    id: 6,
    htmlText: "<span class='font-bold text-white'>Dr. Sebastián Campos Meza</span> es pionero en la integración de <span class='font-bold text-white'>herramientas digitales</span> en álgebra.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800",
    buttonColor: "bg-[#e6b3ff]" // purple
  },
  {
    id: 7,
    htmlText: "Con vasta experiencia, la <span class='font-bold text-white'>Dra. Judith Ester Medrano</span> explora la <span class='font-bold text-white'>física de partículas</span>.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    buttonColor: "bg-[#ffb3b3]" // light red
  },
  {
    id: 8,
    htmlText: "<span class='font-bold text-white'>Dr. Dionicio Ruperto Fernández Santa Cruz</span> guiando a estudiantes en <span class='font-bold text-white'>física teórica</span>.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=800",
    buttonColor: "bg-[#ffffb3]" // yellow
  },
  {
    id: 9,
    htmlText: "El investigador <span class='font-bold text-white'>Dr. Joel Cipriano Tarazona Bardales</span>, especialista en <span class='font-bold text-white'>estadística aplicada</span>.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    buttonColor: "bg-[#d9b3ff]" // light violet
  },
  {
    id: 10,
    htmlText: "<span class='font-bold text-white'>Dr. Francisco Elí Espinoza Ramos</span>, enfocado en investigaciones sobre <span class='font-bold text-white'>física del estado sólido</span>.",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=800",
    buttonColor: "bg-[#ffccb3]" // peach
  },
  {
    id: 11,
    htmlText: "<span class='font-bold text-white'>Dr. Romer Juvenal Javier Quijano</span>, docente líder en <span class='font-bold text-white'>educación matemática</span>.",
    image: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=800",
    buttonColor: "bg-[#b3b3ff]" // light periwinkle
  }
];

export function Docentes() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -380, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 380, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const scrollLeft = scrollContainerRef.current.scrollLeft;
      const itemWidth = 380; // approximate width of one item + gap
      const newIndex = Math.round(scrollLeft / itemWidth);
      setCurrentIndex(newIndex);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#00205B] text-white py-24 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00205B] to-blue-900 opacity-90 z-0" />
        <div className="max-w-7xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif mb-6">Plana Docente</h1>
          <p className="text-xl max-w-3xl font-light text-gray-200">
            Nuestros docentes son líderes en sus respectivos campos, dedicados tanto a la investigación de vanguardia como a la formación de la próxima generación de científicos.
          </p>
        </div>
      </div>

      {/* Director Section */}
      <section className="bg-gray-50 py-24 px-6 lg:px-12 border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-[40%] relative">
            <div className="aspect-[4/5] overflow-hidden shadow-xl relative rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
                alt="Dr. Agustín Rufino Rojas Flores" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Small decorative accent */}
            <div className="absolute -left-6 top-1/2 w-12 h-16 bg-[#00205B] transform -translate-y-1/2 hidden md:block" />
            <div className="absolute -left-6 top-1/2 w-4 h-16 bg-[#ffcc00] transform -translate-y-1/2 hidden md:block ml-12" />
          </div>
          
          <div className="w-full md:w-[60%]">
            <h2 className="text-3xl md:text-4xl font-serif text-[#00205B] font-bold mb-10 leading-tight">
              Liderazgo y Visión Académica
            </h2>
            
            <div className="pl-6 md:pl-10 border-l-8 border-[#66b3ff] py-4 relative">
              <p className="text-2xl md:text-3xl text-blue-900 font-serif italic leading-relaxed mb-8">
                "Nuestra misión es formar profesionales de excelencia, capaces de entender y transformar el mundo a través del rigor matemático y la innovación física, dejando una huella imborrable en nuestra sociedad."
              </p>
              <div className="mt-8">
                <p className="text-[#00205B] font-bold text-xl">Dr. Agustín Rufino Rojas Flores</p>
                <p className="text-gray-600 font-medium mt-1 uppercase tracking-wide text-sm">Director de la Escuela Profesional de Matemática y Física</p>
              </div>
            </div>
            
            <div className="mt-12 text-gray-600">
              <p>Conoce al equipo que lidera nuestra escuela hacia la excelencia académica. Sus historias e investigaciones son el corazón de nuestra comunidad.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-8">
          
          {/* Left Text Content */}
          <div className="lg:w-[35%] flex-shrink-0 flex flex-col justify-between">
            <div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-sans text-blue-600 mb-8 leading-[1.05] tracking-tight">
                <span className="font-bold text-gray-900 block">Forjando el</span>
                <span className="font-serif italic font-medium block">futuro de la</span>
                <span className="font-serif italic font-medium block">ciencia</span>
              </h2>
              <p className="text-gray-700 text-lg md:text-xl mb-12 max-w-md leading-relaxed">
                Una universidad es tan buena como su gente. Y los nuestros son excepcionales. 
                Nuestra carrera es un refugio para mentes brillantes no convencionales. Personas que no temen investigar, alzar la voz y avanzar juntos por el beneficio de todos.
              </p>
              
              <div className="space-y-6">
                <button onClick={() => setIsModalOpen(true)} className="flex w-full items-center text-blue-700 font-medium hover:text-blue-500 transition-colors group text-lg pb-3 border-b border-gray-200 max-w-sm justify-between">
                  Nuestros docentes 
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
                <button onClick={() => setIsModalOpen(true)} className="flex w-full items-center text-blue-700 font-medium hover:text-blue-500 transition-colors group text-lg pb-3 border-b border-gray-200 max-w-sm justify-between">
                  Conoce a los investigadores
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
                <a href="#oportunidades" className="flex items-center text-blue-700 font-medium hover:text-blue-500 transition-colors group text-lg pb-3 border-b border-gray-200 max-w-sm justify-between">
                  Oportunidades laborales
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>

            {/* Navigation Controls Desktop */}
            <div className="hidden lg:flex items-center gap-6 mt-12">
              <span className="text-blue-700 font-mono text-sm font-semibold tracking-widest">
                {String(Math.min(currentIndex + 1, teachers.length)).padStart(2, '0')} / {String(teachers.length).padStart(2, '0')}
              </span>
              <button onClick={scrollLeft} className="w-12 h-12 rounded-full border-2 border-blue-600 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button onClick={scrollRight} className="w-12 h-12 rounded-full border-2 border-blue-600 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Carousel */}
          <div className="lg:w-[65%] relative">
            <div 
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 -mx-6 px-6 lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {teachers.map(teacher => (
                <div 
                  key={teacher.id} 
                  className="relative flex-shrink-0 w-[300px] md:w-[380px] h-[480px] md:h-[580px] snap-start bg-gray-900 group overflow-hidden cursor-pointer"
                  onClick={() => setIsModalOpen(true)}
                >
                  <img 
                    src={teacher.image} 
                    alt={`Docente ${teacher.id}`}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00001a]/95 via-[#00001a]/40 to-transparent pointer-events-none" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col justify-end">
                    <p 
                      className="text-gray-200 text-lg md:text-xl font-light leading-snug mb-8" 
                      dangerouslySetInnerHTML={{ __html: teacher.htmlText }} 
                    />
                    <div className="flex justify-end">
                      <button 
                        className={`w-12 h-12 md:w-14 md:h-14 rounded-full ${teacher.buttonColor} flex items-center justify-center text-gray-900 hover:scale-110 shadow-lg transition-transform duration-300`}
                        aria-label="Ver perfil"
                      >
                        <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Navigation Controls */}
            <div className="flex lg:hidden items-center justify-between mt-6 px-4">
              <span className="text-blue-700 font-mono text-sm font-semibold tracking-widest">
                {String(Math.min(currentIndex + 1, teachers.length)).padStart(2, '0')} / {String(teachers.length).padStart(2, '0')}
              </span>
              <div className="flex gap-4">
                <button onClick={scrollLeft} className="w-12 h-12 rounded-full border-2 border-blue-600 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <button onClick={scrollRight} className="w-12 h-12 rounded-full border-2 border-blue-600 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      <DirectorioModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
    </div>
  );
}
