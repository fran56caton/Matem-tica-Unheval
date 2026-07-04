import { motion } from 'framer-motion';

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
  }
];

const helpSections = [
  {
    title: "INVOLÚCRATE EN DEPORTES",
    description: "La vida estudiantil tiene cientos de formas de involucrarse a través de clubes, organizaciones, eventos y programas deportivos que coinciden con tus intereses y pasiones.",
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/646526020_122101878627213890_8416953622465299128_n.jpg?stp=dst-jpg_tt6&cstp=mx1280x575&ctp=s1280x575&_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=jrocKBHsZ-IQ7kNvwHjTFqf&_nc_oc=Adrm4qTUQ0-2KTck2BKGxmRCZdhSoEzj0GtsKvEnel6a50oN5M_3yD7ICSLaA7mrF_tgOMeAQqIPOfDTxMa1BVJh&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=SjigosILkFD7ovvouI6gVg&_nc_ss=7b2a8&oh=00_AQAMDHSBmesV-KZVdYY0EFCDIp4IUS4CwTGHpfD2a0in7Q&oe=6A4E348B"
  },
  {
    title: "MANTENTE SANO",
    description: "Los sentimientos de estrés o preocupación pueden ser comunes a medida que experimentas crecimiento y desafíos. Ofrecemos muchos recursos para apoyar tu salud emocional, física y espiritual.",
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/645288690_122101634943213890_5934325580144690217_n.jpg?stp=dst-jpg_tt6&cstp=mx1600x1200&ctp=s1600x1200&_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_ohc=pNXuNI04-NMQ7kNvwFi2n9S&_nc_oc=Adr3GIThEeYoYnSRX9bk-V_tvcfNxzci-m5gRfpPJjd8DVJBKYLMiGoaj7E6ZI7qMsEz5QZ2WVB5MglnQJ9yIYqv&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=Sifi2s-dNSuclGwWIEEAmw&_nc_ss=7b2a8&oh=00_AQC67uOO31VyZujHEmOaCSeFwI0E8hF5ohBZ23wYeO1ifQ&oe=6A4E4E4F"
  },
  {
    title: "ENCUENTRA APOYO",
    description: "Cuando las cosas se pongan difíciles, tenemos las herramientas, la comunidad y el cuidado para ayudar. Explora los diferentes servicios disponibles para los estudiantes, incluyendo herramientas de estudio y apoyo.",
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/646346834_122101878723213890_4963322209749567768_n.jpg?stp=dst-jpg_tt6&cstp=mx1600x719&ctp=s1600x719&_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=-4lCZsINN2gQ7kNvwFK4_iH&_nc_oc=Adp1EDCV7JHQe6WYbNaIHUPCAtIEJHxHCZMkz_EJs1MaQBpuP3AsuyLTE61z08JG9ncs5SNQ3pcgr42D00lAEbR9&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=iiMm9NVAIllRDnRyE9VX8g&_nc_ss=7b2a8&oh=00_AQBjvKeeG4i80pYfdAR24-WLjm7ppfgO_qBDZbGSR5cuFg&oe=6A4E30B8"
  }
];

const sportsAchievements = [
  {
    title: "Primer Puesto en Básquet",
    description: "Nuestra selección se coronó campeona indiscutible en el torneo universitario, demostrando garra, trabajo en equipo y una técnica insuperable en la cancha.",
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/645288690_122101634943213890_5934325580144690217_n.jpg?stp=dst-jpg_tt6&cstp=mx1600x1200&ctp=s1600x1200&_nc_cat=111&ccb=1-7&_nc_sid=127cfc&_nc_ohc=pNXuNI04-NMQ7kNvwFi2n9S&_nc_oc=Adr3GIThEeYoYnSRX9bk-V_tvcfNxzci-m5gRfpPJjd8DVJBKYLMiGoaj7E6ZI7qMsEz5QZ2WVB5MglnQJ9yIYqv&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=Sifi2s-dNSuclGwWIEEAmw&_nc_ss=7b2a8&oh=00_AQC67uOO31VyZujHEmOaCSeFwI0E8hF5ohBZ23wYeO1ifQ&oe=6A4E4E4F",
    color: "from-orange-500 to-red-600"
  },
  {
    title: "Subcampeón en Fútbol",
    description: "El equipo de fútbol alcanzó el subcampeonato en la exigente liga nacional, destacando por su compromiso deportivo, estrategia y pasión.",
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/646526020_122101878627213890_8416953622465299128_n.jpg?stp=dst-jpg_tt6&cstp=mx1280x575&ctp=s1280x575&_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=jrocKBHsZ-IQ7kNvwHjTFqf&_nc_oc=Adrm4qTUQ0-2KTck2BKGxmRCZdhSoEzj0GtsKvEnel6a50oN5M_3yD7ICSLaA7mrF_tgOMeAQqIPOfDTxMa1BVJh&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=IAak5Gga2_pypr_sef9FeQ&_nc_ss=7b2a8&oh=00_AQCIJYAohK9nN4n7YVkc3FWOLwAJLqAHIb5uk-ABAlGXCQ&oe=6A4E348B",
    color: "from-emerald-500 to-green-700"
  },
  {
    title: "Atletismo Destacado",
    description: "Múltiples medallas de oro y plata en diversas disciplinas de atletismo, reflejando la dedicación y el alto rendimiento de nuestros estudiantes atletas.",
    image: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/646346834_122101878723213890_4963322209749567768_n.jpg?stp=dst-jpg_tt6&cstp=mx1600x719&ctp=s1600x719&_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=-4lCZsINN2gQ7kNvwFK4_iH&_nc_oc=Adp1EDCV7JHQe6WYbNaIHUPCAtIEJHxHCZMkz_EJs1MaQBpuP3AsuyLTE61z08JG9ncs5SNQ3pcgr42D00lAEbR9&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=iiMm9NVAIllRDnRyE9VX8g&_nc_ss=7b2a8&oh=00_AQBjvKeeG4i80pYfdAR24-WLjm7ppfgO_qBDZbGSR5cuFg&oe=6A4E30B8",
    color: "from-blue-500 to-[#00205B]"
  }
];

export function Laboratorios() {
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
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <h2 className="text-3xl font-serif text-[#00205B] mb-12 border-b pb-4">Nuestros Laboratorios</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {labs.map((lab, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="aspect-video overflow-hidden">
                <img src={lab.image} alt={lab.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-[#00205B] mb-4">{lab.title}</h3>
                <p className="text-gray-600 leading-relaxed">{lab.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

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
