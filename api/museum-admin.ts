import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { adminId, managedPhotos, MuseumError, publishPhotos, stagePhoto, verifyAdministrator, type StagedPhoto } from '../server/museumGithub.js';
import type { PhotoDetails } from '../src/lib/museumPhotoData.js';

type Request = IncomingMessage & { body?: unknown };
type Session = { id: number; login: string; token: string; exp: number };
type Login = { state: string; verifier: string; exp: number };
type PhotoProof = { admin: number; photo: StagedPhoto; exp: number };
const defaultOrigin = 'https://matem-tica-unheval.vercel.app';
const sessionName = 'museum_session';
const flowName = 'museum_oauth';
const maxSessionSeconds = 2 * 60 * 60;

function settings() {
  const clientId = process.env.MUSEUM_GITHUB_CLIENT_ID;
  const clientSecret = process.env.MUSEUM_GITHUB_CLIENT_SECRET;
  const key = Buffer.from(process.env.MUSEUM_SESSION_KEY ?? '', 'base64url');
  const origin = new URL(process.env.MUSEUM_ORIGIN || defaultOrigin).origin;
  if (!clientId || !clientSecret || key.length !== 32) throw new MuseumError(503, 'El acceso del museo está pendiente de configuración.');
  return { clientId, clientSecret, key, origin, callback: origin + '/api/museum-admin' };
}

type Settings = ReturnType<typeof settings>;
const expiry = (seconds: number) => Date.now() + seconds * 1000;

function seal(value: object, key: Buffer, purpose: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from(purpose));
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(value)), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64url');
}

function unseal<T extends { exp: number }>(value: string | undefined, key: Buffer, purpose: string) {
  if (!value || value.length > 3500 || !/^[\w-]+$/.test(value)) return null;
  try {
    const buffer = Buffer.from(value, 'base64url');
    const cipher = createDecipheriv('aes-256-gcm', key, buffer.subarray(0, 12));
    cipher.setAAD(Buffer.from(purpose));
    cipher.setAuthTag(buffer.subarray(12, 28));
    const result = JSON.parse(Buffer.concat([cipher.update(buffer.subarray(28)), cipher.final()]).toString('utf8')) as T;
    return result.exp > Date.now() ? result : null;
  } catch { return null; }
}

function getCookie(req: Request, name: string) {
  const prefix = name + '=';
  return req.headers.cookie?.split(';').map(value => value.trim()).find(value => value.startsWith(prefix))?.slice(prefix.length);
}

function cookie(name: string, value: string, maxAge: number, cfg: Settings) {
  return `${name}=${value}; Path=/api/museum-admin; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${cfg.origin.startsWith('https:') ? '; Secure' : ''}`;
}

function redirect(res: ServerResponse, location: string, cookies: string[] = []) {
  if (cookies.length) res.setHeader('Set-Cookie', cookies);
  res.writeHead(303, { Location: location });
  res.end();
}

function respond(res: ServerResponse, status: number, body: unknown) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

function equal(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

function start(res: ServerResponse, cfg: Settings) {
  const state = randomBytes(32).toString('base64url');
  const verifier = randomBytes(32).toString('base64url');
  const destination = new URL('https://github.com/login/oauth/authorize');
  destination.search = new URLSearchParams({
    client_id: cfg.clientId, redirect_uri: cfg.callback, state,
    code_challenge: createHash('sha256').update(verifier).digest('base64url'),
    code_challenge_method: 'S256',
  }).toString();
  redirect(res, destination.href, [cookie(flowName, seal({ state, verifier, exp: expiry(600) }, cfg.key, flowName), 600, cfg)]);
}

async function finish(req: Request, res: ServerResponse, cfg: Settings, url: URL) {
  const expiredFlow = cookie(flowName, '', 0, cfg);
  const flow = unseal<Login>(getCookie(req, flowName), cfg.key, flowName);
  const code = url.searchParams.get('code');
  if (!flow || !code || !equal(flow.state, url.searchParams.get('state') ?? '')) {
    redirect(res, '/museo/gestion?acceso=cancelado', [expiredFlow]);
    return;
  }
  try {
    const response = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(12000),
      headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: cfg.clientId, client_secret: cfg.clientSecret,
        redirect_uri: cfg.callback, code, code_verifier: flow.verifier,
      }),
    });
    const auth = await response.json() as { access_token?: string; expires_in?: number };
    if (!response.ok || !auth.access_token) throw new MuseumError(401, 'GitHub no completó el acceso.');
    const user = await verifyAdministrator(auth.access_token);
    const age = Math.min(maxSessionSeconds, auth.expires_in || maxSessionSeconds);
    const session: Session = { ...user, token: auth.access_token, exp: expiry(age) };
    redirect(res, '/museo/gestion', [expiredFlow, cookie(sessionName, seal(session, cfg.key, sessionName), age, cfg)]);
  } catch (error) {
    const status = error instanceof MuseumError ? error.status : 500;
    const reason = status === 403 ? 'sin-permiso' : status === 412 ? 'instalacion' : 'error';
    redirect(res, '/museo/gestion?acceso=' + reason, [expiredFlow]);
  }
}

