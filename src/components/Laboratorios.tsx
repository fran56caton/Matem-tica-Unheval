import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const PendulumLab = lazy(() => import('./PendulumLab').then((module) => ({ default: module.PendulumLab })));

const labs = [
  {
    title: "Laboratorio de Física Cuántica",
    description: "Equipado con instrumentación avanzada para experimentos de óptica cuántica, espectroscopía y física de estado sólido.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Laboratorio de Microbiología",
    description: "Instalaciones bioseguras para el estudio de microorganismos, investigación genética y desarrollo de cultivos celulares.",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Laboratorio de Innovación y Robótica",
    description: "Espacio colaborativo con impresoras 3D, brazos robóticos y estaciones de soldadura para proyectos de ingeniería mecatrónica.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Centro de Cómputo de Alto Rendimiento",
    description: "Servidores y estaciones de trabajo de última generación para modelado, simulación y análisis de datos complejos.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Laboratorio de Péndulo Interactivo",
    description: "Ajusta la longitud, la gravedad y el ángulo de salida. Observa la oscilación y compara el período en la Tierra y en la Luna.",
    image: "/laboratorios-assets/pendulo-galeria.webp",
    interactive: true,
  }
];

const helpSections = [
  {
    title: "INVOLÚCRATE EN DEPORTES",
    description: "La vida estudiantil tiene cientos de formas de involucrarse a través de clubes, organizaciones, eventos y programas deportivos que coinciden con tus intereses y pasiones.",
    image: "/museo/recorrido/media/docentes-equipo.webp"
  },
  {
    title: "MANTENTE SANO",
    description: "Los sentimientos de estrés o preocupación pueden ser comunes a medida que experimentas crecimiento y desafíos. Ofrecemos muchos recursos para apoyar tu salud emocional, física y espiritual.",
    image: "/museo/recorrido/media/fulbito.webp"
  },
  {
    title: "ENCUENTRA APOYO",
    description: "Cuando las cosas se pongan difíciles, tenemos las herramientas, la comunidad y el cuidado para ayudar. Explora los diferentes servicios disponibles para los estudiantes, incluyendo herramientas de estudio y apoyo.",
    image: "/museo/recorrido/media/clase-de-matematica-y-fisica.webp"
  }
];

const sportsAchievements = [
  {
    title: "Primer Puesto en Básquet",
    description: "Nuestra selección se coronó campeona indiscutible en el torneo universitario, demostrando garra, trabajo en equipo y una técnica insuperable en la cancha.",
    image: "/museo/recorrido/media/docentes-equipo.webp",
    color: "from-orange-500 to-red-600"
  },
  {
    title: "Subcampeón en Fútbol",
    description: "El equipo de fútbol alcanzó el subcampeonato en la exigente liga nacional, destacando por su compromiso deportivo, estrategia y pasión.",
    image: "/museo/recorrido/media/fulbito.webp",
    color: "from-emerald-500 to-green-700"
  },
  {
    title: "Atletismo Destacado",
    description: "Múltiples medallas de oro y plata en diversas disciplinas de atletismo, reflejando la dedicación y el alto rendimiento de nuestros estudiantes atletas.",
    image: "/museo/recorrido/media/atletismo.webp",
    color: "from-blue-500 to-[#00205B]"
  }
];

export function Laboratorios() {
  const { hash } = useLocation();
  const [pendulumOpen, setPendulumOpen] = useState(hash === '#pendulo');

  useEffect(() => {
    if (hash === '#pendulo') setPendulumOpen(true);
  }, [hash]);

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header Section */}
      <div className="bg-[#00205B] text-white py-24 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif mb-6"
          >
            Laboratorios y Vida Universitaria
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl max-w-3xl font-light text-gray-200"
          >
            Nuestros laboratorios de vanguardia ofrecen a los estudiantes la oportunidad de participar en investigaciones pioneras. Además, fomentamos una vida estudiantil activa y saludable.
          </motion.p>
        </div>
      </div>

      {/* Labs Grid */}
      <section aria-labelledby="laboratory-gallery-title" className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <h2 id="laboratory-gallery-title" className="text-3xl font-serif text-[#00205B] mb-12 border-b pb-4">Nuestros Laboratorios</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {labs.map((lab, i) => (
            <motion.article
              key={lab.title}
              id={lab.interactive ? 'pendulo' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="scroll-mt-24 md:scroll-mt-36 bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="aspect-video overflow-hidden">
                <img src={lab.image} alt={lab.interactive ? 'Diagrama del simulador con el péndulo desviado de la vertical' : lab.title} loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 motion-reduce:transform-none" />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-[#00205B] mb-4">{lab.title}</h3>
                <p className="text-gray-600 leading-relaxed">{lab.description}</p>
                {lab.interactive && (
                  <button
                    type="button"
                    aria-expanded={pendulumOpen}
                    aria-controls="pendulum-simulator"
                    onClick={() => setPendulumOpen(!pendulumOpen)}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#00205B] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#16396f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00205B]"
                  >
                    {pendulumOpen ? 'Cerrar simulador' : 'Abrir simulador'}
                    <ChevronDown aria-hidden="true" size={18} className={pendulumOpen ? 'rotate-180' : undefined} />
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
        <div id="pendulum-simulator" hidden={!pendulumOpen} className="mt-8 overflow-hidden rounded-lg">
          {pendulumOpen && (
            <Suspense fallback={<p role="status" className="bg-[#00205B] p-6 text-white">Cargando el simulador…</p>}>
              <PendulumLab />
            </Suspense>
          )}
        </div>
      </section>

      {/* Wellness & Sports Section (How can we help?) */}
      <div className="bg-white py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <h2 className="text-4xl font-black text-center mb-16 tracking-tight">Logros Deportivos Destacados</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sportsAchievements.map((sport, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="w-full aspect-[4/5] relative overflow-hidden">
                  <img src={sport.image} alt={sport.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${sport.color} opacity-80 group-hover:opacity-90 transition-opacity`} />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                    <div className="w-12 h-1 bg-white mb-6 transform origin-left group-hover:scale-x-150 transition-transform" />
                    <h3 className="text-3xl font-black mb-3 leading-tight">{sport.title}</h3>
                    <p className="text-white/90 leading-relaxed font-medium text-sm md:text-base translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">{sport.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Wellness Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <h2 className="text-4xl font-black text-center mb-16 tracking-tight">¿Cómo podemos ayudarte?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {helpSections.map((section, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border-[6px] border-[#ffcc00] mb-8 relative">
                  <img src={section.image} alt={section.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-wide border-b-4 border-gray-200 pb-4 group-hover:border-[#ffcc00] transition-colors w-full">{section.title}</h3>
                <p className="text-gray-600 leading-relaxed font-medium mt-2">{section.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
