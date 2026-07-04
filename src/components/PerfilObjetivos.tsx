import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, GraduationCap, Target, Users } from 'lucide-react';

const ingresoData = [
  "Propicia la vida en democracia a partir del reconocimiento de sus derechos y deberes y de la comprensión de los procesos históricos y sociales de nuestro país y del mundo.",
  "Indaga y comprende el mundo natural y artificial utilizando conocimientos científicos en diálogo con saberes locales para mejorar la calidad de vida y cuidando la naturaleza.",
  "Gestiona proyectos de emprendimiento económico o social de manera ética, que le permiten articularse con el mundo del trabajo y con el desarrollo social, económico y ambiental del entorno.",
  "Se reconoce como persona valiosa y se identifica con su cultura en diferentes contextos.",
  "Se comunica en su lengua materna, en castellano como segunda lengua y en inglés como lengua extranjera de manera asertiva y responsable para interactuar con otras personas en diversos contextos y con distintos propósitos.",
  "Interpreta la realidad y toma decisiones a partir de conocimientos matemáticos que aporten a su contexto.",
  "Desarrolla procesos autónomos de aprendizaje en forma permanente para la mejora continua de su proceso de aprendizaje y de sus resultados.",
  "Aprecia manifestaciones artístico-culturales para comprender el aporte del arte a la cultura y a la sociedad, y crea proyectos artísticos utilizando los diversos lenguajes del arte para comunicar sus ideas a otros."
];

const egresoEspecificas = [
  {
    title: "Planificación curricular y Gestión Pedagógica",
    description: "Gestiono la planificación curricular, los procesos pedagógicos, didácticos y disciplinares desde la perspectiva multi, pluri o interdisciplinar; articulando referentes epistémicos y culturales; respetando la diversidad en el contexto de una ciudadanía intercultural según enfoques y tendencias educativas acorde a la formación integral y la mejora de la calidad educativa."
  },
  {
    title: "Gestión Educativa y Liderazgo",
    description: "Gestiono proyectos en el marco de políticas educativas institucionales, locales, regionales y nacionales; estableciendo vínculos de diálogo con liderazgo proactivo, capacidad de escucha, empatía y manejo de conflictos para la mejora de los aprendizajes en el contexto de una ciudadanía intercultural e inclusiva y la transformación de las relaciones sociales en un mundo complejo y cambiante."
  }
];

const egresoEspecialidad = [
  {
    title: "Idoneidad matemática (CES1)",
    description: "Adquiero conocimientos de la matemática para la formulación, aplicación de modelos y solución de problemas matemáticos del contexto, que permita una eficiente gestión del proceso de enseñanza-aprendizaje, con aptitud investigativa."
  },
  {
    title: "Idoneidad física (CES2)",
    description: "Adquiero conocimientos de la ciencia física, para explicar los fenómenos naturales a través del método científico, asumiendo actitud investigativa y conciencia ambiental."
  }
];

const objetivosData = [
  "OA.01. Fortalecer la formación académica integral del estudiante de la Carrera Profesional de Matemática y Física.",
  "OA.02. Fortalecer la investigación científica, desarrollo tecnológico, innovación y emprendimiento en la comunidad universitaria de la Carrera Profesional de Matemática y Física.",
  "OA.03. Promover las actividades de extensión socio cultural, proyección social y medio ambiente en la comunidad universitaria de la Carrera Profesional de Matemática y Física."
];

