import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { Highlights } from './components/Highlights';
import { CampusLife } from './components/CampusLife';
import { Header } from './components/Header';
import { About } from './components/About';
import { Dashboard } from './components/Dashboard';
import { Curriculum } from './components/Curriculum';
import { AcademicDocuments } from './components/AcademicDocuments';
import { Research } from './components/Research';
import { Museum } from './components/Museum';
import { MuseumEntrance } from './components/MuseumEntrance';
import { MuseumHighlights } from './components/MuseumHighlights';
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
      
      <Header />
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

function AcademicPage({ page: Page }: { page: typeof Curriculum }) {
  return (
    <div className="min-h-screen bg-white text-black overflow-x-clip relative">
      <Header sticky />
      <Page />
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
        <MuseumHighlights />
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
        <Route path="/malla-curricular" element={<AcademicPage page={Curriculum} />} />
        <Route path="/documentos" element={<AcademicPage page={AcademicDocuments} />} />
        <Route path="/plana-docente" element={<DocentesPage />} />
        <Route path="/investigacion" element={<ResearchPage />} />
        <Route path="/museo" element={<MuseumPage />} />
        <Route path="/laboratorios" element={<LaboratoriosPage />} />
        <Route path="/biblioteca" element={<BibliotecaPage />} />
        <Route path="/autoridades-estudiantiles" element={<AutoridadesEstudiantilesPage />} />
        <Route path="/perfil-objetivos" element={<AcademicPage page={PerfilObjetivos} />} />
        <Route path="/promociones" element={<PromocionesPage />} />
        <Route path="/intranet" element={<IntranetLogin />} />
        <Route path="/admin/*" element={<Navigate to="/intranet" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
