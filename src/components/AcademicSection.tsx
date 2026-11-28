import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import './AcademicSection.css';

const academicLinks = [
  { href: '/perfil-objetivos', label: 'Perfiles y objetivos' },
  { href: '/malla-curricular', label: 'Malla curricular' },
  { href: '/documentos', label: 'Documentos' },
];

export function AcademicSection({ title, description, children }: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="academic">
      <header className="academic__hero">
        <div className="academic__container">
          <p className="academic__kicker">Escuela Profesional de Matemática y Física</p>
          <h1>{title}</h1>
          <p className="academic__lede">{description}</p>
        </div>
      </header>
      <div className="academic__navigation">
        <nav className="academic__container" aria-label="Sección académica">
          {academicLinks.map(({ href, label }) => <NavLink key={href} to={href}>{label}</NavLink>)}
        </nav>
      </div>
      <div className="academic__container academic__body">{children}</div>
    </main>
  );
}
