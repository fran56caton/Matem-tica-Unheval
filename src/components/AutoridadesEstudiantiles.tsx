import { motion } from 'framer-motion';

const delegados = [
  {
    year: "Primer Año",
    name: "Ana Lucía Torres",
    role: "Delegada General",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=600",
    quote: "\"Trabajando unidos por una mejor integración de los cachimbos.\"",
    meta: "Gestión 2026-2027"
  },
  {
    year: "Segundo Año",
    name: "Carlos Mendoza",
    role: "Delegado General",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
    quote: "\"Fomentando espacios de estudio grupal y apoyo académico mutuo.\"",
    meta: "Gestión 2026-2027"
  },
  {
    year: "Tercer Año",
    name: "Sofía Ramírez",
    role: "Delegada General",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600",
    quote: "\"Nuestra voz es clave para las decisiones de medio término en la facultad.\"",
    meta: "Gestión 2026-2027"
  },
  {
    year: "Cuarto Año",
    name: "Diego Sánchez",
    role: "Delegado General",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
    quote: "\"Impulsando la vinculación con semilleros de investigación reales.\"",
    meta: "Gestión 2026-2027"
  },
  {
    year: "Quinto Año",
    name: "Valentina Castro",
    role: "Delegada General",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    quote: "\"Asegurando una transición exitosa hacia el ámbito profesional.\"",
    meta: "Gestión 2026-2027"
  }
];

export function AutoridadesEstudiantiles() {
  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-20">
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-12">
        <div className="flex flex-col mb-16 border-b border-gray-300 pb-8">
            <span className="text-[#00205B] font-bold text-sm tracking-widest uppercase mb-3 block">
              Representación Estudiantil
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#00205B] font-medium tracking-tight max-w-3xl">
              Autoridades Estudiantiles
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mt-6 max-w-4xl">
              Conoce a los delegados que representan y lideran a los estudiantes de los cinco años académicos, promoviendo el bienestar, la comunicación y la excelencia en nuestra facultad.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 lg:gap-12">
          {delegados.map((del, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col group bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                <img 
                  src={del.image} 
                  alt={del.name} 
                  className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                <div className="absolute top-4 left-4 bg-[#990000] text-white text-xs font-bold px-3 py-1 uppercase tracking-wider shadow-md">
                  {del.year}
                </div>
              </div>
              
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <span className="text-gray-500 font-mono text-xs mb-3 block">
                  {del.meta}
                </span>
                
                <h3 className="text-[#00205B] font-serif text-2xl md:text-3xl leading-snug mb-2 group-hover:text-blue-800 transition-colors">
                  {del.name}
                </h3>
                
                <span className="text-[#990000] font-bold text-[11px] tracking-[0.15em] uppercase mb-4 block">
                  {del.role}
                </span>

                <div className="w-8 h-[2px] bg-gray-300 my-4"></div>

                <p className="text-gray-600 italic font-serif text-lg leading-relaxed mt-auto">
                  {del.quote}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
