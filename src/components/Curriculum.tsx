import { useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { curriculumPdf } from '../lib/academicDocuments';
import { curriculum2024 } from '../lib/curriculum2024';
import { AcademicSection } from './AcademicSection';

function CourseList({ courses }: { courses: (typeof curriculum2024)[number]['required'] }) {
  return (
    <ul className="academic__courses">
      {courses.map(({ code, title, area, credits, prerequisite }) => (
        <li key={code} className="academic__course">
          <span className="academic__code">{code}</span>
          <div>
            <h4>{title}</h4>
            <p>{area}{prerequisite && <span> · Requisito {prerequisite}</span>}</p>
          </div>
          <span className="academic__credits">{credits} <span>créditos</span></span>
        </li>
      ))}
    </ul>
  );
}

export function Curriculum() {
  const [cycleIndex, setCycleIndex] = useState(0);
  const cycle = curriculum2024[cycleIndex];
  const credits = cycle.required.reduce((sum, course) => sum + course.credits, cycle.electives?.[0]?.credits ?? 0);

  return (
    <AcademicSection
      title="Malla curricular"
      description="Explora los ciclos I al V del Diseño Curricular 2024, con los créditos y requisitos de cada asignatura."
    >
      <div className="academic__cycles" role="group" aria-label="Seleccionar ciclo">
        {curriculum2024.map(({ label }, index) => (
          <button type="button" key={label} aria-pressed={index === cycleIndex} aria-controls="courses"
            onClick={() => setCycleIndex(index)}>
            Ciclo <span>{label}</span>
          </button>
        ))}
      </div>
      <section id="courses" className="academic__block" aria-labelledby="cycle-title">
        <div className="academic__cycle-heading" aria-live="polite" aria-atomic="true">
          <div>
            <p className="academic__kicker">{cycle.year}</p>
            <h2 id="cycle-title">Ciclo {cycle.label}</h2>
          </div>
          <p><strong>{credits}</strong> créditos del ciclo</p>
        </div>
        <h3 className="academic__subheading">Cursos obligatorios</h3>
        <CourseList courses={cycle.required} />
        {cycle.electives && (
          <div className="academic__electives">
            <h3 className="academic__subheading">Opciones de curso electivo</h3>
            <p>Elige una de las dos opciones. Cada una aporta {cycle.electives[0].credits} créditos.</p>
            <CourseList courses={cycle.electives} />
          </div>
        )}
      </section>
      <aside className="academic__resource">
        <div>
          <h2>Diseño Curricular 2024</h2>
          <p>El documento oficial incluye los diez ciclos y las sumillas de los cursos.</p>
        </div>
        <div className="academic__actions">
          <a href={curriculumPdf + '#page=44'} target="_blank" rel="noreferrer">Ver plan completo <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a href={curriculumPdf} download>Descargar PDF <Download size={15} aria-hidden="true" /></a>
        </div>
      </aside>
    </AcademicSection>
  );
}
