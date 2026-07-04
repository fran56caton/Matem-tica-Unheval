import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download } from 'lucide-react';

const years = [
  {
    id: 1,
    name: "1° año",
    ciclo1: [
      { name: "Ciencias matemáticas", color: "bg-sky-400" },
      { name: "Comunicación", color: "bg-sky-400" },
      { name: "Metodología del trabajo universitario", color: "bg-orange-400" },
      { name: "Ética y legislación educativa", color: "bg-orange-400" },
      { name: "Geometría", color: "bg-amber-700" }
    ],
    ciclo2: [
      { name: "Neurociencia del aprendizaje", color: "bg-orange-400" },
      { name: "Ciencias naturales y del ambiente", color: "bg-sky-400" },
      { name: "Idioma Inglés", color: "bg-sky-400" },
      { name: "Tecnología de la Información del trabajo universitario", color: "bg-orange-400" },
      { name: "Matemática y física con excel", color: "bg-amber-700" },
      { name: "Gestión de datos", color: "bg-amber-700" }
    ]
  },
  {
    id: 2,
    name: "2° año",
    ciclo1: [
      { name: "Psicología educativa", color: "bg-orange-400" },
      { name: "Física general I", color: "bg-amber-700" },
      { name: "Cálculo I", color: "bg-amber-700" },
      { name: "Didáctica general", color: "bg-orange-400" }
    ],
    ciclo2: [
      { name: "Física general II", color: "bg-amber-700" },
      { name: "Cálculo II", color: "bg-amber-700" },
      { name: "Evaluación de los aprendizajes", color: "bg-orange-400" }
    ]
  },
  {
    id: 3,
    name: "3° año",
    ciclo1: [
      { name: "Didáctica de la Matemática", color: "bg-orange-400" },
      { name: "Álgebra Abstracta", color: "bg-amber-700" }
    ],
    ciclo2: [
      { name: "Didáctica de la Física", color: "bg-orange-400" },
      { name: "Mecánica Clásica", color: "bg-amber-700" }
    ]
  },
  {
    id: 4,
    name: "4° año",
    ciclo1: [],
    ciclo2: []
  },
  {
    id: 5,
    name: "5° año",
    ciclo1: [],
    ciclo2: []
  }
];

export function Curriculum() {
  const [activeYear, setActiveYear] = useState(1);
  const selectedData = years.find(y => y.id === activeYear);

  return (
    <div className="bg-[#f8f9fa] min-h-screen py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-[1100px] mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 tracking-tight">Malla Curricular 2024</h1>
          <button className="bg-[#004a8b] hover:bg-[#003870] text-white p-3 rounded-md transition-colors flex items-center shadow-sm">
            <Download className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          {/* Tabs */}
          <div className="flex bg-[#f1f5f9] border-b border-gray-200 overflow-x-auto no-scrollbar">
            {years.map((year) => (
              <button
                key={year.id}
                onClick={() => setActiveYear(year.id)}
                className={`flex-1 min-w-[120px] py-4 px-6 text-sm font-semibold transition-colors ${
                  activeYear === year.id 
                    ? 'bg-[#002b5e] text-white' 
                    : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                }`}
              >
                {year.name}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeYear}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24"
              >
                {/* Ciclo I */}
                <div>
                  <h3 className="text-xl text-[#004a8b] font-medium mb-6">Ciclo I</h3>
                  <div className="flex flex-col gap-3">
                    {selectedData?.ciclo1.map((course, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 border border-gray-100 rounded bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow">
                        <span className={`w-3.5 h-3.5 rounded-full flex-shrink-0 ${course.color}`}></span>
                        <span className="text-sm text-gray-600 font-medium">{course.name}</span>
                      </div>
                    ))}
                    {selectedData?.ciclo1.length === 0 && (
                      <p className="text-gray-400 text-sm italic py-4">Cursos por definir</p>
                    )}
                  </div>
                </div>

                {/* Ciclo II */}
                <div>
                  <h3 className="text-xl text-[#004a8b] font-medium mb-6">Ciclo II</h3>
                  <div className="flex flex-col gap-3">
                    {selectedData?.ciclo2.map((course, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 border border-gray-100 rounded bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow">
                        <span className={`w-3.5 h-3.5 rounded-full flex-shrink-0 ${course.color}`}></span>
                        <span className="text-sm text-gray-600 font-medium">{course.name}</span>
                      </div>
                    ))}
                    {selectedData?.ciclo2.length === 0 && (
                      <p className="text-gray-400 text-sm italic py-4">Cursos por definir</p>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

