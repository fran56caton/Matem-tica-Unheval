import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { MathCanvas } from './MathCanvas';
import { ChevronRight } from 'lucide-react';

export function Hero() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-end justify-start pt-40 md:pt-48 pb-20 md:pb-28 px-6 md:px-12 lg:px-20">
      {/* Cinematic Background Video (YouTube) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 bg-black">
        <iframe
          className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 scale-[1.35] md:scale-[1.2]"
          src="https://www.youtube.com/embed/TPAmZmRo4ZA?autoplay=1&mute=1&loop=1&playlist=TPAmZmRo4ZA&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&vq=hd1080"
          allow="autoplay; encrypted-media"
          title="Background Video"
        ></iframe>
      </div>

      {/* Math 3D Particles */}
      <MathCanvas />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col items-start text-left cursor-pointer group w-fit"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex items-center gap-4 mb-3 md:mb-4"
          >
            <span className="text-white font-sans text-xs sm:text-sm tracking-[0.2em] font-bold uppercase drop-shadow-md">
              ESCUELA PROFESIONAL DE
            </span>
          </motion.div>
          
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight text-white mb-2 leading-[1.1] drop-shadow-2xl transition-transform duration-500 group-hover:translate-x-2">
            <span className="text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">Matemática y Física</span>
          </h1>
          
          <div className="w-16 h-[2px] bg-white/70 mt-4 mb-4 group-hover:w-32 transition-all duration-500" />

          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -10 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <p className="text-sm sm:text-base md:text-lg text-gray-100 max-w-2xl font-light leading-relaxed mb-8 drop-shadow-xl border-l-2 border-white/30 pl-4 py-1" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.9)" }}>
                  Formamos docentes, investigadores y líderes capaces de transformar la educación desde la <span className="text-white font-medium">ciencia</span>, la <span className="text-white font-medium">tecnología</span> y la <span className="text-white font-medium">innovación</span>.
                  <br className="hidden md:block" /> 
                  <span className="text-white/80 text-sm mt-2 block font-normal">
                    Un espacio para conocer la carrera, conservar sus momentos y vivir nuestra memoria académica.
                  </span>
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 w-full pt-2 pb-4">
                  <a
                    href="#nosotros"
                    className="relative group/btn px-8 py-3 bg-white text-black text-sm md:text-base font-semibold rounded-full overflow-hidden inline-flex shadow-lg hover:shadow-xl transition-all"
                  >
                    <div className="absolute inset-0 bg-gray-100 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                    <span className="relative flex items-center gap-2">
                      Conócenos <ChevronRight className="w-4 h-4" />
                    </span>
                  </a>
                  <a
                    href="#contacto"
                    className="px-8 py-3 dark-glass text-white text-sm md:text-base font-medium rounded-full hover:bg-white/20 transition-all inline-flex border border-white/20 shadow-lg hover:shadow-xl"
                  >
                    Admisión
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
