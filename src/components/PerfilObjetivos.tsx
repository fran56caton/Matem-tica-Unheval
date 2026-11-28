import { ArrowUpRight } from 'lucide-react';
import { schoolSource } from '../lib/academicDocuments';
import { AcademicSection } from './AcademicSection';

const ingresoData = [
  "Propicia la vida en democracia a partir del reconocimiento de sus derechos y deberes y de la comprensión de los procesos históricos y sociales de nuestro país y del mundo.",
  "Indaga y comprende el mundo natural y artificial utilizando conocimientos científicos en diálogo con saberes locales para mejorar la calidad de vida y cuidando la naturaleza.",
  "Gestiona proyectos de emprendimiento económico o social de manera ética, que le permiten articularse con el mundo del trabajo y con el desarrollo social, económico y ambiental del entorno.",
  "Se reconoce como persona valiosa y se identifica con su cultura en diferentes contextos.",
  "Se comunica en su lengua materna, en castellano como segunda lengua y en inglés como lengua extranjera de manera asertiva y responsable para interactuar con otras personas en diversos contextos y con distintos propósitos.",
  "Interpreta la realidad y toma decisiones a partir de conocimientos matemáticos que aporten a su contexto.",
  "Desarrolla procesos autónomos de aprendizaje en forma permanente para la mejora continua de su proceso de aprendizaje y de sus resultados.",
  "Aprecia manifestaciones artístico-culturales para comprender el aporte del arte a la cultura y a la sociedad, y crea proyectos artísticos utilizando los diversos lenguajes del arte para comunicar sus ideas a otros."
];

const egresoEspecificas = [
  {
    title: "Planificación curricular y Gestión Pedagógica",
    description: "Gestiono la planificación curricular, los procesos pedagógicos, didácticos y disciplinares desde la perspectiva multi, pluri o interdisciplinar; articulando referentes epistémicos y culturales; respetando la diversidad en el contexto de una ciudadanía intercultural según enfoques y tendencias educativas acorde a la formación integral y la mejora de la calidad educativa."
  },
  {
    title: "Gestión Educativa y Liderazgo",
    description: "Gestiono proyectos en el marco de políticas educativas institucionales, locales, regionales y nacionales; estableciendo vínculos de diálogo con liderazgo proactivo, capacidad de escucha, empatía y manejo de conflictos para la mejora de los aprendizajes en el contexto de una ciudadanía intercultural e inclusiva y la transformación de las relaciones sociales en un mundo complejo y cambiante."
  }
];

const egresoEspecialidad = [
  {
    title: "Idoneidad matemática (CES1)",
    description: "Adquiero conocimientos de la matemática para la formulación, aplicación de modelos y solución de problemas matemáticos del contexto, que permita una eficiente gestión del proceso de enseñanza-aprendizaje, con aptitud investigativa."
  },
  {
    title: "Idoneidad física (CES2)",
    description: "Adquiero conocimientos de la ciencia física, para explicar los fenómenos naturales a través del método científico, asumiendo actitud investigativa y conciencia ambiental."
  }
];

const objetivosData = [
  { code: "OA.01", description: "Fortalecer la formación académica integral del estudiante de la Carrera Profesional de Matemática y Física." },
  { code: "OA.02", description: "Fortalecer la investigación científica, desarrollo tecnológico, innovación y emprendimiento en la comunidad universitaria de la Carrera Profesional de Matemática y Física." },
  { code: "OA.03", description: "Promover las actividades de extensión socio cultural, proyección social y medio ambiente en la comunidad universitaria de la Carrera Profesional de Matemática y Física." }
];

export function PerfilObjetivos() {
  return (
    <AcademicSection
      title="Perfiles y objetivos"
      description="Conoce los objetivos de formación de la Escuela, las características del ingresante y las competencias del egresado."
    >
      <nav aria-label="Apartados de perfiles y objetivos" className="academic__jumps">
        <a href="#objetivos">Objetivos académicos</a>
        <a href="#ingreso">Perfil de ingreso</a>
        <a href="#egreso">Perfil de egreso</a>
      </nav>

      <section id="objetivos" className="academic__block" aria-labelledby="objetivos-title">
        <h2 id="objetivos-title">Objetivos académicos</h2>
        <ol className="academic__objectives">
          {objetivosData.map(({ code, description }) => (
            <li key={code}>
              <span className="academic__code">{code}</span>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="ingreso" className="academic__block" aria-labelledby="ingreso-title">
        <h2 id="ingreso-title">Perfil de ingreso</h2>
        <ul className="academic__profile-list">
          {ingresoData.map((attribute) => <li key={attribute}>{attribute}</li>)}
        </ul>
      </section>

      <section id="egreso" className="academic__block" aria-labelledby="egreso-title">
        <h2 id="egreso-title">Perfil de egreso</h2>
        {[
          { title: 'Competencias específicas', items: egresoEspecificas },
          { title: 'Competencias de especialidad', items: egresoEspecialidad },
        ].map(({ title, items }) => (
          <div className="academic__competencies" key={title}>
            <h3 className="academic__subheading">{title}</h3>
            <ul>
              {items.map(({ title: name, description }) => (
                <li key={name}>
                  <h4>{name}</h4>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <p className="academic__source">
        <a href={schoolSource} target="_blank" rel="noreferrer">Página oficial de la Escuela <ArrowUpRight size={15} aria-hidden="true" /></a>
      </p>
    </AcademicSection>
  );
}
