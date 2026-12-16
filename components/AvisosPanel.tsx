'use client';

import { useEffect, useState } from 'react';

const PAGES = [
  { url: '/reservar', label: 'Reservar' },
  { url: '/menu', label: 'Menú' },
  { url: '/posadas', label: 'Posadas' },
  { url: '/sucursales', label: 'Sucursales' },
  { url: '/', label: 'Inicio' },
];

const PRESETS = [
  { title: 'Hoy hay karaoke en Arboledas 🎤', body: 'Miércoles de karaoke y pulque 2×1. Aparta tu mesa.', url: '/reservar' },
  { title: 'Viernes de karaoke en Centro 🎤', body: 'Hoy y mañana karaoke en Centro, con 2×1 en copeo.', url: '/reservar' },
  { title: 'Tu posada en El Agave 🎄', body: 'Paquetes Fin de Año para 4 a 10 personas. Aparta tu fecha.', url: '/posadas' },
  { title: 'Domingo de desayuno y birria 🌵', body: 'Abrimos a las 10 AM en Arboledas y Centro.', url: '/menu' },
];

const PIN_KEY = 'agave_avisos_pin';

export default function AvisosPanel() {
  const [pin, setPin] = useState('');
  const [authed, setAuthed] = useState(false);
  const [total, setTotal] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [url, setUrl] = useState('/reservar');
  const [status, setStatus] = useState<{ kind: 'ok' | 'error' | 'busy'; text: string } | null>(null);

  async function call(payload: Record<string, unknown>) {
    const res = await fetch('/api/push/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    return { status: res.status, data: await res.json().catch(() => ({})) };
  }

  async function login(p = pin) {
    setStatus({ kind: 'busy', text: 'Entrando…' });
    const { status: code, data } = await call({ pin: p, action: 'count' });
    if (code === 401) {
      setStatus({ kind: 'error', text: 'Clave incorrecta.' });
      return;
    }
    setAuthed(true);
    setTotal(data.ok ? data.total : null);
    setStatus(data.ok ? null : { kind: 'error', text: 'No se pudo leer cuántos tienen los avisos activados.' });
    try {
      sessionStorage.setItem(PIN_KEY, p);
    } catch {}
  }

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(PIN_KEY);
      if (saved) {
        setPin(saved);
        void login(saved);
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function send() {
    if (!confirm(`¿Mandar este aviso a ${total ?? 'todos los'} celulares?\n\n${title}\n${body}`)) return;
    setStatus({ kind: 'busy', text: 'Mandando…' });
    const { data } = await call({ pin, title, body, url });
    if (data.ok) {
      setStatus({ kind: 'ok', text: `Enviado a ${data.sent} de ${data.total} celulares.${data.removed ? ` ${data.removed} ya no tenían la app.` : ''}` });
      setTotal(data.total - (data.removed || 0));
    } else {
      setStatus({ kind: 'error', text: data.error || 'No se pudo mandar el aviso.' });
    }
  }

  if (!authed) {
    return (
      <form
        className="avisos-card"
        onSubmit={(e) => {
          e.preventDefault();
          void login();
        }}
      >
        <h1 className="avisos-title">Avisos de la app</h1>
        <label className="label" htmlFor="pin">Clave</label>
        <input id="pin" className="input" type="password" inputMode="numeric" autoComplete="current-password" value={pin} onChange={(e) => setPin(e.target.value)} />
        <button type="submit" className="btn btn-primary btn-lg btn-block">Entrar</button>
        {status && <p className={`avisos-status is-${status.kind}`}>{status.text}</p>}
      </form>
    );
  }

  return (
    <div className="avisos-card">
      <h1 className="avisos-title">Avisos de la app</h1>
      <p className="avisos-count">
        <strong>{total ?? '—'}</strong> celulares con avisos activados
      </p>

      <p className="label">Atajos</p>
      <div className="avisos-presets">
        {PRESETS.map((p) => (
          <button key={p.title} type="button" className="chip" onClick={() => { setTitle(p.title); setBody(p.body); setUrl(p.url); }}>
            {p.title}
          </button>
        ))}
      </div>

      <label className="label" htmlFor="t">Título</label>
      <input id="t" className="input" maxLength={60} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Hoy hay karaoke en Arboledas 🎤" />
      <label className="label" htmlFor="b">Mensaje</label>
      <textarea id="b" className="input" rows={3} maxLength={160} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Pulque 2×1 y karaoke desde las 8 PM." />
      <label className="label" htmlFor="u">Al tocarlo abre</label>
      <select id="u" className="input" value={url} onChange={(e) => setUrl(e.target.value)}>
        {PAGES.map((p) => <option key={p.url} value={p.url}>{p.label}</option>)}
      </select>

      <div className="avisos-preview" aria-label="Vista previa">
        <span>El Agave</span>
        <strong>{title || 'Título del aviso'}</strong>
        <p>{body || 'Mensaje del aviso'}</p>
      </div>

      <button type="button" className="btn btn-primary btn-lg btn-block" onClick={send} disabled={status?.kind === 'busy' || title.trim().length < 3 || body.trim().length < 3}>
        Mandar aviso
      </button>
      {status && <p className={`avisos-status is-${status.kind}`}>{status.text}</p>}
      <p className="avisos-note">Los miércoles, viernes y domingos a las 2 PM sale solo un aviso automático; no hace falta mandarlo aquí.</p>
    </div>
  );
}
