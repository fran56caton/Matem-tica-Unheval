type Course = {
  code: string;
  title: string;
  area: 'General' | 'Específico' | 'Especialidad';
  credits: number;
  prerequisite?: string;
};

type Cycle = {
  label: string;
  year: string;
  required: Course[];
  electives?: Course[];
};

// Diseño Curricular 2024, sección 2.7.2, páginas impresas 41–43.
export const curriculum2024: Cycle[] = [
  {
    label: 'I',
    year: 'Primer año',
    required: [
      { code: '1101', title: 'Ciencias Matemáticas', area: 'General', credits: 6 },
      { code: '1102', title: 'Comunicación', area: 'General', credits: 6 },
      { code: '1103', title: 'Metodología del Trabajo Universitario', area: 'Específico', credits: 4 },
      { code: '1104', title: 'Ética y Legislación Educativa', area: 'Específico', credits: 4 },
      { code: '1105', title: 'Geometría', area: 'Especialidad', credits: 4 },
    ],
  },
  {
    label: 'II',
    year: 'Primer año',
    required: [
      { code: '1201', title: 'Neurociencia del Aprendizaje', area: 'Específico', credits: 4 },
      { code: '1202', title: 'Ciencias Naturales y del Ambiente', area: 'General', credits: 6 },
      { code: '1203', title: 'Idioma Inglés', area: 'General', credits: 6 },
      { code: '1204', title: 'Tecnología de la Información del Trabajo Universitario', area: 'Específico', credits: 4 },
    ],
    electives: [
      { code: '1205', title: 'Matemática y Física con Excel', area: 'Especialidad', credits: 4 },
      { code: '1206', title: 'Gestión de Datos', area: 'Especialidad', credits: 4 },
    ],
  },
  {
    label: 'III',
    year: 'Segundo año',
    required: [
      { code: '2101', title: 'Geometría Analítica', area: 'Especialidad', credits: 4 },
      { code: '2102', title: 'Teorías de la Educación y Didáctica', area: 'Específico', credits: 4 },
      { code: '2103', title: 'Ciencias Sociales y del Comportamiento Humano', area: 'General', credits: 6 },
      { code: '2104', title: 'Mecánica de Sólidos', area: 'Especialidad', credits: 4 },
      { code: '2105', title: 'Trigonometría', area: 'Especialidad', credits: 4 },
    ],
  },
  {
    label: 'IV',
    year: 'Segundo año',
    required: [
      { code: '2201', title: 'Mecánica de Fluidos', area: 'Especialidad', credits: 4, prerequisite: '2104 · Mecánica de Sólidos' },
      { code: '2202', title: 'Gestión y Evaluación Educativa', area: 'Específico', credits: 4 },
      { code: '2203', title: 'Filosofía', area: 'General', credits: 6 },
      { code: '2204', title: 'Proyectos de Innovación Educativa', area: 'Específico', credits: 4 },
    ],
    electives: [
      { code: '2205', title: 'Simuladores en Matemática y Física', area: 'Especialidad', credits: 4 },
      { code: '2206', title: 'Aplicaciones Informáticas', area: 'Especialidad', credits: 4 },
    ],
  },
  {
    label: 'V',
    year: 'Tercer año',
    required: [
      { code: '3101', title: 'Metodología de la Investigación Cualitativa', area: 'Específico', credits: 4 },
      { code: '3102', title: 'Didáctica de la Matemática y Física', area: 'Especialidad', credits: 4 },
      { code: '3103', title: 'Cálculo Diferencial', area: 'Especialidad', credits: 4 },
      { code: '3104', title: 'Electromagnetismo', area: 'Especialidad', credits: 4 },
      { code: '3105', title: 'Práctica Preprofesional I: Diagnóstico y Observación', area: 'Específico', credits: 4 },
    ],
  },
];
