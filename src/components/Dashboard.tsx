import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const cards = [
  { title: "Malla Curricular", href: "/malla-curricular", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800", bannerPosition: "top" },
  { title: "Deportes y Laboratorios", href: "/laboratorios", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800", bannerPosition: "top" },
  { title: "Plana Docente", href: "/plana-docente", image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800", bannerPosition: "top" },
  { title: "Investigación", href: "/investigacion", image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800", bannerPosition: "bottom" },
  { title: "Museo Digital", href: "/museo", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800", bannerPosition: "bottom" },
  { title: "Biblioteca", href: "/biblioteca", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800", bannerPosition: "bottom" },
];

export function Dashboard() {
  return (
    <section id="recursos" className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-[#00205B] font-medium tracking-tight mb-4">Áreas de Desarrollo y Recursos</h2>
          <p className="text-gray-600 max-w-2xl text-lg font-light">Explora nuestras instalaciones, programas y recursos de clase mundial.</p>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {cards.map((card, i) => (
            <Link
              to={card.href}
              key={i}
              className="relative aspect-[3/4] overflow-hidden group cursor-pointer block"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                className="w-full h-full"
              >
                <img 
                  src={card.image} 
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                <div 
                  className={`absolute left-0 right-0 p-6 flex justify-center ${
                    card.bannerPosition === 'top' ? 'top-6' : 'bottom-6'
                  }`}
                >
                  <div className="bg-black text-white w-[85%] text-center py-4 px-6 opacity-95 group-hover:bg-blue-900 transition-colors duration-300">
                    <span className="text-lg md:text-xl font-medium tracking-wide">
                      {card.title}
                    </span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
