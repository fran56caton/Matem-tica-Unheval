import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Hero } from './components/Hero';
import { OpeningVideo } from './components/OpeningVideo';
import { Gallery } from './components/Gallery';
import { Highlights } from './components/Highlights';
import { CampusLife } from './components/CampusLife';
import { Header } from './components/Header';
import { About } from './components/About';
import { Dashboard } from './components/Dashboard';
import { Curriculum } from './components/Curriculum';
import { Research } from './components/Research';
import { Museum } from './components/Museum';
import { MuseumEntrance } from './components/MuseumEntrance';
import { Footer } from './components/Footer';
import { IntranetLogin } from './components/IntranetLogin';
import { Docentes } from './components/Docentes';
import { Eventos } from './components/Eventos';
import { Recuerdos } from './components/Recuerdos';
import { Laboratorios } from './components/Laboratorios';
import { Biblioteca } from './components/Biblioteca';
import { AutoridadesEstudiantiles } from './components/AutoridadesEstudiantiles';
import { PerfilObjetivos } from './components/PerfilObjetivos';

import { Promociones } from './components/Promociones';

function ScrollToHash() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, pathname]);

  return null;
}

function PublicApp() {
  const { hash } = useLocation();
  if (hash === '#recuerdos') return <Navigate to="/museo#recuerdos" replace />;

  return (
    <main className="min-h-screen bg-white text-black overflow-x-hidden selection:bg-blue-500/30 relative">
      
      {/* Floating Social Bar */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] flex flex-col gap-[1px]">
        <a href="https://www.facebook.com/profile.php?id=61586416705231" aria-label="Facebook de Matemática y Física" className="w-10 h-10 bg-[#3b5998] flex items-center justify-center hover:w-12 transition-all duration-300 rounded-l-md group relative">
          <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-[#3b5998] text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-md font-medium">Facebook</span>
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
        </a>
        <a href="#" className="w-10 h-10 bg-black flex items-center justify-center hover:w-12 transition-all duration-300 rounded-l-md group relative">
          <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-black text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-md font-medium">X (Twitter)</span>
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
        </a>
        <a href="#" className="w-10 h-10 bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] flex items-center justify-center hover:w-12 transition-all duration-300 rounded-l-md group relative">
          <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-[#bc1888] text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-md font-medium">Instagram</span>
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
        </a>
        <a href="#" className="w-10 h-10 bg-[#ff0000] flex items-center justify-center hover:w-12 transition-all duration-300 rounded-l-md group relative">
          <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-[#ff0000] text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-md font-medium">YouTube</span>
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" /></svg>
        </a>
      </div>

      <Header />
      <OpeningVideo />
      <Hero />
      <About />
      <CampusLife />
      <Gallery />
      <Eventos />
      <Highlights />
      <Dashboard />
      <Footer />
    </main>
  );
}

function CurriculumPage() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden relative">
      <Header />
      <div className="pt-20">
        <Curriculum />
      </div>
      <Footer />
    </div>
  );
}

function DocentesPage() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden relative">
      <Header />
      <div className="pt-20">
        <Docentes />
      </div>
      <Footer />
    </div>
  );
}

function ResearchPage() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden relative">
      <Header />
      <div className="pt-20">
        <Research />
      </div>
      <Footer />
    </div>
  );
}

function MuseumPage() {
  return (
    <div className="min-h-screen bg-[#101d29] text-black overflow-x-hidden relative">
      <Header />
      <main>
        <MuseumEntrance />
        <Recuerdos />
        <Museum />
      </main>
      <Footer />
    </div>
  );
}

function LaboratoriosPage() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden relative">
      <Header />
      <div className="pt-20">
        <Laboratorios />
      </div>
      <Footer />
    </div>
  );
}

function BibliotecaPage() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden relative">
      <Header />
      <div className="pt-20">
        <Biblioteca />
      </div>
      <Footer />
    </div>
  );
}

function AutoridadesEstudiantilesPage() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden relative">
      <Header />
      <AutoridadesEstudiantiles />
      <Footer />
    </div>
  );
}

function PerfilObjetivosPage() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden relative">
      <Header />
      <PerfilObjetivos />
      <Footer />
    </div>
  );
}

function PromocionesPage() {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden relative">
      <Header />
      <Promociones />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<PublicApp />} />
        <Route path="/malla-curricular" element={<CurriculumPage />} />
        <Route path="/plana-docente" element={<DocentesPage />} />
        <Route path="/investigacion" element={<ResearchPage />} />
        <Route path="/museo" element={<MuseumPage />} />
        <Route path="/laboratorios" element={<LaboratoriosPage />} />
        <Route path="/biblioteca" element={<BibliotecaPage />} />
        <Route path="/autoridades-estudiantiles" element={<AutoridadesEstudiantilesPage />} />
        <Route path="/perfil-objetivos" element={<PerfilObjetivosPage />} />
        <Route path="/promociones" element={<PromocionesPage />} />
        <Route path="/intranet" element={<IntranetLogin />} />
        <Route path="/admin/*" element={<Navigate to="/intranet" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
