import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import './styles.css';

export const metadata: Metadata = {
  title: { default: 'Laboratorio virtual · Matemática y Física UNHEVAL', template: '%s · Laboratorio virtual UNHEVAL' },
  description: 'Prácticas interactivas de mecánica, electricidad, ondas y matemática de la UNHEVAL.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a href="#contenido" className="skip">Saltar al contenido</a>
        <header className="masthead">
          <div className="wrap masthead-inner">
            <Link href="/" className="brand"><FlaskConical aria-hidden="true" size={22} />
              <span><strong>Matemática y Física</strong><small>UNHEVAL · Laboratorio virtual</small></span>
            </Link>
            <a href="/laboratorios" className="back-link">Sitio de la carrera <ArrowUpRight aria-hidden="true" size={15} /></a>
          </div>
        </header>
        <main id="contenido">{children}</main>
        <footer className="site-footer"><div className="wrap">
          <span>Escuela Profesional de Matemática y Física · UNHEVAL</span>
          <a href="/arquitectura/">Arquitectura del proyecto <ArrowUpRight aria-hidden="true" size={15} /></a>
        </div></footer>
      </body>
    </html>
  );
}
