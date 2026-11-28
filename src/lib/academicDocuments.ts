export const schoolSource = 'https://webs.unheval.edu.pe/pag/matematica_y_fisica';

export const curriculumPdf = '/archivos-academicos/diseno-curricular-2024.pdf';

type AcademicDocument = {
  title: string;
  detail: string;
  source: string;
  file?: string;
};

export const programDocuments: AcademicDocument[] = [
  {
    title: 'Plan de estudios y diseño curricular',
    detail: 'Diseño Curricular 2024 de Matemática y Física. Incluye el plan completo y las sumillas.',
    source: 'https://webs.unheval.edu.pe/public/uploads/archivos/generico/147/0_147_1758577975_0.pdf',
    file: curriculumPdf,
  },
  {
    title: 'Información de procesos académicos',
    detail: 'Portal de la Dirección de Asuntos y Servicios Académicos de la UNHEVAL.',
    source: 'https://sites.google.com/unheval.pe/procesos-academicos/inicio',
  },
  {
    title: 'Líneas de investigación',
    detail: 'Resolución de Consejo Universitario N.º 3265-2023-UNHEVAL',
    source: 'https://webs.unheval.edu.pe/public/uploads/archivos/generico/2/0_2_1761057004_0.pdf',
    file: '/archivos-academicos/lineas-de-investigacion.pdf',
  },
  {
    title: 'Reglamento de prácticas pedagógicas preprofesionales',
    detail: 'Facultad de Ciencias de la Educación · Resolución N.º 0553-2024-UNHEVAL-FCE/CF',
    source: 'https://webs.unheval.edu.pe/public/uploads/archivos/generico/78/0_78_1763484159_0.pdf',
    file: '/archivos-academicos/reglamento-de-practicas-pedagogicas.pdf',
  },
];

export const institutionalDocuments: AcademicDocument[] = [
  {
    title: 'Estatuto',
    detail: 'Resolución de Asamblea Universitaria N.º 0024-2026-UNHEVAL',
    source: 'https://www.gob.pe/institucion/unheval/informes-publicaciones/8418189-estatuto-de-la-universidad-nacional-hermilio-valdizan-vigente',
    file: '/archivos-academicos/estatuto-unheval-2026.pdf',
  },
  {
    title: 'Reglamento general',
    detail: 'Resolución de Consejo Universitario N.º 2832-2026-UNHEVAL',
    source: 'https://www.gob.pe/institucion/unheval/informes-publicaciones/8457428-reglamento-general-de-la-universidad-nacional-hermilio-valdizan-2026-vigente',
    file: '/archivos-academicos/reglamento-general-2026.pdf',
  },
  {
    title: 'TUPA 2026',
    detail: 'Resolución Rectoral N.º 0485-2026-UNHEVAL',
    source: 'https://www.gob.pe/institucion/unheval/informes-publicaciones/8242805-texto-unico-de-procedimientos-administrativos-de-la-universidad-nacional-hermilio-valdizan-2026-vigente',
    file: '/archivos-academicos/tupa-2026.pdf',
  },
  {
    title: 'Plan Estratégico Institucional 2025–2030',
    detail: 'Resolución de Consejo Universitario N.º 1275-2025-UNHEVAL',
    source: 'https://webs.unheval.edu.pe/public/uploads/archivos/generico/162/0_162_1758571587_0.pdf',
    file: '/archivos-academicos/plan-estrategico-institucional.pdf',
  },
  {
    title: 'Plan Operativo Institucional Multianual 2026–2028',
    detail: 'Resolución Rectoral N.º 0419-2025-UNHEVAL',
    source: 'https://webs.unheval.edu.pe/public/uploads/archivos/generico/162/0_162_1758563722_0.pdf',
    file: '/archivos-academicos/plan-operativo-institucional.pdf',
  },
];
