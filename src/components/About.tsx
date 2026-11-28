import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Lightbulb, GraduationCap } from 'lucide-react';
import { museumMedia } from './MuseumEntrance';
import { curriculumPdf } from '../lib/academicDocuments';

export function About() {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision'>('mission');

  return (
    <section id="nosotros" className="py-24 bg-white border-b border-gray-200">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#990000] font-bold text-sm tracking-widest uppercase mb-4 block">
                Historia y Legado
              </span>
              <h2 className="text-4xl md:text-6xl font-serif font-medium text-[#00205B] mb-8 leading-tight">
                Misión y visión
              </h2>
              
              <p className="text-gray-600 mb-10 text-lg leading-relaxed font-light border-l-4 border-[#990000] pl-6">
                Conoce la misión de la Escuela de Matemática y Física y la visión del sector educación que recoge su Diseño Curricular 2024.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8" role="group" aria-label="Consultar misión o visión">
                <button 
                  type="button"
                  aria-pressed={activeTab === 'mission'}
                  aria-controls="mision-vision-contenido"
                  onClick={() => setActiveTab('mission')}
                  className={`flex items-center justify-center gap-3 px-8 py-4 rounded-sm border-2 transition-all duration-300 font-bold uppercase tracking-wide text-sm ${
                    activeTab === 'mission' 
                      ? 'bg-[#00205B] text-white border-[#00205B] shadow-lg' 
                      : 'bg-transparent text-[#00205B] border-[#00205B] hover:bg-[#00205B]/5'
                  }`}
                >
                  <Target className="w-5 h-5" />
                  Misión de la Escuela
                </button>
                
                <button 
                  type="button"
                  aria-pressed={activeTab === 'vision'}
                  aria-controls="mision-vision-contenido"
                  onClick={() => setActiveTab('vision')}
                  className={`flex items-center justify-center gap-3 px-8 py-4 rounded-sm border-2 transition-all duration-300 font-bold uppercase tracking-wide text-sm ${
                    activeTab === 'vision' 
                      ? 'bg-[#00205B] text-white border-[#00205B] shadow-lg' 
                      : 'bg-transparent text-[#00205B] border-[#00205B] hover:bg-[#00205B]/5'
                  }`}
                >
                  <Lightbulb className="w-5 h-5" />
                  Visión del sector educación
                </button>
              </div>

              <div id="mision-vision-contenido" className="min-h-[160px]" aria-live="polite">
                <AnimatePresence mode="wait">
                  {activeTab === 'mission' && (
                    <motion.div
                      key="mission"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="p-8 bg-gray-50 border border-gray-200 rounded-sm shadow-inner"
                    >
                      <p className="text-gray-700 leading-relaxed text-lg">
                        Brindar formación profesional a los estudiantes de Matemática y Física con competencia, transparencia y responsabilidad social, y generar y compartir conocimientos en ciencia, tecnología y humanidades.
                      </p>
                      <a href="https://webs.unheval.edu.pe/pagp?pag=336" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center mt-2 text-sm font-bold text-[#00205B] underline underline-offset-4">
                        Leer la misión oficial de la Escuela
                      </a>
                    </motion.div>
                  )}
                  {activeTab === 'vision' && (
                    <motion.div
                      key="vision"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="p-8 bg-gray-50 border border-gray-200 rounded-sm shadow-inner"
                    >
                      <p className="text-gray-700 leading-relaxed text-lg">
                        Que las personas en el Perú tengan acceso desde la primera infancia a una educación que desarrolle su potencial y sus talentos. La visión promueve que valoren su cultura, conozcan sus derechos y responsabilidades y participen con innovación, competitividad y compromiso en el desarrollo de sus comunidades y del país.
                      </p>
                      <a href={curriculumPdf + '#page=37'} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center mt-2 text-sm font-bold text-[#00205B] underline underline-offset-4">
                        Leer la visión en el Diseño Curricular 2024
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
          
          <div className="w-full lg:w-1/2 relative mt-12 lg:mt-0">
            <motion.figure
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 w-full overflow-hidden rounded-sm bg-[#101d29] shadow-2xl"
            >
              <img
                src={`${museumMedia}encuentro-de-docentes.webp`}
                srcSet={`${museumMedia}encuentro-de-docentes-mini.webp 600w, ${museumMedia}encuentro-de-docentes.webp 1920w`}
                sizes="(min-width: 1024px) 46vw, 92vw"
                width="1920"
                height="700"
                alt="Docentes de Matemática y Física de la UNHEVAL reunidos alrededor de una mesa"
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-4 sm:px-8">
                <div>
                  <h4 className="text-white font-serif font-bold text-3xl mb-2">Fundación</h4>
                  <p className="text-gray-200 text-sm tracking-widest uppercase">Más de 50 años de excelencia</p>
                </div>
                <div className="text-5xl font-bold text-[#ffcc00] font-serif">
                  1970
                </div>
              </figcaption>
            </motion.figure>

            {/* Decorative elements behind the image */}
            <div className="absolute -top-6 -right-6 w-3/4 h-3/4 border-4 border-[#00205B]/10 z-0 hidden lg:block rounded-sm" />
            <div className="absolute -bottom-6 -left-6 w-1/2 h-1/2 bg-[#990000]/10 z-0 hidden lg:block rounded-sm" />
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative z-20 mt-4 ml-auto max-w-[250px] rounded-sm border-l-4 border-[#990000] bg-white p-6 shadow-xl"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-[#00205B] text-white p-3 rounded-full">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-[#00205B]">15k+</div>
              </div>
              <p className="text-gray-600 text-sm font-medium">Egresados transformando el mundo</p>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