export function PerfilObjetivos() {
  const [activeSection, setActiveSection] = useState<'ingreso' | 'egreso' | 'objetivos'>('ingreso');

  const menuItems = [
    { id: 'ingreso', label: 'Perfil de Ingreso' },
    { id: 'egreso', label: 'Perfil de Egreso' },
    { id: 'objetivos', label: 'Objetivos Académicos' }
  ] as const;

  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row gap-12 lg:gap-20">
        
        {/* Left Sidebar Menu */}
        <div className="w-full md:w-1/4 flex-shrink-0">
          <div className="sticky top-32">
            <h3 className="text-[#990000] font-bold text-sm tracking-widest uppercase mb-6 pl-4">
              Nuestra Identidad
            </h3>
            <nav className="flex flex-col border-l border-gray-200">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`text-left px-4 py-4 flex items-center justify-between transition-colors border-l-2 -ml-[1px] ${
                    activeSection === item.id 
                      ? 'border-[#990000] text-[#00205B] font-bold bg-gray-50' 
                      : 'border-transparent text-gray-600 hover:text-[#00205B] hover:bg-gray-50'
                  }`}
                >
                  <span className="text-lg font-serif">{item.label}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform ${activeSection === item.id ? 'text-[#990000]' : 'opacity-0'}`} />
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="w-full md:w-3/4 min-h-[600px]">
          <AnimatePresence mode="wait">
            
            {activeSection === 'ingreso' && (
              <motion.div
                key="ingreso"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-blue-100 p-3 rounded-full text-[#00205B]">
                    <Users className="w-8 h-8" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-serif text-[#00205B] font-medium">
                    Perfil de Ingreso
                  </h1>
                </div>
                <div className="w-16 h-1 bg-[#990000] mb-8"></div>
                
                <p className="text-gray-600 text-lg mb-10 leading-relaxed max-w-4xl">
                  El estudiante que ingresa a la Escuela Profesional de Matemática y Física debe reunir las siguientes características, conocimientos y aptitudes:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {ingresoData.map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="mt-1 flex-shrink-0 text-[#990000]">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M13 5L20 12L13 19M5 5L12 12L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <p className="text-gray-700 leading-relaxed font-light">{item}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeSection === 'egreso' && (
              <motion.div
                key="egreso"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-green-100 p-3 rounded-full text-green-700">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-serif text-[#00205B] font-medium">
                    Perfil de Egreso
                  </h1>
                </div>
                <div className="w-16 h-1 bg-[#990000] mb-10"></div>

                <div className="mb-12">
                  <h2 className="text-[#00205B] font-bold text-lg tracking-widest uppercase mb-8 border-b border-gray-200 pb-2">
                    Competencias Específicas
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {egresoEspecificas.map((comp, index) => (
                      <div key={index} className="bg-gray-50 p-6 rounded-sm border border-gray-100">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="mt-1 flex-shrink-0 text-[#990000]">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M13 5L20 12L13 19M5 5L12 12L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                          <h3 className="font-bold text-gray-900">{comp.title}</h3>
                        </div>
                        <p className="text-gray-600 leading-relaxed font-light pl-8">{comp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-[#00205B] font-bold text-lg tracking-widest uppercase mb-8 border-b border-gray-200 pb-2">
                    Competencias de Especialidad
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {egresoEspecialidad.map((comp, index) => (
                      <div key={index} className="bg-gray-50 p-6 rounded-sm border border-gray-100">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="mt-1 flex-shrink-0 text-[#990000]">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M13 5L20 12L13 19M5 5L12 12L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                          <h3 className="font-bold text-gray-900">{comp.title}</h3>
                        </div>
                        <p className="text-gray-600 leading-relaxed font-light pl-8">{comp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'objetivos' && (
              <motion.div
                key="objetivos"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-amber-100 p-3 rounded-full text-amber-700">
                    <Target className="w-8 h-8" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-serif text-[#00205B] font-medium">
                    Objetivos Académicos
                  </h1>
                </div>
                <div className="w-16 h-1 bg-[#990000] mb-10"></div>
                
                <div className="space-y-6">
                  {objetivosData.map((obj, index) => (
                    <div key={index} className="flex items-start gap-4 p-6 bg-white border border-gray-200 shadow-sm rounded-sm hover:shadow-md transition-shadow">
                      <div className="mt-1 flex-shrink-0 text-[#990000]">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M13 5L20 12L13 19M5 5L12 12L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <p className="text-gray-700 leading-relaxed text-lg">{obj}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
