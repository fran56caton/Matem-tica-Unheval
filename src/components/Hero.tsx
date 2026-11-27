import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { museumMedia } from './MuseumEntrance';

export function Hero() {
  return (
    <section className="school-hero" id="portada" aria-labelledby="school-title">
      <img className="school-hero__image" src={`${museumMedia}congreso.webp`} alt="" decoding="async" />
      <div className="school-hero__content">
        <h1 id="school-title">Matemática<br className="sm:hidden" /> <em>y Física</em></h1>
        <p>Escuela Profesional de la UNHEVAL, Huánuco. Formamos docentes, investigadores y líderes en ciencia, tecnología e innovación.</p>
        <div className="memory-actions">
          <Link className="memory-action memory-action--primary" to="/museo">Visitar el museo <ArrowUpRight aria-hidden="true" size={18} /></Link>
          <a className="memory-action" href="#nosotros">Conócenos <ChevronRight aria-hidden="true" size={18} /></a>
          <a className="memory-action" href="#admision">Admisión <ChevronRight aria-hidden="true" size={18} /></a>
        </div>
      </div>
      <a className="school-hero__credit" href="/museo/recorrido/#pieza=congreso">XI Congreso sobre la Enseñanza de la Matemática · Huancayo</a>
    </section>
  );
}
