import type { MuseumPhoto, PhotoDetails } from './museumPhotoData';

const api = '/api/museum-admin';
const maxFileSize = 12 * 1024 * 1024;
const types = new Set(['image/jpeg', 'image/png', 'image/webp']);

export const museumSignIn = api + '?action=start';

export type PreparedPhoto = {
  id: string;
  image: Blob;
  thumbnail: Blob;
  preview: string;
  width: number;
  height: number;
};

export class MuseumAccessError extends Error {
  constructor(readonly status: number, message: string) { super(message); }
}

async function request<T>(action: string, body?: object): Promise<T> {
  const response = await fetch(api + '?action=' + action, {
    method: body ? 'POST' : 'GET', credentials: 'same-origin', cache: 'no-store',
    ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) throw new MuseumAccessError(
    response.status, result?.error || 'El servicio de administración no está disponible.',
  );
  return result as T;
}

export function getMuseumSession() {
  return request<{ user: string; photos: MuseumPhoto[] }>('session');
}

export function endMuseumSession() {
  return request('logout', {});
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
    let image = await webp(bitmap, 2048, 0.88);
    if (image.blob.size > 2_700_000) image = await webp(bitmap, 1600, 0.78);
    if (image.blob.size > 2_700_000) image = await webp(bitmap, 1024, 0.72);
    let thumb = await webp(bitmap, 680, 0.82);
    if (thumb.blob.size > 420_000) thumb = await webp(bitmap, 420, 0.72);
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


async function asBase64(blob: Blob) {
  return (await asDataUrl(blob)).split(',', 2)[1];
}

export async function publishMuseumPhotos(drafts: { details: PhotoDetails; prepared?: PreparedPhoto; existingId?: string }[]) {
  const entries: { details: PhotoDetails; proof?: string; existingId?: string }[] = [];
  for (const draft of drafts) {
    if (draft.prepared) {
      const { image, thumbnail, width, height } = draft.prepared;
      const { proof } = await request<{ proof: string }>('stage', {
        image: await asBase64(image), thumbnail: await asBase64(thumbnail), width, height,
      });
      entries.push({ details: draft.details, proof });
    } else {
      entries.push({ details: draft.details, existingId: draft.existingId });
    }
  }
  return request<{ photos: MuseumPhoto[]; commit: string; updatedIds: string[] }>('publish', { entries });
}
