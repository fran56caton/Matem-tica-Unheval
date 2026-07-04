import { motion } from 'framer-motion';

const faculty = [
  {
    name: "Dr. Andrés A. Camara Acero",
    department: "Matemática y Física",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
    links: {
      concytec: "#",
      orcid: "#",
      scholar: "#"
    }
  },
  {
    name: "Dr. Melecio Paragua Morales",
    department: "Matemática y Física",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    links: {
      concytec: "#",
      orcid: "#",
      scholar: "#"
    }
  },
  {
    name: "Dr. Arnulfo Ortega Mallqui",
    department: "Matemática y Física",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    links: {
      concytec: "#",
      orcid: "#",
      scholar: "#"
    }
  },
  {
    name: "Dr. Jesús Vilchez Guisado",
    department: "Matemática y Física",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    links: {
      concytec: "#",
      orcid: "#",
      scholar: "#"
    }
  }
];

export function Faculty() {
  return (
    <section id="docentes" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-100">
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gray-900">Plana Docente</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Nuestros investigadores y catedráticos lideran la innovación académica en la escuela.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {faculty.map((docente, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="flex flex-col items-center text-center group"
          >
            <div className="w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-gray-100 shadow-md group-hover:border-blue-500/30 transition-all duration-500 relative">
              <img 
                src={docente.image} 
                alt={docente.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
              />
            </div>
            
            <h3 className="text-xl font-display font-bold mb-1 text-gray-900">{docente.department}</h3>
            <div className="w-12 h-px bg-gray-200 my-3 group-hover:w-full group-hover:bg-blue-500 transition-all duration-500" />
            <p className="text-gray-600 mb-6">{docente.name}</p>
            
            <div className="flex items-center gap-3">
              <a href={docente.links.concytec} className="px-2 py-1 text-[10px] font-bold text-green-600 border border-green-200 rounded hover:bg-green-50 transition-colors">
                CONCYTEC
              </a>
              <a href={docente.links.orcid} className="w-6 h-6 rounded-full bg-[#A6CE39] text-white flex items-center justify-center text-[10px] font-bold hover:scale-110 shadow-sm transition-transform">
                iD
              </a>
              <a href={docente.links.scholar} className="flex items-center gap-1 px-2 py-1 border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Scholar_logo.svg/512px-Google_Scholar_logo.svg.png" alt="Google Scholar" className="w-3 h-3" />
                <span className="text-[10px] text-blue-600">Google Scholar</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
