import { motion } from 'framer-motion';

export function CampusLife() {
  return (
    <section className="py-24 bg-white border-b border-gray-200">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-4 flex flex-col justify-center">
            <h2 className="text-3xl md:text-5xl font-serif text-[#00205B] font-medium tracking-tight mb-8 leading-tight">
              Fomentando el desarrollo <br className="hidden lg:block"/> integral del estudiante.
            </h2>
            <div className="text-gray-800 text-lg leading-relaxed space-y-6 font-sans font-light">
              <p>
                Nuestra comunidad es un espacio de oportunidades en el corazón de un centro global de innovación. A pocos pasos del vibrante centro de la ciudad, nuestro extenso campus se nutre de <a href="#" className="text-[#990000] hover:underline decoration-2 underline-offset-4 font-normal">talentos audaces</a>, investigadores apasionados y un sinfín de actividades para cada interés.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="relative w-full aspect-video bg-gray-100 overflow-hidden rounded-lg shadow-md group">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/LcdBQ3XUAr0?rel=0&modestbranding=1"
                loading="lazy"
                title="Campus Life Video 1"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="relative w-full aspect-video bg-gray-100 overflow-hidden rounded-lg shadow-md group">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/AolT2p6u23U?rel=0&modestbranding=1"
                loading="lazy"
                title="Campus Life Video 2"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
