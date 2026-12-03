export const panelCatalogPath = 'public/museo/recorrido/panel-aportes.js';
const assignment = 'window.MUSEUM_PANEL_APORTES = ';

export const photoCollections = [
  ['Promociones', 'promociones'],
  ['Danza', 'tradiciones'],
  ['Desfiles', 'tradiciones'],
  ['Aniversario de la carrera', 'tradiciones'],
  ['Deportes', 'universidad'],
  ['Congresos', 'universidad'],
  ['Vida universitaria', 'universidad'],
  ['Pillco Mozo', 'campo'],
  ['Salidas de campo', 'campo'],
] as const;

export type PhotoDetails = {
  title: string;
  description: string;
  alt: string;
  collection: string;
  eventDate: string;
};

export type MuseumPhoto = PhotoDetails & {
  id: string;
  room: string;
  year: number;
  source: string;
  url: null;
  image: string;
  thumb: string;
  video: null;
  width: number;
  height: number;
};

export function parsePanelCatalog(content: string): MuseumPhoto[] {
  const text = content.trim();
  if (!text.startsWith(assignment) || !text.endsWith(';')) throw new Error('El catálogo tiene un formato inesperado.');
  const photos: unknown = JSON.parse(text.slice(assignment.length, -1));
  if (!Array.isArray(photos)) throw new Error('El catálogo no contiene una lista de fotos.');
  return photos;
}

export function serializePanelCatalog(photos: MuseumPhoto[]) {
  return assignment + JSON.stringify(photos, null, 2).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') + ';\n';
}

export function photoDetails(details: PhotoDetails) {
  const title = details.title.trim();
  const description = details.description.trim();
  const alt = details.alt.trim();
  const date = new Date(details.eventDate);
  const collection = photoCollections.find(([name]) => name === details.collection);
  if (!title || title.length > 100 || !alt || alt.length > 150 || description.length > 350) {
    throw new Error('Completa el título y el texto alternativo de cada foto.');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(details.eventDate) || !Number.isFinite(+date) ||
      date.toISOString().slice(0, 10) !== details.eventDate || date.getUTCFullYear() < 1900) {
    throw new Error('Ingresa una fecha válida para cada foto.');
  }
  if (!collection) throw new Error('Selecciona una colección para cada foto.');
  return { title, description, alt, eventDate: details.eventDate, collection: collection[0], room: collection[1], year: date.getUTCFullYear() };
}
