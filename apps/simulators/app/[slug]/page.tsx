import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getLab, labs } from '../../lib/catalog';
import { Workbench } from '../../components/Workbench';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return labs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lab = getLab((await params).slug);
  return lab ? { title: lab.title, description: lab.summary } : {};
}

export default async function ExperimentPage({ params }: Props) {
  const lab = getLab((await params).slug);
  if (!lab) notFound();
  const index = labs.indexOf(lab);
  const next = labs[(index + 1) % labs.length];
  return (
    <div className="wrap experiment">
      <nav className="breadcrumb" aria-label="Ruta de navegación">
        <Link href="/"><ArrowLeft size={16} /> Todas las prácticas</Link>
        <span>{lab.area}</span>
      </nav>
      <header className="experiment-head"><h1>{lab.title}</h1><p>{lab.summary}</p></header>
      <Workbench key={lab.slug} lab={lab} model={index} />
      <nav className="experiment-next" aria-label="Siguiente práctica">
        <Link href={'/' + next.slug + '/'}>{next.title} <ArrowRight size={18} /></Link>
      </nav>
    </div>
  );
}
