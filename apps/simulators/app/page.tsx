import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { labs, groups } from '../lib/catalog';
import { Diagram } from '../components/Diagram';

export default function Gallery() {
  return (
    <>
      <section className="gallery-hero">
        <div className="wrap gallery-opening">
          <div>
            <h1>Laboratorio <em>virtual</em></h1>
            <p>Formula una predicción, cambia las condiciones del experimento y contrasta tu resultado con el modelo matemático.</p>
            <div className="actions">
              <a className="button primary" href="#coleccion">Explorar las prácticas <ArrowDown size={18} /></a>
              <Link className="text-link" href="/trayectoria/">Empezar con una trayectoria <ArrowRight size={17} /></Link>
            </div>
          </div>
          <figure className="gallery-art">
            <svg viewBox="0 0 500 294" role="img" aria-label="Órbitas de referencia alrededor de una estrella, sobre un plano de coordenadas">
              <defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#29425a" /></pattern></defs>
              <rect width="500" height="294" fill="url(#grid)" />
              <path d="M27 147h445M278 21v252" stroke="#627a91" />
              <g transform="rotate(-24 254 147)" fill="none">
                <ellipse cx="254" cy="147" rx="203" ry="103" stroke="#3d6380" />
                <ellipse cx="246" cy="147" rx="158" ry="78" stroke="#83afc3" strokeDasharray="4 6" />
                <ellipse cx="236" cy="147" rx="107" ry="64" stroke="#f6c282" strokeWidth="2.5" />
                <circle cx="331" cy="117" r="8" fill="#f6c282" />
              </g>
              <circle cx="278" cy="147" r="15" fill="#f6c282" />
              <circle cx="278" cy="147" r="23" stroke="#f6c282" fill="none" opacity=".4" />
              <path d="m331 82 31-34h63" stroke="#e8f2f8" fill="none" />
              <text x="356" y="39">Velocidad orbital</text>
              <path d="M278 171v49h-68" stroke="#e8f2f8" fill="none" />
              <text x="110" y="224">Centro de fuerza</text>
            </svg>
            <figcaption>Gravitación · plano orbital</figcaption>
          </figure>
        </div>
      </section>
      <section className="wrap collection" id="coleccion" aria-labelledby="coleccion-title">
        <header className="section-head"><h2 id="coleccion-title">10 prácticas experimentales</h2>
          <p>Simula con C++ y WebAssembly, compara corridas y descarga tus datos. Cada práctica incluye una pregunta que puedes evaluar y documentar.</p>
        </header>
        <nav className="topic-links" aria-label="Áreas del laboratorio">
          {groups.map((group, index) => <a href={'#area-' + index} key={group}>{group} <ArrowDown size={14} /></a>)}
        </nav>
        {groups.map((group, index) => <section id={'area-' + index} className="topic" key={group}>
          <h3>{group}</h3>
          <div className="practice-list">
            {labs.filter((lab) => lab.area === group).map((lab) => <Link className="practice-tile" href={'/' + lab.slug + '/'} key={lab.slug}>
              <div className="tile-visual"><Diagram slug={lab.slug} /></div>
              <div className="tile-copy"><h4>{lab.title}</h4><p>{lab.summary}</p><span>Abrir práctica <ArrowUpRight size={16} /></span></div>
            </Link>)}
          </div>
        </section>)}
      </section>
    </>
  );
}
