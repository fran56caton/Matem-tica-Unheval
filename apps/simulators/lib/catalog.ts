import experiments from '../../../shared/laboratory/experiments.json';

export type Experiment = typeof experiments[number];
export const labs = experiments;
export const groups = [...new Set(labs.map((lab) => lab.area))];
export const getLab = (slug: string) => labs.find((lab) => lab.slug === slug);

const formatter = new Intl.NumberFormat('es-PE', { maximumFractionDigits: 3 });
export const number = (value: number) => formatter.format(Math.abs(value) < 1e-9 ? 0 : value);
