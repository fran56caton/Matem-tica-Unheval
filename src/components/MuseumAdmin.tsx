import { useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowUpRight, ImagePlus, LogOut, X } from 'lucide-react';
import { photoCollections, type MuseumPhoto, type PhotoDetails } from '../lib/museumPhotoData';
import { checkMuseumAccess, getManagedPhotos, prepareMuseumPhoto, publishMuseumPhotos, type PreparedPhoto } from '../lib/museumPublisher';
import './MuseumAdmin.css';

const archivePath = '/museo/recorrido/';
const tokenSetup = 'https://github.com/settings/personal-access-tokens/new?name=Museo%20UNHEVAL&target_name=fran56caton&contents=write';
const maxBatch = 8;

type Draft = {
  id: string;
  details: PhotoDetails;
  preview: string;
  prepared?: PreparedPhoto;
  existingId?: string;
};

function todayInLima() {
  const pieces = new Intl.DateTimeFormat('es-PE', {
    timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date());
  return ['year', 'month', 'day'].map((type) => pieces.find((part) => part.type === type)?.value).join('-');
}

function errorText(error: unknown) {
  return error instanceof Error ? error.message : 'La operación no pudo completarse.';
}

export function MuseumAdmin() {
  const tokenInput = useRef<HTMLInputElement>(null);
  const uploadInput = useRef<HTMLInputElement>(null);
  const editor = useRef<HTMLElement>(null);
  const session = useRef('');
  const [user, setUser] = useState('');
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [photos, setPhotos] = useState<MuseumPhoto[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [alert, setAlert] = useState('');
  const [commit, setCommit] = useState('');
  const editing = Boolean(drafts[0]?.existingId);

  async function connect(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const input = tokenInput.current;
    const token = input?.value.trim() ?? '';
    if (input) input.value = '';
    setAlert('');
    setBusy(true);
    try {
      const actor = await checkMuseumAccess(token);
      const items = await getManagedPhotos(token);
      session.current = token;
      setPhotos(items);
      setUser(actor);
    } catch (error) {
      setAlert(errorText(error));
    } finally {
      setBusy(false);
    }
  }

  function disconnect() {
    session.current = '';
    setUser('');
    setDrafts([]);
    setPhotos([]);
    setNotice('');
    setAlert('');
    setCommit('');
  }

  async function addFiles(fileList: FileList | null) {
    if (!fileList?.length || busy) return;
    const available = maxBatch - drafts.length;
    const selected = [...fileList];
    if (uploadInput.current) uploadInput.current.value = '';
    setAlert('');
    setNotice('');
    setBusy(true);
    const incoming: Draft[] = [];
    const errors: string[] = [];
    const seen = new Set([...drafts, ...photos].map(({ id }) => id));
    try {
      for (const file of selected.slice(0, available)) {
        try {
          const prepared = await prepareMuseumPhoto(file);
          if (seen.has(prepared.id)) {
            errors.push(`${file.name} ya está en la selección o en el museo.`);
            continue;
          }
          seen.add(prepared.id);
          incoming.push({
            id: prepared.id, preview: prepared.preview, prepared,
            details: {
              title: file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim().slice(0, 100),
              description: '', alt: '', collection: '', eventDate: todayInLima(),
            },
          });
        } catch (error) {
          errors.push(`${file.name}: ${errorText(error)}`);
        }
      }
      if (selected.length > available) errors.push('El lote admite hasta ocho fotos.');
      if (errors.length) setAlert(errors.join(' '));
      setDrafts((current) => [...current, ...incoming]);
      if (incoming.length) setNotice(`Fotos preparadas: ${incoming.length}.`);
    } finally {
      setBusy(false);
    }
  }

  function changeDetails(id: string, update: Partial<PhotoDetails>) {
    setDrafts((items) => items.map((draft) => draft.id === id ? { ...draft, details: { ...draft.details, ...update } } : draft));
  }

  function edit(photo: MuseumPhoto) {
    setNotice('');
    setAlert('');
    setCommit('');
    setDrafts([{ id: photo.id, existingId: photo.id, details: photo, preview: archivePath + photo.thumb }]);
    editor.current?.scrollIntoView({ block: 'start' });
  }

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!drafts.length || busy) return;
    setBusy(true);
    setAlert('');
    setNotice('');
    setCommit('');
    try {
      const result = await publishMuseumPhotos(session.current, drafts);
      setPhotos(result.photos);
      setDrafts([]);
      setCommit(result.commit);
      setNotice(editing ? 'Ficha actualizada en GitHub. Vercel actualizará el museo.'
        : `Fotos enviadas a GitHub: ${drafts.length}. Vercel actualizará el museo.`);
    } catch (error) {
      setAlert(errorText(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="museum-admin">
      <div className="museum-admin__wrap">
        <header className="museum-admin__header">
          <a href="/museo" className="museum-admin__back"><ArrowLeft size={17} aria-hidden="true" /> Volver al museo</a>
          {user && <button type="button" className="museum-admin__button" onClick={disconnect} disabled={busy}><LogOut size={17} aria-hidden="true" /> Cerrar sesión</button>}
        </header>
        <h1>Gestión de fotos del museo</h1>
        {!user ? (
          <section className="museum-admin__access" aria-labelledby="museum-admin-access">
            <h2 id="museum-admin-access">Acceso de edición</h2>
            <p>Usa un token de GitHub limitado al repositorio Matem-tica-Unheval, con el permiso Contents de lectura y escritura.</p>
            <a href={tokenSetup} rel="noreferrer" target="_blank">Crear token en GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
            <form onSubmit={connect} className="museum-admin__login">
              <label htmlFor="museum-editor-token">Token de GitHub</label>
              <input id="museum-editor-token" ref={tokenInput} type="password" autoComplete="off" autoCapitalize="none"
                spellCheck={false} required disabled={busy} />
              <button type="submit" className="museum-admin__primary" disabled={busy}>{busy ? 'Verificando…' : 'Entrar al panel'}</button>
            </form>
            {alert && <p role="alert" className="museum-admin__alert">{alert}</p>}
          </section>
        ) : (
          <>
            <p className="museum-admin__account">Sesión de GitHub · <strong>{user}</strong></p>
            <section ref={editor} aria-labelledby="museum-admin-editor">
              <div className="museum-admin__editor-head">
                <div>
                  <h2 id="museum-admin-editor">{editing ? 'Editar la ficha' : 'Subir fotografías'}</h2>
                  <p>JPG, PNG o WebP. Hasta ocho fotos por lote y 12 MB por archivo.</p>
                </div>
                {!editing && (
                  <>
                    <input ref={uploadInput} type="file" multiple accept="image/jpeg,image/png,image/webp" hidden
                      aria-label="Archivos de fotos" onChange={(event) => void addFiles(event.currentTarget.files)} />
                    <button type="button" className="museum-admin__primary" disabled={busy || drafts.length >= maxBatch}
                      onClick={() => uploadInput.current?.click()}><ImagePlus size={19} aria-hidden="true" /> Elegir fotos</button>
                  </>
                )}
              </div>
              {drafts.length > 0 && (
                <form onSubmit={publish} className="museum-admin__drafts">
                  {drafts.map((draft) => (
                    <fieldset key={draft.id} disabled={busy}>
                      <legend>{draft.details.title || 'Foto sin título'}</legend>
                      <div className="museum-admin__draft-body">
                        <img src={draft.preview} alt="" />
                        <div className="museum-admin__fields">
                          <label>Título <input maxLength={100} required value={draft.details.title}
                            onChange={(event) => changeDetails(draft.id, { title: event.currentTarget.value })} /></label>
                          <label>Texto alternativo <input maxLength={150} required value={draft.details.alt}
                            onChange={(event) => changeDetails(draft.id, { alt: event.currentTarget.value })} /></label>
                          <label><span id={`coleccion-${draft.id}`}>Colección</span>
                            <select aria-labelledby={`coleccion-${draft.id}`} required value={draft.details.collection}
                            onChange={(event) => changeDetails(draft.id, { collection: event.currentTarget.value })}>
                            <option value="">Elige una colección</option>
                            {photoCollections.map(([collection]) => <option key={collection}>{collection}</option>)}
                          </select></label>
                          <label>Fecha de la actividad <input type="date" min="1900-01-01" max="9999-12-31" required value={draft.details.eventDate}
                            onChange={(event) => changeDetails(draft.id, { eventDate: event.currentTarget.value })} /></label>
                          <label className="museum-admin__full">Descripción <textarea rows={2} maxLength={350} value={draft.details.description}
                            onChange={(event) => changeDetails(draft.id, { description: event.currentTarget.value })} /></label>
                          <button type="button" className="museum-admin__button" onClick={() => {
                            setDrafts((items) => items.filter(({ id }) => id !== draft.id));
                            setNotice('');
                          }}><X size={16} aria-hidden="true" /> {editing ? 'Cancelar edición' : 'Quitar foto'}</button>
                        </div>
                      </div>
                    </fieldset>
                  ))}
                  <div className="museum-admin__publish">
                    <p>Las imágenes y sus fichas se publicarán en el museo público.</p>
                    <button type="submit" className="museum-admin__primary" disabled={busy}>
                      {busy ? 'Publicando…' : editing ? 'Guardar ficha' : `Publicar fotos (${drafts.length})`}
                    </button>
                  </div>
                </form>
              )}
              {notice && <p role="status" className="museum-admin__notice">{notice}</p>}
              {alert && <p role="alert" className="museum-admin__alert">{alert}</p>}
              {commit && <a className="museum-admin__commit" href={`https://github.com/fran56caton/Matem-tica-Unheval/commit/${commit}`} target="_blank" rel="noreferrer">
                Ver publicación en GitHub <ArrowUpRight size={16} aria-hidden="true" />
              </a>}
            </section>
            <section className="museum-admin__catalog" aria-labelledby="museum-admin-published">
              <h2 id="museum-admin-published">Fotos publicadas desde el panel</h2>
              {photos.length ? (
                <ul>
                  {photos.map((photo) => (
                    <li key={photo.id}>
                      <div><strong>{photo.title}</strong><p>{photo.collection} · <time dateTime={photo.eventDate}>{photo.eventDate}</time></p></div>
                      <button type="button" className="museum-admin__button" disabled={busy || Boolean(drafts.length)}
                        aria-label={`Editar ${photo.title}`} onClick={() => edit(photo)}>Editar ficha</button>
                    </li>
                  ))}
                </ul>
              ) : <p>Las fotos que publiques desde aquí aparecerán en esta lista.</p>}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