function object(value: unknown) {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new MuseumError(400, 'Solicitud no válida.');
  return value as Record<string, unknown>;
}

function details(value: unknown): PhotoDetails {
  const { title, description, alt, collection, eventDate } = object(value);
  if (typeof title !== 'string' || typeof description !== 'string' || typeof alt !== 'string' ||
      typeof collection !== 'string' || typeof eventDate !== 'string') throw new MuseumError(400, 'La ficha no es válida.');
  return { title, description, alt, collection, eventDate };
}

async function body(req: Request) {
  if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const part of req) {
    const chunk = Buffer.from(part);
    size += chunk.length;
    if (size > 4_400_000) throw new MuseumError(413, 'La foto preparada supera el límite de carga.');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export default async function museumAdmin(req: Request, res: ServerResponse) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  try {
    const cfg = settings();
    const url = new URL(req.url || '/api/museum-admin', cfg.origin);
    const action = url.searchParams.get('action');
    if (req.method === 'GET' && action === 'start') return start(res, cfg);
    if (req.method === 'GET' && !action) return finish(req, res, cfg, url);
    if (req.method === 'POST' && req.headers.origin !== cfg.origin) throw new MuseumError(403, 'Origen no autorizado.');

    const current = unseal<Session>(getCookie(req, sessionName), cfg.key, sessionName);
    if (req.method === 'POST' && action === 'logout') {
      res.setHeader('Set-Cookie', cookie(sessionName, '', 0, cfg));
      return respond(res, 200, { ok: true });
    }
    if (!current || current.id !== adminId) throw new MuseumError(401, 'Inicia sesión como administrador del museo.');

    if (req.method === 'GET' && action === 'session') {
      return respond(res, 200, { user: current.login, photos: await managedPhotos(current.token) });
    }
    if (req.method === 'POST' && action === 'stage') {
      const photo = await stagePhoto(current.token, object(await body(req)));
      const proof = seal({ admin: current.id, photo, exp: expiry(1800) }, cfg.key, 'museum-photo');
      return respond(res, 200, { proof });
    }
    if (req.method === 'POST' && action === 'publish') {
      const { entries } = object(await body(req));
      if (!Array.isArray(entries) || entries.length < 1 || entries.length > 8) throw new MuseumError(400, 'Publica entre una y ocho fotos por vez.');
      const updates = entries.map(entry => {
        const { proof, existingId, details: raw } = object(entry);
        if (typeof proof === 'string' && existingId === undefined) {
          const staged = unseal<PhotoProof>(proof, cfg.key, 'museum-photo');
          if (!staged || staged.admin !== current.id) throw new MuseumError(400, 'La carga caducó. Prepara las fotos de nuevo.');
          return { details: details(raw), staged: staged.photo };
        }
        if (proof !== undefined || typeof existingId !== 'string' || !/^[a-z0-9-]{1,130}$/i.test(existingId))
          throw new MuseumError(400, 'La referencia de la foto no es válida.');
        return { details: details(raw), existingId };
      });
      return respond(res, 200, await publishPhotos(current.token, updates));
    }
    return respond(res, 404, { error: 'Operación desconocida.' });
  } catch (error) {
    const status = error instanceof MuseumError ? error.status : error instanceof SyntaxError ? 400 : 500;
    const message = error instanceof MuseumError ? error.message : 'No se pudo completar la operación. Intenta de nuevo.';
    return respond(res, status >= 400 && status <= 599 ? status : 502, { error: message });
  }
}
