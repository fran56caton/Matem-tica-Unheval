type Course = {
  code: string;
  title: string;
  area: 'General' | 'Específico' | 'Especialidad';
  credits: number;
  prerequisites?: string[];
};

type Cycle = {
  label: string;
  year: string;
  required: Course[];
  electives?: Course[];
};

// Diseño Curricular 2024, sección 2.7.2, páginas impresas 41–45.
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
      { code: '2201', title: 'Mecánica de Fluidos', area: 'Especialidad', credits: 4, prerequisites: ['2104'] },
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
  {
    label: 'VI',
    year: 'Tercer año',
    required: [
      { code: '3201', title: 'Evaluación de los Aprendizajes', area: 'Específico', credits: 4 },
      { code: '3202', title: 'Metodología de la Investigación Cuantitativa', area: 'Específico', credits: 4 },
      { code: '3203', title: 'Cálculo Integral', area: 'Especialidad', credits: 4, prerequisites: ['3103'] },
      { code: '3204', title: 'Geometría Descriptiva', area: 'Especialidad', credits: 4 },
      { code: '3205', title: 'Práctica Preprofesional II: Gestión Institucional y Ayudantía', area: 'Específico', credits: 4, prerequisites: ['3105'] },
    ],
    electives: [
      { code: '3206', title: 'Lenguaje de Programación y Desarrollo de Software', area: 'Especialidad', credits: 4 },
      { code: '3207', title: 'Aulas Virtuales', area: 'Especialidad', credits: 4 },
    ],
  },
  {
    label: 'VII',
    year: 'Cuarto año',
    required: [
      { code: '4101', title: 'Formulación de Proyectos de Investigación Educativa', area: 'Específico', credits: 4, prerequisites: ['3101', '3202'] },
      { code: '4102', title: 'Cálculo Vectorial', area: 'Especialidad', credits: 4 },
      { code: '4103', title: 'Álgebra Estructural', area: 'Especialidad', credits: 4 },
      { code: '4104', title: 'Topología', area: 'Especialidad', credits: 4 },
      { code: '4105', title: 'Práctica Preprofesional III: Gestión Administrativa y Pedagógica', area: 'Específico', credits: 4, prerequisites: ['3205'] },
    ],
  },
  {
    label: 'VIII',
    year: 'Cuarto año',
    required: [
      { code: '4201', title: 'Luz y Óptica', area: 'Especialidad', credits: 4 },
      { code: '4202', title: 'Mecánica Relativista y Cuántica', area: 'Especialidad', credits: 4 },
      { code: '4203', title: 'Álgebra Lineal', area: 'Especialidad', credits: 4 },
      { code: '4204', title: 'Teoría de Números', area: 'Especialidad', credits: 4 },
      { code: '4205', title: 'Práctica Preprofesional IV: Gestión del Aprendizaje en el Aula', area: 'Específico', credits: 4, prerequisites: ['4105'] },
    ],
  },
  {
    label: 'IX',
    year: 'Quinto año',
    required: [
      { code: '5101', title: 'Estadística Descriptiva e Inferencial Aplicada a la Educación', area: 'Específico', credits: 4 },
      { code: '5102', title: 'Trabajo de Investigación I', area: 'Específico', credits: 4, prerequisites: ['4101'] },
      { code: '5103', title: 'Ecuaciones Diferenciales', area: 'Especialidad', credits: 4 },
      { code: '5104', title: 'Práctica Preprofesional V: Gestión del Aprendizaje en el Contexto Urbano', area: 'Específico', credits: 5, prerequisites: ['4205'] },
    ],
  },
  {
    label: 'X',
    year: 'Quinto año',
    required: [
      { code: '5201', title: 'Trabajo de Investigación II', area: 'Específico', credits: 4, prerequisites: ['5102'] },
      { code: '5202', title: 'Práctica Preprofesional VI: Gestión del Aprendizaje en el Contexto Rural', area: 'Específico', credits: 5, prerequisites: ['5104'] },
    ],
  },
];
