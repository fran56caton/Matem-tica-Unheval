import { ArrowUpRight, Download, FileText, Globe } from 'lucide-react';
import { institutionalDocuments, programDocuments, schoolSource } from '../lib/academicDocuments';
import { AcademicSection } from './AcademicSection';

const documentGroups = [
  { id: 'academicos', title: 'Documentos académicos', documents: programDocuments },
  { id: 'institucionales', title: 'Documentos institucionales', documents: institutionalDocuments },
];

export function AcademicDocuments() {
  return (
    <AcademicSection
      title="Documentos"
      description="Consulta el diseño curricular, los procesos académicos y los documentos oficiales de la UNHEVAL."
    >
      <nav aria-label="Categorías de documentos" className="academic__jumps">
        <a href="#academicos">Documentos académicos</a>
        <a href="#institucionales">Documentos institucionales</a>
      </nav>
      {documentGroups.map(({ id, title, documents }) => (
        <section key={id} id={id} className="academic__block" aria-labelledby={`${id}-title`}>
          <h2 id={`${id}-title`}>{title}</h2>
          <ul className="academic__documents">
            {documents.map(({ title, detail, source, file }) => (
              <li key={title} className="academic__document">
                <div className="academic__document-icon" aria-hidden="true">
                  {file ? <FileText size={21} /> : <Globe size={21} />}
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
                <div className="academic__actions">
                  {file ? (
                    <>
                      <a href={file} target="_blank" rel="noreferrer" aria-label={`Ver PDF de ${title}`}>
                        Ver PDF <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                      <a href={file} download aria-label={`Descargar ${title}`}>
                        Descargar <Download size={15} aria-hidden="true" />
                      </a>
                      <a href={source} target="_blank" rel="noreferrer" aria-label={`Fuente oficial de ${title}`}>
                        Fuente oficial <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </>
                  ) : (
                    <a href={source} target="_blank" rel="noreferrer">
                      Abrir portal <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="academic__source">
        <a href={schoolSource} target="_blank" rel="noreferrer">Página oficial de la Escuela <ArrowUpRight size={15} aria-hidden="true" /></a>
      </p>
    </AcademicSection>
  );
}
