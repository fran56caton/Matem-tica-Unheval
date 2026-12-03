import { createHash } from 'node:crypto';
import {
  panelCatalogPath, parsePanelCatalog, photoDetails, serializePanelCatalog,
  type MuseumPhoto, type PhotoDetails,
} from '../src/lib/museumPhotoData.js';

const api = 'https://api.github.com';
const repo = '/repos/fran56caton/Matem-tica-Unheval';
const museum = 'public/museo/recorrido/';
export const adminId = 167947708;
export const maxUploadBytes = 2_700_000;

type GitObject = { sha: string };
type GitFile = { path: string; mode: '100644'; type: 'blob' } & ({ content: string } | GitObject);
export type StagedPhoto = { id: string; imageSha: string; thumbSha: string; width: number; height: number };
export type PublishEntry = { details: PhotoDetails; staged?: StagedPhoto; existingId?: string };

export class MuseumError extends Error {
  constructor(readonly status: number, message: string) { super(message); }
}

async function github<T>(token: string, path: string, method = 'GET', body?: object): Promise<T> {
  const response = await fetch(api + path, {
    method, redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(12000),
    headers: {
      Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body && { 'Content-Type': 'application/json' }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    throw new MuseumError(response.status, response.status === 401
      ? 'La sesión de GitHub venció. Entra de nuevo.'
      : response.status === 403 ? 'GitHub no permitió escribir en el repositorio del museo.'
      : 'GitHub no pudo completar la operación.');
  }
  return response.json();
}

export async function verifyAdministrator(token: string) {
  const user = await github<{ id: number; login: string }>(token, '/user');
  if (user.id !== adminId) throw new MuseumError(403, 'Esta cuenta no administra el museo.');
  const { installations } = await github<{ installations: { id: number; account?: { id: number } }[] }>(
    token, '/user/installations?per_page=100',
  );
  const installation = installations.find(({ account }) => account?.id === adminId);
  if (!installation) throw new MuseumError(412, 'Instala la aplicación en el repositorio del museo.');
  const { repositories } = await github<{ repositories: { full_name: string; permissions?: { push?: boolean } }[] }>(
    token, `/user/installations/${installation.id}/repositories?per_page=100`,
  );
  if (!repositories.some(({ full_name, permissions }) =>
    full_name.toLowerCase() === 'fran56caton/matem-tica-unheval' && permissions?.push !== false)) {
    throw new MuseumError(412, 'Instala la aplicación en el repositorio del museo.');
  }
  return user;
}

async function head(token: string) {
  return (await github<{ object: GitObject }>(token, `${repo}/git/ref/heads/main`)).object.sha;
}

async function readFile(token: string, path: string, revision: string) {
  const file = await github<{ content: string; encoding: string }>(
    token, `${repo}/contents/${path}?ref=${encodeURIComponent(revision)}`,
  );
  if (file.encoding !== 'base64') throw new MuseumError(502, 'No se pudo leer el catálogo del museo.');
  return Buffer.from(file.content, 'base64').toString('utf8');
}

function readAssignment(content: string, key: string): unknown {
  const assignment = `window.${key} = `;
  const text = content.trim();
  if (!text.startsWith(assignment) || !text.endsWith(';')) throw new MuseumError(502, 'Formato inesperado del catálogo.');
  return JSON.parse(text.slice(assignment.length, -1));
}

type ArchiveItem = Omit<MuseumPhoto, 'video'> & { video?: string | null; facebookVideo?: boolean; reference?: boolean };

async function loadCatalog(token: string, revision: string) {
  const [mainFile, contributions, panelFile] = await Promise.all([
    readFile(token, museum + 'catalogo.js', revision),
    readFile(token, museum + 'aportes.js', revision),
    readFile(token, panelCatalogPath, revision),
  ]);
  const main = readAssignment(mainFile, 'MUSEUM') as { pieces: ArchiveItem[] };
  const additions = readAssignment(contributions, 'MUSEUM_APORTES') as ArchiveItem[];
  const published = new Map(parsePanelCatalog(panelFile).map(photo => [photo.id, photo]));
  const editable = new Map<string, MuseumPhoto>();
  const archive: ArchiveItem[] = [...main.pieces, ...additions, ...published.values()];
  for (const photo of archive) {
    if (!photo.image || photo.video || photo.facebookVideo || photo.reference) continue;
    if (!/^(media|recientes|aportes)\/[A-Za-z0-9._/-]+$/i.test(photo.image)) continue;
    editable.set(photo.id, { ...photo, eventDate: photo.eventDate ?? '', video: null });
  }
  return { published, editable };
}

function sortPhotos(items: Iterable<MuseumPhoto>) {
  return [...items].sort((a, b) => (b.eventDate || String(b.year ?? '')).localeCompare(a.eventDate || String(a.year ?? ''))
    || a.title.localeCompare(b.title, 'es'));
}

export async function managedPhotos(token: string) {
  const catalog = await loadCatalog(token, await head(token));
  return sortPhotos(catalog.editable.values());
}

function webpBytes(value: unknown, max: number) {
  if (typeof value !== 'string' || value.length > Math.ceil(max / 3) * 4 ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) throw new MuseumError(400, 'El archivo WebP no es válido o supera el límite.');
  const bytes = Buffer.from(value, 'base64');
  if (bytes.length < 16 || bytes.length > max || bytes.toString('base64') !== value ||
      bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP' ||
      bytes.readUInt32LE(4) + 8 !== bytes.length) throw new MuseumError(400, 'El archivo WebP no es válido.');
  return bytes;
}

export async function stagePhoto(token: string, upload: Record<string, unknown>): Promise<StagedPhoto> {
  const image = webpBytes(upload.image, maxUploadBytes);
  const thumbnail = webpBytes(upload.thumbnail, 420_000);
  const { width, height } = upload;
  if (typeof width !== 'number' || typeof height !== 'number' || !Number.isInteger(width) || !Number.isInteger(height) ||
      width < 1 || height < 1 || width > 2048 || height > 2048) throw new MuseumError(400, 'Las dimensiones de la foto no son válidas.');
  const id = 'panel-' + createHash('sha256').update(image).digest('hex').slice(0, 32);
  const uploadBlob = (bytes: Buffer) => github<GitObject>(token, `${repo}/git/blobs`, 'POST',
    { content: bytes.toString('base64'), encoding: 'base64' });
  const [imageBlob, thumbBlob] = await Promise.all([uploadBlob(image), uploadBlob(thumbnail)]);
  return { id, imageSha: imageBlob.sha, thumbSha: thumbBlob.sha, width, height };
}

export async function publishPhotos(token: string, updates: PublishEntry[]) {
  const parent = await head(token);
  const [base, { published, editable }] = await Promise.all([
    github<{ tree: GitObject }>(token, `${repo}/git/commits/${parent}`),
    loadCatalog(token, parent),
  ]);
  const files: GitFile[] = [];
  const updatedIds: string[] = [];
  for (const { details, staged, existingId } of updates) {
    const existing = existingId ? editable.get(existingId) : undefined;
    if (existingId && !existing) throw new MuseumError(409, 'Esa foto ya no aparece en el catálogo.');
    let edited: ReturnType<typeof photoDetails>;
    try { edited = photoDetails(details, existing); }
    catch (error) { throw new MuseumError(400, error instanceof Error ? error.message : 'La ficha no es válida.'); }
    let photo: MuseumPhoto;
    if (staged) {
      const { id, imageSha, thumbSha, width, height } = staged;
      if (editable.has(id)) throw new MuseumError(409, 'Una de las fotos ya está publicada. Usa «Editar ficha».');
      photo = {
        ...edited, id, source: 'Archivo de la Escuela de Matemática y Física', url: null, video: null,
        image: `aportes/${id}.webp`, thumb: `aportes/${id}-mini.webp`, width, height,
      };
      files.push(
        { path: museum + photo.image, type: 'blob', mode: '100644', sha: imageSha },
        { path: museum + photo.thumb, type: 'blob', mode: '100644', sha: thumbSha },
      );
    } else {
      photo = { ...existing!, ...edited };
    }
    if (updatedIds.includes(photo.id)) throw new MuseumError(400, 'La misma ficha aparece dos veces.');
    updatedIds.push(photo.id);
    published.set(photo.id, photo);
    editable.set(photo.id, photo);
  }
  files.push({ path: panelCatalogPath, type: 'blob', mode: '100644', content: serializePanelCatalog(sortPhotos(published.values())) });
  const tree = await github<GitObject>(token, `${repo}/git/trees`, 'POST', { base_tree: base.tree.sha, tree: files });
  const commit = await github<GitObject>(token, `${repo}/git/commits`, 'POST', {
    message: files.length > 1 ? 'Publica fotos en el museo' : 'Actualiza fichas del museo',
    tree: tree.sha, parents: [parent],
  });
  try {
    await github(token, `${repo}/git/refs/heads/main`, 'PATCH', { sha: commit.sha, force: false });
  } catch (error) {
    const current = await head(token).catch(() => null);
    if (current !== commit.sha) {
      if (current && current !== parent) throw new MuseumError(409, 'El catálogo cambió. Vuelve a guardar para incluir la versión más reciente.');
      throw error;
    }
  }
  return { updatedIds, photos: sortPhotos(editable.values()), commit: commit.sha };
}
