import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Infinity as InfinityIcon, ChevronDown, Search, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link, useLocation } from 'react-router-dom';

export function Header({ sticky = false }: { sticky?: boolean } = {}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    if (isHomePage) return;
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  const navLinks = [
    { 
      name: 'ACADEMIA', 
      href: '/#nosotros',
      items: [
        { label: 'Pregrado', href: '/malla-curricular' },
        { label: 'Posgrado', href: '/#recursos' },
        { label: 'Malla Curricular', href: '/malla-curricular' },
        { label: 'Perfiles y Objetivos', href: '/perfil-objetivos' },
        { label: 'Documentos', href: '/documentos' }
      ] 
    },
    { 
      name: 'ADMISIÓN', 
      href: '/#admision', 
      items: [
        { label: 'Modalidades', href: '/#admision' }, 
        { label: 'Requisitos', href: '/#admision' }, 
        { label: 'Cronograma', href: '/#admision' }
      ] 
    },
    { 
      name: 'INVESTIGACIÓN', 
      href: '/investigacion', 
      items: [
        { label: 'Líneas', href: '/investigacion' }, 
        { label: 'Publicaciones', href: '/investigacion' }, 
        { label: 'Proyectos', href: '/investigacion' }
      ] 
    },
    { 
      name: 'VIDA ESTUDIANTIL', 
      href: '/laboratorios', 
      items: [
        { label: 'Laboratorios y Deportes', href: '/laboratorios' }, 
        { label: 'Biblioteca', href: '/biblioteca' }, 
        { label: 'Museo Digital', href: '/museo' },
        { label: 'Recuerdos y danzas', href: '/museo#recuerdos' },
        { label: 'Autoridades Estudiantiles', href: '/autoridades-estudiantiles' },
        { label: 'Promociones', href: '/promociones' }
      ] 
    },
    { 
      name: 'NOSOTROS', 
      href: '/plana-docente', 
      items: [
        { label: 'Plana Docente', href: '/plana-docente' }, 
        { label: 'Historia', href: '/#nosotros' }, 
        { label: 'Misión y Visión', href: '/#nosotros' },
        { label: 'Perfil y Objetivos', href: '/perfil-objetivos' }
      ] 
    },
  ];

  return (
    <>
      <header
        className={cn(
          'w-full z-50 transition-all duration-300',
          isHomePage ? 'absolute inset-x-0 top-0 school-home-header' : sticky ? 'sticky top-0' : 'fixed top-0',
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' : isHomePage ? 'border-b border-white/20' : 'bg-[#101d29] border-b border-white/20'
        )}
      >
        <div className="max-w-[1600px] mx-auto">
          {/* Top Row */}
          <div className="px-6 lg:px-12 py-2 flex items-center justify-between">
            <div className="flex items-center gap-6">
              {!isHomePage && (
                <Link
                  to="/"
                  className={cn(
                    "hidden sm:flex items-center gap-2 text-sm font-bold tracking-wider transition-colors mr-2",
                    isScrolled ? "text-gray-900 hover:text-[#990000]" : "text-white hover:text-gray-300"
                  )}
                >
                  <ArrowLeft className="w-5 h-5" />
                  VOLVER
                </Link>
              )}
              {/* Logo area */}
              <Link to="/" className="flex items-center gap-4 group">
                <div className="flex-shrink-0">
                  <img 
                    src="https://webs.unheval.edu.pe/public/uploads/archivos/generico/147/0_147_1760999511_0.png" 
                    alt="Logo Matemática y Física" 
                    className={cn(
                      "w-auto group-hover:scale-105 transition-transform object-contain",
                      !isScrolled || sticky ? "h-12 md:h-16" : "h-12",
                      isScrolled ? "drop-shadow-sm" : "drop-shadow-[0_0_12px_rgba(255,255,255,0.6)]"
                    )}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </Link>
            </div>

            {/* Top Right Actions */}
            <div className={cn(
              "hidden md:flex items-center gap-8 text-sm font-bold tracking-wider transition-colors",
              isScrolled ? "text-gray-900" : "text-white"
            )}>
              <a aria-label="Buscar en el archivo del museo" href="/museo/recorrido/#archivo" className={cn("transition-colors", isScrolled ? "hover:text-blue-700" : "hover:text-gray-300")}>
                <Search className="w-5 h-5" />
              </a>
              <Link to="/museo" className="transition-colors hover:underline underline-offset-4">MUSEO DIGITAL</Link>
              <Link to="/#recursos" className="transition-colors hover:underline underline-offset-4">RECURSOS</Link>

              <Link 
                to="/intranet"
                className="bg-[#990000] text-white px-8 py-3 hover:bg-[#7a0000] transition-colors uppercase tracking-widest ml-2 text-sm font-bold"
              >
                INTRANET
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className={cn("md:hidden", isScrolled ? "text-gray-900" : "text-white")}
              aria-label="Abrir menú"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-8 h-8" />
            </button>
          </div>

          {/* Bottom Row - Desktop Navigation */}
          <div className={cn(
            "hidden md:flex items-center justify-center border-t py-1.5 relative",
            isScrolled ? "border-gray-200" : "border-white/20"
          )}>
            <nav className="flex items-center flex-wrap justify-center gap-x-6 gap-y-1 px-4">
              {navLinks.map((link, index) => (
                <div key={link.name} className="flex items-center">
                  <div 
                    className="relative group"
                    onMouseEnter={() => setActiveDropdown(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                    onFocus={() => setActiveDropdown(link.name)}
                    onBlur={event => {
                      if (!event.currentTarget.contains(event.relatedTarget)) setActiveDropdown(null);
                    }}
                  >
                    <Link
                      to={link.href}
                      className={cn(
                        "flex items-center gap-2 text-[13px] font-bold tracking-widest transition-colors py-2 uppercase",
                        isScrolled ? "text-gray-900 hover:text-blue-700" : "text-white hover:text-gray-300"
                      )}
                    >
                      {link.name}
                      <ChevronDown className={cn(
                        "w-4 h-4 transition-transform duration-300",
                        activeDropdown === link.name ? "rotate-180" : ""
                      )} />
                    </Link>

                    <AnimatePresence>
                      {activeDropdown === link.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 pt-2 w-56 z-50"
                        >
                          <div className={cn(
                            "shadow-2xl border-t-2 border-[#990000]",
                            isScrolled ? "bg-white" : "bg-[#1a1a1a]"
                          )}>
                            {link.items.map((item) => (
                              <Link
                                key={item.label}
                                to={item.href}
                                className={cn(
                                  "block px-6 py-3 text-xs transition-colors border-b last:border-b-0 uppercase tracking-widest font-semibold",
                                  isScrolled 
                                    ? "text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-gray-100" 
                                    : "text-gray-300 hover:text-white hover:bg-white/10 border-white/10"
                                )}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  {index < navLinks.length - 1 && (
                    <span className={cn(
                      "ml-6 text-sm font-light",
                      isScrolled ? "text-gray-300" : "text-white/40"
                    )}>/</span>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            className="fixed inset-0 z-[100] bg-black/95 flex flex-col pt-24 px-6 overflow-y-auto"
          >
            <button
              className="absolute top-8 right-8 text-white p-2"
              aria-label="Cerrar menú"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <nav className="flex flex-col gap-8 pb-20">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col gap-4"
                >
                  <Link 
                    to={link.href} 
                    className="text-2xl font-serif font-medium text-white hover:text-[#990000] transition-colors uppercase tracking-tight"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                  <div className="flex flex-col gap-3 pl-4 border-l border-white/20">
                    {link.items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-sm tracking-wider text-gray-400 hover:text-white uppercase font-semibold"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
              >
                <Link 
                  to="/intranet"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-block bg-[#990000] text-white px-8 py-4 font-bold uppercase tracking-widest text-sm"
                >
                  INTRANET
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
