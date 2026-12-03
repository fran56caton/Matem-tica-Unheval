import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowUpRight, ImagePlus, LogOut, X } from 'lucide-react';
import { photoCollections, type MuseumPhoto, type PhotoDetails } from '../lib/museumPhotoData';
import { endMuseumSession, getMuseumSession, MuseumAccessError, museumSignIn, prepareMuseumPhoto, publishMuseumPhotos, type PreparedPhoto } from '../lib/museumPublisher';
import './MuseumAdmin.css';

const archivePath = '/museo/recorrido/';
const maxBatch = 8;
const accessMessages: Record<string, string> = {
  'sin-permiso': 'La cuenta seleccionada no está autorizada para administrar el museo.',
  instalacion: 'La aplicación de GitHub necesita estar instalada en el repositorio del museo.',
  cancelado: 'No se completó el inicio de sesión. Prueba de nuevo.',
  error: 'GitHub no pudo completar el inicio de sesión. Prueba de nuevo.',
};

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
  const uploadInput = useRef<HTMLInputElement>(null);
  const editor = useRef<HTMLElement>(null);
  const [user, setUser] = useState('');
  const [checking, setChecking] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [photos, setPhotos] = useState<MuseumPhoto[]>([]);
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [alert, setAlert] = useState('');
  const [commit, setCommit] = useState('');
  const [updatedIds, setUpdatedIds] = useState<string[]>([]);
  const editing = Boolean(drafts[0]?.existingId);
  const searchTerm = search.trim().toLocaleLowerCase('es');
  const visiblePhotos = photos.filter(photo => `${photo.title} ${photo.collection} ${photo.eventDate} ${photo.year ?? ''}`
    .toLocaleLowerCase('es').includes(searchTerm));

  useEffect(() => {
    let active = true;
    const url = new URL(location.href);
    const outcome = url.searchParams.get('acceso');
    if (outcome) {
      setAlert(accessMessages[outcome] ?? accessMessages.error);
      url.searchParams.delete('acceso');
      history.replaceState(history.state, '', url);
    }
    getMuseumSession().then(
      ({ user, photos }) => { if (active) { setUser(user); setPhotos(photos); } },
      (error) => {
        if (!active) return;
        if (error instanceof MuseumAccessError && error.status === 503) setConfigured(false);
        if (!(error instanceof MuseumAccessError) || error.status !== 401) setAlert(errorText(error));
      },
    ).finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, []);

  async function disconnect() {
    setBusy(true);
    try {
      await endMuseumSession();
      setUser('');
      setDrafts([]);
      setPhotos([]);
      setSearch('');
      setNotice('');
      setAlert('');
      setCommit('');
      setUpdatedIds([]);
    } catch (error) { setAlert(errorText(error)); }
    finally { setBusy(false); }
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
    setUpdatedIds([]);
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
    setUpdatedIds([]);
    try {
      const result = await publishMuseumPhotos(drafts);
      setPhotos(result.photos);
      setDrafts([]);
      setCommit(result.commit);
      setUpdatedIds(result.updatedIds);
      setNotice(editing ? 'Ficha actualizada en GitHub. Vercel actualizará el museo.'
        : `Fotos enviadas a GitHub: ${drafts.length}. Vercel actualizará el museo.`);
    } catch (error) {
      if (error instanceof MuseumAccessError && error.status === 401) setUser('');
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
            <h2 id="museum-admin-access">Acceso del administrador</h2>
            <p>Usa la cuenta de GitHub autorizada para editar fichas y publicar fotografías.</p>
            {checking ? <p role="status">Comprobando la sesión…</p> : configured && (
              <a className="museum-admin__primary museum-admin__sign-in" href={museumSignIn}>
                Iniciar sesión con GitHub <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
            {alert && <p role="alert" className="museum-admin__alert">{alert}</p>}
          </section>
        ) : (
          <>
            <p className="museum-admin__account">Administrador · <strong>{user}</strong></p>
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
                            {draft.details.collection && !photoCollections.some(([name]) => name === draft.details.collection) &&
                              <option>{draft.details.collection}</option>}
                            {photoCollections.map(([collection]) => <option key={collection}>{collection}</option>)}
                          </select></label>
                          <label>Fecha de la actividad <input type="date" min="1900-01-01" max="9999-12-31" required={!draft.existingId} value={draft.details.eventDate}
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
              {updatedIds.length > 0 && <a className="museum-admin__commit" href={`${archivePath}#pieza=${updatedIds[0]}`}>
                Abrir la primera ficha en el museo <ArrowUpRight size={16} aria-hidden="true" />
              </a>}
            </section>
            <section className="museum-admin__catalog" aria-labelledby="museum-admin-published">
              <h2 id="museum-admin-published">Fotos del museo</h2>
              <label className="museum-admin__search">Buscar por título, colección o año
                <input type="search" value={search} onChange={event => setSearch(event.currentTarget.value)} />
              </label>
              {visiblePhotos.length ? (
                <ul>
                  {visiblePhotos.map((photo) => (
                    <li key={photo.id}>
                      <img src={archivePath + photo.thumb} alt="" width="92" height="64" loading="lazy" decoding="async" />
                      <div><a href={`${archivePath}#pieza=${photo.id}`}>{photo.title}</a><p>{photo.collection}
                        {photo.eventDate ? <> · <time dateTime={photo.eventDate}>{photo.eventDate}</time></> : photo.year ? ` · ${photo.year}` : ''}</p></div>
                      <button type="button" className="museum-admin__button" disabled={busy || Boolean(drafts.length)}
                        aria-label={`Editar ${photo.title}`} onClick={() => edit(photo)}>Editar ficha</button>
                    </li>
                  ))}
                </ul>
              ) : <p>{searchTerm ? 'No se encontraron fotos con esa búsqueda.' : 'Las fotos publicadas aparecerán en esta lista.'}</p>}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
