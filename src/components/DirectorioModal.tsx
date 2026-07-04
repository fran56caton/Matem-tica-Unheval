import { X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

const teachersList = [
  {
    name: "Dr. Andrés A. Camara Acero",
    image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Dr. Melecio Paragua Morales",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Dr. Arnulfo Ortega Mallqui",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Dr. Jesús Vilchez Guisado",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Mag. Sebastian Campos Meza",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Mag. Dionicio R. Fernandez Santa Cruz",
    image: "https://images.unsplash.com/photo-1504257432389-523431e5f252?auto=format&fit=crop&q=80&w=400",
  },
  {
    name: "Mag. Joel Cipriano Tarazona Bardales",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=400",
  }
];

const studentsList = [
  {
    role: "DELEGADO GENERAL",
    roleColor: "bg-yellow-100 text-yellow-600",
    name: "Carlos Mendoza",
    phone: "+51 987 654 321",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
  },
  {
    role: "DELEGADA 1ER AÑO",
    roleColor: "bg-blue-100 text-cyan-600",
    name: "Ana Paola Rivera",
    phone: "+51 912 345 678",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
  },
  {
    role: "DELEGADO 2DO AÑO",
    roleColor: "bg-blue-100 text-cyan-600",
    name: "Luis Castillo",
    phone: "+51 934 567 890",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
  },
  {
    role: "DELEGADA 3ER AÑO",
    roleColor: "bg-blue-100 text-cyan-600",
    name: "María Fernanda Silva",
    phone: "+51 945 678 901",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
  },
  {
    role: "DELEGADO 4TO AÑO",
    roleColor: "bg-blue-100 text-cyan-600",
    name: "Jorge Ramos",
    phone: "+51 956 789 012",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
  },
  {
    role: "DELEGADA 5TO AÑO",
    roleColor: "bg-blue-100 text-cyan-600",
    name: "Camila Vargas",
    phone: "+51 967 890 123",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400",
  }
];

export function DirectorioModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed inset-0 z-[100] bg-white overflow-y-auto"
        >
          <div className="sticky top-0 bg-white/90 backdrop-blur-md z-20 p-4 flex justify-end border-b border-gray-100">
            <button 
              onClick={onClose}
              className="p-3 hover:bg-gray-100 rounded-full transition-colors group"
            >
              <X className="w-8 h-8 text-gray-600 group-hover:text-gray-900" />
            </button>
          </div>
          
          <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
            {/* Docentes Section */}
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold text-[#0a192f] mb-4 tracking-tight"
              >
                Nuestra Plana Docente
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-gray-500 max-w-2xl mx-auto text-base md:text-lg"
              >
                Conoce a los profesionales y especialistas que lideran la formación académica e investigación en nuestra escuela.
              </motion.p>
            </div>

            <div className="mb-32">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                {teachersList.map((teacher, index) => (
                  <motion.div 
                    key={index} 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex flex-col items-center group cursor-pointer"
                  >
                    <div className="w-56 h-56 rounded-full overflow-hidden mb-8 shadow-lg border-[4px] border-white bg-gray-100 group-hover:shadow-2xl transition-all duration-500">
                      <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="w-full flex flex-col items-center max-w-[280px]">
                      <h3 className="text-xl font-bold text-[#0a192f] mb-4 group-hover:text-blue-700 transition-colors">Matemática y Física</h3>
                      <div className="w-full h-[1px] bg-gray-200 mb-4 transition-all duration-500"></div>
                      <p className="text-gray-600 text-center mb-6 text-base">{teacher.name}</p>
                    </div>
                    
                    <div className="flex flex-wrap justify-center items-center gap-2">
                      <span className="px-2 py-1 border border-green-300 text-green-700 text-[10px] font-bold rounded bg-white">CONCYTEC</span>
                      <span className="w-6 h-6 bg-[#A6CE39] text-white rounded-full flex items-center justify-center text-[10px] font-bold">iD</span>
                      <span className="px-2 py-1 border border-gray-200 text-blue-600 text-[10px] font-medium rounded flex items-center gap-1.5 bg-white">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Scholar_logo.svg" className="w-3.5 h-3.5 object-contain" alt="Google Scholar" />
                        Google Scholar
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Representantes Estudiantiles Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16 pt-16 border-t border-gray-100"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#0a192f] mb-4 tracking-tight">Representantes Estudiantiles</h2>
              <p className="text-gray-500 max-w-2xl mx-auto text-base md:text-lg">
                Nuestros delegados generales y de año están aquí para escuchar tus 
                propuestas y ser el enlace transparente entre los estudiantes y las autoridades.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {studentsList.map((student, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-gray-100 p-8 flex items-center gap-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
                >
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden flex-shrink-0 shadow-inner bg-gray-100 group-hover:ring-4 group-hover:ring-blue-50 transition-all">
                    <img src={student.image} alt={student.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div>
                    <span className={`inline-block px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider mb-3 uppercase ${student.roleColor}`}>
                      {student.role}
                    </span>
                    <h4 className="text-xl md:text-2xl font-bold text-[#0a192f] mb-2 group-hover:text-blue-600 transition-colors">{student.name}</h4>
                    <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                      <Phone className="w-4 h-4" />
                      {student.phone}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
