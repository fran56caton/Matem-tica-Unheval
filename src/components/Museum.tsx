import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Maximize2, X, ChevronRight, ChevronLeft } from 'lucide-react';

const collection = [
  {
    src: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/642187972_122094381765213890_7584683235290998440_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_ohc=WznVFcfCbPkQ7kNvwHkU7xQ&_nc_oc=AdrcyRBKgpjLl2HHs3mAptC4WLkg9h7mt4CZOpDEWTpPZdvdlXii1aOfbljCQFsOr-CDN-G-igzc5IhjXRHGgx4_&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=V2JoA_nOojaxJ0eZ7h-VTA&_nc_ss=7b2a8&oh=00_AQDCV7Mxcm3CVIMUlOHSlmAl9X5F6UF7h8e31DmF_-1Bag&oe=6A4E551E",
    year: "2024",
    title: "Momentos Institucionales",
    description: "Capturando la esencia de nuestra comunidad educativa en eventos significativos."
  },
  {
    src: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/643308681_122094383145213890_1482411756218236647_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=110&ccb=1-7&_nc_sid=127cfc&_nc_ohc=rIbXplwCQQgQ7kNvwE-Tpz5&_nc_oc=AdpwFPKF8sc9_V6GNBZnpWk4e_8PDlRTkG6qEAmXYS9TPLkbHC_gJcjN820CJuJ51pQCEeV0mmMlSug5yAwTgXSV&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=KRpF1p9b03FDV0RdRn1NoA&_nc_ss=7b2a8&oh=00_AQDMC4VFg-RV3L3yl_Fs1Tkd6x8XORHUgLQxXsah2LqcCw&oe=6A4E30F7",
    year: "2024",
    title: "Encuentro Académico",
    description: "Espacios de diálogo e intercambio de conocimientos entre estudiantes y docentes."
  },
  {
    src: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/642093946_122094388695213890_4612368791674820301_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=pjWhYH19UV0Q7kNvwGUytaf&_nc_oc=Adqk0XKBwf2U9hgsBZDDG2N1po5jF9zc30ZrvxvqZWFc9VnEADZrUf5vrEO3wEJoFU-5IWxm_uqvjx7-sLA7TPkE&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=l115729eEf4Zq1X42aRWmA&_nc_ss=7b2a8&oh=00_AQBNrJnJc1w5d1Yvqy-i7jLiRlX9agdXrIB4R9vT6FW04w&oe=6A4E4822",
    year: "2024",
    title: "Vida Universitaria",
    description: "Fomentando el desarrollo integral de los estudiantes dentro de nuestra institución."
  },
  {
    src: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/642477029_122094390831213890_7764929830696752002_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1536&ctp=s2048x1536&_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_ohc=MsF-LBggHY4Q7kNvwEpnv2c&_nc_oc=Adrv2RuYf8Y3jUuWsOv-gKB6lR_jF9SDnaR5XJ2oN47ZjBTWb5PYut833x9uDh5_Yqlxm7WScC0vvw9G104UCxil&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=Iqw-orVs7agpTviuBXwIvg&_nc_ss=7b2a8&oh=00_AQCG-OxJm4AqE0krrWpmYdrqsebB9B5IFH_Y-JdWsKj4SQ&oe=6A4E44B1",
    year: "2024",
    title: "Laboratorios de Innovación",
    description: "Nuestros estudiantes explorando nuevas fronteras en laboratorios de última generación."
  },
  {
    src: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/643947831_122094395553213890_7638353365667659711_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1152&ctp=s2048x1152&_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=1jHx7fxT1PoQ7kNvwF5uo-_&_nc_oc=AdpHs4cuGd5WppX-0kkafJOTXMq1LR6Nhq0EGcITLVQSKsOBQAKXnXHtX4MHUwrrpDFihUGnFKfEKcpz-F9v9Lry&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=aZoPsEm4i8ugWMLBw1DDgw&_nc_ss=7b2a8&oh=00_AQDI5SslbhFecejBhDl52WLr2MxksUnmHDW0jbm3mEVTLA&oe=6A4E3ED8",
    year: "2024",
    title: "Comunidad Educativa",
    description: "Trabajo en equipo y colaboración en cada rincón del campus universitario."
  },
  {
    src: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/643446637_122094396891213890_4058565519715495497_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1152&ctp=s2048x1152&_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_ohc=_b7zvL_IVgsQ7kNvwH3DIWA&_nc_oc=AdoGFN0tW_nBkVHRXOkDNafZJhDbWE09ucEb-g5F8nc7GHxtFC5nemgDmPpiQ0fXK1WQZQlpmsGFQfwkncA3pvO7&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=hg5NsN6PcT7bq-uCdbHMKQ&_nc_ss=7b2a8&oh=00_AQDJySsbHWX4grChSVuw2iuAwGjCTuPII4AvtktDFlki9Q&oe=6A4E5CC8",
    year: "2024",
    title: "Ceremonias y Reconocimientos",
    description: "Celebrando los logros y el esfuerzo de nuestra comunidad académica."
  },
  {
    src: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/645513543_122094400095213890_3619872442636968645_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1152&ctp=s2048x1152&_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=Vx7C-65AEckQ7kNvwExeh3H&_nc_oc=AdrZlvEOL3hKnTj0GpgM3v00R79VEJOXo6KayxEQkXr4oC5h5XoBk3Y2-cAceKXAyUZeaHfmElyeA1-8Gt1K811k&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=nvo6dqtvRIHpL6f38FoQmg&_nc_ss=7b2a8&oh=00_AQDlLygy7ybWi3YKR5kouyDXGfhddP34Os6ykC-Co2KTQQ&oe=6A4E4D73",
    year: "2024",
    title: "Innovación y Desarrollo",
    description: "Proyectos que marcan la diferencia y preparan a los líderes del mañana."
  },
  {
    src: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/641442091_122094406317213890_538908348822041625_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1152&ctp=s2048x1152&_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=1nr1WpqTQZMQ7kNvwEuwKkv&_nc_oc=AdpI1645QlxbkJViJFcRA8uDKfNzyy4oFUvV4kzgj869qcYvfAF3VQq5243FDjkqYTEmcDI2EgGdbloOqIicS198&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=WH_BakN4iAADYp61PFtdJA&_nc_ss=7b2a8&oh=00_AQCicd8Fg1sld4JrFuC2Sa9UXlKc0oVELROP1HNfvzaFwg&oe=6A4E4CFF",
    year: "2024",
    title: "Excelencia Académica",
    description: "Comprometidos con la formación integral y la investigación de vanguardia."
  },
  {
    src: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/644350532_122094415875213890_3756925629119702587_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1152&ctp=s2048x1152&_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=uoGFoaPyDQ4Q7kNvwENFISt&_nc_oc=Ado6B6jj2c6p90MSBa2ViO63inLs_hVDF739b5jROrbJxwxjsZWqgP3ltbPd2jVtlErd_C8X9SKIx3DvTtktYgZt&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=yrMBuGQ-j1CW-rURwpVKHg&_nc_ss=7b2a8&oh=00_AQDhU7BTQ55PdYTWFb9sqPVprjpgBxE2XMoYdJ_lNSS1yA&oe=6A4E2EED",
    year: "2024",
    title: "Prácticas de Campo",
    description: "Llevando el conocimiento teórico a la práctica en entornos reales."
  },
  {
    src: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/645142991_122094420045213890_1628170307229822968_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1152&ctp=s2048x1152&_nc_cat=105&ccb=1-7&_nc_sid=127cfc&_nc_ohc=vI1WCxvAg84Q7kNvwEwJrpk&_nc_oc=AdoL9znz85O0z3wDVUTgB9cJCaPLzEYbSHwE6fFrpKJf3vf8JLLM6MwRYHdqP_2htGtjBHgjxwiX6TEdiJyRJQwI&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=tPxqOV2xrzhQt6PqrfNXsg&_nc_ss=7b2a8&oh=00_AQA9LCKvvJLnLowTEUtRy2k3fXikE1Y_0wfHmkSWJ9FjDw&oe=6A4E5AF9",
    year: "2024",
    title: "Instalaciones Modernas",
    description: "Espacios diseñados para potenciar el aprendizaje y la creatividad."
  },
  {
    src: "https://scontent-lim1-1.xx.fbcdn.net/v/t39.30808-6/642894033_122094431073213890_3600068506294312501_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1152&ctp=s2048x1152&_nc_cat=104&ccb=1-7&_nc_sid=127cfc&_nc_ohc=N6Yq79j_4WcQ7kNvwH_5017&_nc_oc=Adp3m18F58zUqfD_X4kP-7t1953n3Z7Z15MvP3Dk889rG19wM9v9wL1-4v19409u91Y3f0Uv&_nc_zt=23&_nc_ht=scontent-lim1-1.xx&_nc_gid=A0eR26bT5Wc&_nc_ss=7b2a8&oh=00_AQBk3x9y9b31d_8Q9J&oe=6A4E2F1F",
    year: "2024",
    title: "Historia y Tradición",
    description: "Una retrospectiva de los momentos que han marcado nuestra institución."
  }
];

