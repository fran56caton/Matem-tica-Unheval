import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';

const projects = [
  {
    title: "Computación Cuántica",
    category: "Física Teórica",
    description: "Desarrollo de nuevos algoritmos para simulación de materiales a nivel atómico utilizando sistemas de qubits superconductores.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Topología Algebraica",
    category: "Matemática Pura",
    description: "Estudio de invariantes topológicos en variedades de altas dimensiones y sus aplicaciones en análisis de datos complejos.",
    image: "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Física de Altas Energías",
    category: "Física Experimental",
    description: "Análisis de datos de colisiones de partículas para el estudio de la materia oscura y física más allá del modelo estándar.",
    image: "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=800"
  }
];

export function Research() {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#00205B] text-white py-24 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00205B] to-blue-900 opacity-90 z-0" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif mb-6"
          >
            Investigación
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl max-w-3xl font-light text-gray-200"
          >
            Lideramos el descubrimiento científico a través de líneas de investigación vanguardistas que empujan los límites del conocimiento humano.
          </motion.p>
        </div>
      </div>

      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl font-serif text-[#00205B] font-medium tracking-tight mb-4">Proyectos Destacados</h2>
          </div>
          <a href="#" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors">
            Ver todas las publicaciones <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6 bg-gray-100 border border-gray-200">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
            </div>
            
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-mono rounded-full border border-blue-100">
                {project.category}
              </span>
            </div>
            
            <h3 className="text-2xl font-display font-bold mb-3 text-gray-900 group-hover:text-blue-600 transition-colors">
              {project.title}
            </h3>
            
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
              {project.description}
            </p>
            
            <div className="flex items-center gap-2 text-sm font-medium text-blue-600 group-hover:text-blue-700 transition-colors">
              Leer más <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>
      </section>
    </div>
  );
}
