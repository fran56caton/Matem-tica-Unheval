import {
  panelCatalogPath, parsePanelCatalog, photoDetails, serializePanelCatalog,
  type MuseumPhoto, type PhotoDetails,
} from './museumPhotoData';

const githubOrigin = 'https://api.github.com';
const repo = '/repos/fran56caton/Matem-tica-Unheval';
const branch = 'main';
const maxFileSize = 12 * 1024 * 1024;
const types = new Set(['image/jpeg', 'image/png', 'image/webp']);

export type PreparedPhoto = {
  id: string;
  image: Blob;
  thumbnail: Blob;
  preview: string;
  width: number;
  height: number;
};

type GitObject = { sha: string };
type GitFile = { path: string; mode: '100644'; type: 'blob' } & ({ content: string } | GitObject);

class GithubError extends Error {
  constructor(readonly status: number) {
    super(status === 401 ? 'La credencial de GitHub es inválida o caducó.'
      : status === 403 ? 'GitHub rechazó la operación. Revisa el permiso de lectura y escritura de Contents.'
      : `GitHub respondió con el código ${status}.`);
  }
}

async function request<T>(token: string, path: string, method = 'GET', body?: object): Promise<T> {
  const response = await fetch(githubOrigin + path, {
    method, redirect: 'error', cache: 'no-store',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      ...(body && { 'Content-Type': 'application/json' }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) throw new GithubError(response.status);
  return response.json();
}

export async function checkMuseumAccess(token: string) {
  if (!/^github_pat_[a-zA-Z0-9_]+$/.test(token)) throw new Error('Ingresa un token de acceso detallado de GitHub.');
  const [user, repository] = await Promise.all([
    request<{ login: string }>(token, '/user'),
    request<{ permissions?: { push?: boolean } }>(token, repo),
  ]);
  if (!repository.permissions?.push) throw new Error('Tu cuenta no tiene acceso de escritura al repositorio del museo.');
  return user.login;
}

async function catalogAt(token: string, sha: string) {
  const file = await request<{ content: string; encoding: string }>(token, `${repo}/contents/${panelCatalogPath}?ref=${sha}`);
  if (file.encoding !== 'base64') throw new Error('No se pudo leer el catálogo de GitHub.');
  const bytes = Uint8Array.from(atob(file.content), (character) => character.charCodeAt(0));
  return parsePanelCatalog(new TextDecoder().decode(bytes));
}

async function head(token: string) {
  return (await request<{ object: GitObject }>(token, `${repo}/git/ref/heads/${branch}`)).object.sha;
}

export async function getManagedPhotos(token: string) {
  return catalogAt(token, await head(token));
}

function asDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('No se pudo leer la foto.'));
    reader.readAsDataURL(blob);
  });
}

function webp(bitmap: ImageBitmap, size: number, quality: number) {
  const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext('2d');
  if (!context) throw new Error('El navegador no pudo preparar la foto.');
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise<{ blob: Blob; width: number; height: number }>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob || blob.type !== 'image/webp') reject(new Error('Este navegador no pudo crear la imagen WebP.'));
      else resolve({ blob, width: canvas.width, height: canvas.height });
    }, 'image/webp', quality);
  });
}

export async function prepareMuseumPhoto(file: File): Promise<PreparedPhoto> {
  if (!types.has(file.type) || !file.size || file.size > maxFileSize) {
    throw new Error('Usa una foto JPG, PNG o WebP de hasta 12 MB.');
  }
  const bitmap = await createImageBitmap(file);
  try {
    const image = await webp(bitmap, 2048, 0.88);
    const thumb = await webp(bitmap, 680, 0.82);
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', await image.blob.arrayBuffer()));
    const id = 'panel-' + [...digest.slice(0, 16)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
    return {
      id, image: image.blob, thumbnail: thumb.blob, preview: await asDataUrl(thumb.blob),
      width: image.width, height: image.height,
    };
  } finally {
    bitmap.close();
  }
}

async function blobEntry(token: string, path: string, blob: Blob): Promise<GitFile> {
  const content = (await asDataUrl(blob)).split(',')[1];
  const { sha } = await request<GitObject>(token, `${repo}/git/blobs`, 'POST', { content, encoding: 'base64' });
  return { path: 'public/museo/recorrido/' + path, mode: '100644', type: 'blob', sha };
}

export async function publishMuseumPhotos(
  token: string,
  updates: { details: PhotoDetails; prepared?: PreparedPhoto; existingId?: string }[],
) {
  if (!updates.length || updates.length > 8) throw new Error('Publica entre una y ocho fotos por vez.');
  const entries = updates.map((update) => ({ ...update, metadata: photoDetails(update.details) }));
  const parent = await head(token);
  const [base, catalog] = await Promise.all([
    request<{ tree: GitObject }>(token, `${repo}/git/commits/${parent}`),
    catalogAt(token, parent),
  ]);
  const known = new Map(catalog.map((photo) => [photo.id, photo]));
  const files: GitFile[] = [];
  const uploads: { photo: MuseumPhoto; prepared: PreparedPhoto }[] = [];
  for (const { metadata, prepared, existingId } of entries) {
    if (prepared) {
      if (known.has(prepared.id)) throw new Error('Una de las fotos ya está en el catálogo. Puedes abrirla desde el panel para editar su ficha.');
      const photo: MuseumPhoto = {
        ...metadata, id: prepared.id, image: `aportes/${prepared.id}.webp`, thumb: `aportes/${prepared.id}-mini.webp`,
        source: 'Archivo de la Escuela de Matemática y Física', url: null, video: null,
        width: prepared.width, height: prepared.height,
      };
      known.set(photo.id, photo);
      uploads.push({ photo, prepared });
    } else {
      const existing = existingId ? known.get(existingId) : undefined;
      if (!existing) throw new Error('La foto que intentas editar ya no está en el catálogo.');
      known.set(existing.id, { ...existing, ...metadata });
    }
  }
  for (const { photo, prepared } of uploads) {
    files.push(await blobEntry(token, photo.image, prepared.image));
    files.push(await blobEntry(token, photo.thumb, prepared.thumbnail));
  }
  const next = [...known.values()].sort((a, b) => b.eventDate.localeCompare(a.eventDate));
  files.push({ path: panelCatalogPath, type: 'blob', mode: '100644', content: serializePanelCatalog(next) });
  const tree = await request<GitObject>(token, `${repo}/git/trees`, 'POST', { base_tree: base.tree.sha, tree: files });
  const commit = await request<GitObject>(token, `${repo}/git/commits`, 'POST', {
    message: uploads.length ? `Agrega ${uploads.length} fotos al museo` : 'Actualiza la ficha de una foto del museo',
    tree: tree.sha, parents: [parent],
  });
  try {
    await request(token, `${repo}/git/refs/heads/${branch}`, 'PATCH', { sha: commit.sha, force: false });
  } catch (error) {
    // A response can be lost after GitHub updates the reference.
    const actualHead = await head(token).catch(() => null);
    if (actualHead !== commit.sha) {
      if (error instanceof GithubError && (error.status === 409 || error.status === 422) && actualHead && actualHead !== parent) {
        throw new Error('El catálogo cambió mientras publicabas. Intenta de nuevo para usar la versión más reciente.');
      }
      throw error;
    }
  }
  return { photos: next, commit: commit.sha };
}
