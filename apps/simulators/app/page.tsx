import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { labs, groups } from '../lib/catalog';
import { Diagram } from '../components/Diagram';

export default function Gallery() {
  return (
    <section className="wrap collection" id="coleccion" aria-labelledby="coleccion-title">
      <header className="gallery-head">
        <h1 id="coleccion-title">Simulaciones de Matemática y Física</h1>
        <p>Elige una de las 10 prácticas. Cambia las condiciones, compara resultados y descarga tus mediciones.</p>
      </header>
      <nav className="topic-links" aria-label="Áreas del laboratorio">
        {groups.map((group, index) => <a href={'#area-' + index} key={group}>{group} <ArrowDown size={15} aria-hidden="true" /></a>)}
      </nav>
      {groups.map((group, index) => <section id={'area-' + index} className="topic" key={group}>
        <h2>{group}</h2>
        <div className="practice-list">
          {labs.filter((lab) => lab.area === group).map((lab) => <Link className="practice-tile" href={'/' + lab.slug + '/'} key={lab.slug}>
            <div className="tile-visual"><Diagram slug={lab.slug} /></div>
            <div className="tile-copy"><h3>{lab.title}</h3><p>{lab.summary}</p></div>
            <ArrowRight className="tile-arrow" size={19} aria-hidden="true" />
          </Link>)}
        </div>
      </section>)}
    </section>
  );
}