export function Museum() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % collection.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? collection.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (isFullscreen) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [isFullscreen]);

  return (
    <div className="bg-[#111] min-h-screen pt-20">
      
      {/* Museum Intro Header */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 text-center border-b border-white/10">
        <span className="text-gray-400 tracking-[0.3em] text-sm uppercase mb-4 block">Colección Permanente</span>
        <h1 className="text-4xl md:text-6xl font-serif text-white font-medium mb-6">Museo Histórico</h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
          Descubre los instrumentos y artefactos que han forjado nuestra historia académica. Una colección curada de herramientas científicas que revolucionaron nuestra comprensión del mundo.
        </p>
      </div>

      {/* Main Exhibition Gallery */}
      <section className="relative overflow-hidden">
        <div className="relative w-full h-[70vh] md:h-[80vh] bg-black">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img 
                src={collection[currentIndex].src} 
                alt={collection[currentIndex].title} 
                className="w-full h-full object-contain md:object-cover opacity-80"
              />
              {/* Cinematic gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute inset-0 p-8 md:p-16 lg:px-24 flex flex-col justify-end max-w-7xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="max-w-2xl"
                >
                  <span className="text-amber-500/90 text-sm font-mono tracking-widest uppercase mb-3 block border-l-2 border-amber-500 pl-3">
                    Año {collection[currentIndex].year}
                  </span>
                  <h3 className="text-4xl md:text-6xl font-serif font-medium tracking-tight text-white mb-6 leading-tight">
                    {collection[currentIndex].title}
                  </h3>
                  <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                    {collection[currentIndex].description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute inset-y-0 left-4 md:left-8 flex items-center z-20">
            <button onClick={prevSlide} className="w-12 h-12 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all backdrop-blur-md">
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="absolute inset-y-0 right-4 md:right-8 flex items-center z-20">
            <button onClick={nextSlide} className="w-12 h-12 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all backdrop-blur-md">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="absolute top-6 right-6 md:right-12 flex gap-2 z-20">
            <button 
              onClick={() => setIsFullscreen(true)}
              className="w-12 h-12 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-white/10 transition-all backdrop-blur-md"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>
          
          {/* Progress Indicators */}
          <div className="absolute bottom-8 right-8 md:right-12 flex gap-3 z-20">
            {collection.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  currentIndex === idx ? "w-12 bg-amber-500" : "w-4 bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Grid Thumbnail View */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24">
        <h2 className="text-2xl font-serif text-white mb-8 border-b border-white/10 pb-4">Catálogo de Artefactos</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {collection.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => setCurrentIndex(idx)}
              className={`cursor-pointer group relative aspect-square overflow-hidden rounded-md border transition-all duration-300 ${currentIndex === idx ? 'border-amber-500' : 'border-white/10 hover:border-white/30'}`}
            >
              <img src={item.src} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                <span className="text-white text-sm font-medium leading-tight">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-4"
          >
            <button 
              onClick={() => setIsFullscreen(false)}
              className="absolute top-8 right-8 text-white/50 hover:text-white p-2 z-50 transition-colors"
            >
              <X className="w-10 h-10" />
            </button>
            <img src={collection[currentIndex].src} alt={collection[currentIndex].title} className="max-w-full max-h-[90vh] object-contain" />
            <div className="absolute bottom-8 left-8 right-8 text-center">
              <h3 className="text-white text-2xl font-serif">{collection[currentIndex].title}</h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
