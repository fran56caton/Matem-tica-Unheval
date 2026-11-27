import { ArrowRight } from 'lucide-react';
import { museumPath } from './MuseumEntrance';

const events = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
    title: "Feria de Ciencias y Tecnología 2026",
    date: "15 Agosto, 2026",
    category: "Exhibición"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800&auto=format&fit=crop",
    title: "Conferencia: El Futuro de la IA en la Educación",
    date: "22 Setiembre, 2026",
    category: "Conferencia"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop",
    title: "Simposio Anual de Física Cuántica",
    date: "10 Octubre, 2026",
    category: "Simposio"
  }
];

export function Eventos() {
  return (
    <section className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-sans text-gray-900 mb-4 tracking-tight">Eventos</h2>
          <p className="text-gray-600 text-lg md:text-xl font-light">
            Conciertos, conferencias, eventos deportivos y más
          </p>
        </div>

        <div className="mb-16" id="pasacalle-aniversario">
          <div className="relative w-full aspect-video bg-[#00205B] overflow-hidden group">
            <video 
              controls 
              playsInline
              preload="metadata"
              poster="/museo/recorrido/media/aniversario-facultad.webp"
              className="w-full h-full object-cover"
            >
              <source src="/video.mp4" type="video/mp4" />
              Tu navegador no soporta el formato de video.
            </video>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-serif text-gray-900 mb-2">Video Destacado: Pasacalle por el 65 aniversario de la Facultad de Ciencias de la Educación</h3>
            <p className="text-gray-600">Mira el resumen de esta gran celebración y conoce más sobre nuestra comunidad universitaria.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {events.map((event) => (
            <article key={event.id} className="group block">
              <div className="relative overflow-hidden mb-6 bg-gray-200 aspect-[4/3]">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-3">
                  {event.category} <span className="text-gray-300 mx-2">•</span> {event.date}
                </p>
                <h3 className="text-xl md:text-2xl font-serif text-gray-900 group-hover:text-blue-600 transition-colors leading-snug">
                  {event.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-16 flex justify-end">
          <a href={`${museumPath}#campus-actividades`} className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-500 transition-colors group">
            Explorar actividades en el museo
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
