import { motion } from 'framer-motion';

const books = [
  {
    title: "Principia Mathematica",
    author: "Isaac Newton",
    category: "Física",
    cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400",
    description: "Obra fundamental donde Newton establece los fundamentos de la mecánica clásica."
  },
  {
    title: "El Origen de las Especies",
    author: "Charles Darwin",
    category: "Biología",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400",
    description: "La obra que introdujo la teoría científica de que las poblaciones evolucionan durante el transcurso de las generaciones mediante un proceso de selección natural."
  },
  {
    title: "Breve Historia del Tiempo",
    author: "Stephen Hawking",
    category: "Astronomía",
    cover: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400",
    description: "Un libro de divulgación científica sobre cosmología que intenta explicar la estructura, origen, desarrollo y el destino final del Universo."
  },
  {
    title: "El Gen Egoísta",
    author: "Richard Dawkins",
    category: "Genética",
    cover: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=400",
    description: "Una obra controvertida que popularizó la visión evolutiva enfocada en los genes, e introdujo los términos meme y memética."
  }
];

const collections = [
  { name: "Ciencias Básicas", count: "12,450 volúmenes" },
  { name: "Ingeniería y Tecnología", count: "8,320 volúmenes" },
  { name: "Humanidades y Arte", count: "5,100 volúmenes" },
  { name: "Revistas Científicas", count: "1,200 suscripciones" },
  { name: "Tesis y Publicaciones", count: "3,400 documentos" },
  { name: "Colección Histórica", count: "850 manuscritos" },
];

export function Biblioteca() {
  return (
    <div className="bg-[#f8f9fa] min-h-screen pb-20">
      {/* Header */}
      <div className="relative bg-[#00205B] text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2000" 
            alt="Library background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#00205B] to-transparent"></div>
        </div>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-6xl font-serif mb-6 font-medium"
          >
            Biblioteca Central
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl max-w-2xl font-light text-gray-200"
          >
            Un vasto repositorio de conocimiento al servicio de la investigación, el aprendizaje y el descubrimiento.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-10 flex max-w-xl"
          >
            <input 
              type="text" 
              placeholder="Buscar libros, revistas, artículos..." 
              className="flex-1 py-4 px-6 rounded-l-md text-black focus:outline-none"
            />
            <button className="bg-[#990000] text-white px-8 py-4 rounded-r-md font-bold uppercase tracking-wider hover:bg-red-800 transition-colors">
              Buscar
            </button>
          </motion.div>
        </div>
      </div>

      {/* Featured Books */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div className="flex justify-between items-end mb-12 border-b border-gray-200 pb-6">
          <div>
            <h2 className="text-3xl font-serif text-[#00205B] font-medium tracking-tight">Nuevas Adquisiciones</h2>
            <p className="text-gray-500 mt-2">Los títulos más recientes añadidos a nuestra colección.</p>
          </div>
          <button className="hidden md:block text-[#990000] font-bold text-sm tracking-widest uppercase hover:text-red-800 transition-colors">
            Ver catálogo completo
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {books.map((book, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-xl transition-all group cursor-pointer border border-gray-100 flex flex-col"
            >
              <div className="aspect-[3/4] mb-6 overflow-hidden rounded shadow-sm relative">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-2 right-2 bg-black/70 text-white text-[10px] uppercase tracking-wider px-2 py-1 rounded backdrop-blur-sm">
                  {book.category}
                </div>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#00205B] leading-tight mb-2 group-hover:text-blue-800 transition-colors">{book.title}</h3>
              <p className="text-sm font-medium text-gray-500 mb-4">{book.author}</p>
              <p className="text-sm text-gray-600 line-clamp-3 mt-auto">{book.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Collections Directory */}
      <div className="bg-white py-20 border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-serif text-[#00205B] mb-12 text-center">Colecciones Principales</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((col, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 border border-gray-200 rounded-lg flex justify-between items-center hover:border-[#00205B] hover:bg-blue-50 transition-colors cursor-pointer group"
              >
                <span className="font-medium text-[#00205B] group-hover:font-bold">{col.name}</span>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full group-hover:bg-blue-100 group-hover:text-blue-800">{col.count}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
