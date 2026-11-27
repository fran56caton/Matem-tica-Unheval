import { Facebook, Twitter, Instagram, Linkedin, Youtube, ChevronRight } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-gray-200 py-16 px-6 lg:px-8 bg-[#fafafa] text-gray-700">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-12 lg:gap-24 mb-16">
        
        {/* Left Section - Social & Call to Action */}
        <div className="lg:w-1/3 flex flex-col">
          <h3 className="text-[#bf5700] font-bold text-lg mb-6">Conecta con EPMF</h3>
          
          <div className="flex gap-4 mb-12">
            <a href="https://www.facebook.com/profile.php?id=61586416705231" aria-label="Facebook de Matemática y Física" className="w-10 h-10 rounded bg-gray-500 text-white flex items-center justify-center hover:bg-blue-600 transition-colors">
              <Facebook className="w-5 h-5 fill-current" />
            </a>
            <a href="#" className="w-10 h-10 rounded bg-gray-500 text-white flex items-center justify-center hover:bg-black transition-colors">
              <Twitter className="w-5 h-5 fill-current" />
            </a>
            <a href="#" className="w-10 h-10 rounded bg-gray-500 text-white flex items-center justify-center hover:bg-pink-600 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded bg-gray-500 text-white flex items-center justify-center hover:bg-blue-700 transition-colors">
              <Linkedin className="w-5 h-5 fill-current" />
            </a>
            <a href="#" className="w-10 h-10 rounded bg-gray-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>

          <div id="admision">
            <h2 className="text-3xl font-display font-black text-[#bf5700] uppercase tracking-wide mb-4">
              Admisión
            </h2>
            <p className="mb-4 text-sm leading-relaxed">Consulta las fechas, modalidades y requisitos de ingreso en los documentos oficiales de la UNHEVAL.</p>
            <a href="https://www.gob.pe/institucion/unheval/normas-legales/7971415-1524-2026-unheval" className="inline-flex items-center gap-2 bg-[#994600] text-white px-5 py-3 font-bold hover:bg-[#783700] transition-colors rounded-sm">
              Cronograma de admisión 2027 <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a href="https://www.gob.pe/institucion/unheval/informes-publicaciones/8295345-reglamento-general-de-admision-pregrado-posgrado-y-segundas-especialidades-profesionales-de-la-unheval-v-1" className="mt-4 block text-sm font-bold text-[#783700] underline underline-offset-4">
              Modalidades y requisitos
            </a>
          </div>
        </div>

        {/* Right Section - Links separated by border */}
        <div className="lg:w-2/3 lg:border-l border-gray-300 lg:pl-16 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          <div className="flex flex-col gap-4 text-sm font-medium">
            <a href="#" className="hover:text-blue-600 transition-colors">Contáctanos</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Información de Emergencia</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Políticas y Reportes</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Recursos del Sistema</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Política de Privacidad Web</a>
          </div>
          <div className="flex flex-col gap-4 text-sm font-medium">
            <a href="#" className="hover:text-blue-600 transition-colors">Recursos de Discapacidad</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Oportunidades Laborales</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Políticas del Sitio</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Política de Accesibilidad Digital</a>
          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto text-center border-t border-gray-200 pt-8 text-sm italic text-gray-500">
        <p>© Escuela Profesional de Matemática y Física 2026. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

