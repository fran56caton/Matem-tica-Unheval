import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { museumMedia } from './MuseumEntrance';

export function IntranetLogin() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [status, setStatus] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setPasswordVisible(false);
    setStatus('El inicio de sesión de la intranet aún está por habilitar.');
  }

  return (
    <main className="intranet" aria-labelledby="intranet-title">
      <section className="intranet__panel">
        <Link className="intranet__back" to="/"><ArrowLeft size={17} aria-hidden="true" /> Volver a la web</Link>
        <div className="intranet__identity">
          <img src={`${museumMedia}logo-escuela.webp`} alt="" width="54" height="62" />
          <span>Matemática y Física<br /><small>UNHEVAL</small></span>
        </div>
        <h1 id="intranet-title">Iniciar sesión</h1>
        <form className="intranet__form" onSubmit={handleSubmit}>
          <label htmlFor="intranet-user">Usuario institucional</label>
          <input id="intranet-user" autoComplete="username" autoCapitalize="none" spellCheck={false} required />
          <label htmlFor="intranet-password">Contraseña</label>
          <div className="intranet__password">
            <input id="intranet-password" type={passwordVisible ? 'text' : 'password'} autoComplete="current-password" required />
            <button type="button" aria-label={passwordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              aria-controls="intranet-password" onClick={() => setPasswordVisible(visible => !visible)}>
              {passwordVisible ? <EyeOff size={19} aria-hidden="true" /> : <Eye size={19} aria-hidden="true" />}
            </button>
          </div>
          <button type="submit" className="intranet__submit">Ingresar</button>
          <p className="intranet__status" role="status">{status}</p>
        </form>
        <a className="intranet__back" href="/museo/gestion">Gestión de fotos del museo</a>
      </section>
    </main>
  );
}
