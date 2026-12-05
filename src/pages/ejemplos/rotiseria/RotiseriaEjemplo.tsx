import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './rotiseria.css';
import {
  IMG, NEGOCIO, MINDWAVE_WA, CATEGORIAS, CARTA, PAQUETES, CATERING_MIN_PERSONAS,
  REGLA, FAQ, ars, type Categoria, type Momento,
} from './data';

type Carrito = Record<string, number>;
type Aviso = { titulo: string; mensaje: string } | null;

const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .2-3.4-.7-2.9-1.1-4.7-4.1-4.8-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.1 1.4z" /></svg>
);

const isoEnDias = (dias: number) => {
  const d = new Date(Date.now() + dias * 864e5);
  return new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
};
const fechaLarga = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });

const RotiseriaEjemplo: React.FC = () => {
  const [cat, setCat] = useState<Categoria>('empanadas');
  const [carrito, setCarrito] = useState<Carrito>({});
  const [panel, setPanel] = useState(false);
  const [entrega, setEntrega] = useState<'retiro' | 'delivery'>('retiro');
  const [aviso, setAviso] = useState<Aviso>(null);
  const [scrolled, setScrolled] = useState(false);

  // Catering
  const [paquete, setPaquete] = useState('almuerzo');
  const [adultos, setAdultos] = useState(15);
  const [menores, setMenores] = useState(0);
  const [fecha, setFecha] = useState('');

  // ¿Cuántos pido?
  const [gAdultos, setGAdultos] = useState(8);
  const [gMenores, setGMenores] = useState(2);
  const [momento, setMomento] = useState<Momento>('comida');

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'La Esquina de Tere · Sitio de ejemplo por MindWave';
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=DM+Sans:wght@400;500;700&display=swap';
    document.head.appendChild(link);
    const meta = document.createElement('meta');
    meta.name = 'robots'; meta.content = 'noindex';
    document.head.appendChild(meta);
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    const prevTitle = 'MINDWAVE | Transformamos Ideas en Software';
    return () => { link.remove(); meta.remove(); document.title = prevTitle; window.removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => {
    if (!aviso) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setAviso(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [aviso]);

  const sumar = (id: string, n = 1) =>
    setCarrito(c => {
      const v = Math.max(0, (c[id] || 0) + n);
      const next = { ...c, [id]: v };
      if (!v) delete next[id];
      return next;
    });

  const items = useMemo(
    () => Object.entries(carrito).map(([id, q]) => ({ p: CARTA.find(x => x.id === id)!, q })),
    [carrito],
  );
  const unidades = items.reduce((a, i) => a + i.q, 0);
  const total = items.reduce((a, i) => a + i.p.precio * i.q, 0);

  const pq = PAQUETES.find(p => p.id === paquete)!;
  const minFecha = isoEnDias(Math.ceil(NEGOCIO.anticipacionCatering / 24));
  const personas = adultos + menores;
  const totalCatering = pq.porPersona * (adultos + menores * 0.5);
  const fechaOk = fecha !== '' && fecha >= minFecha;
  const cateringOk = personas >= CATERING_MIN_PERSONAS && fechaOk;

  const regla = REGLA[momento];
  const sugeridas = gAdultos * regla.porAdulto + gMenores * regla.porMenor;
  const docenas = Math.max(1, Math.ceil(sugeridas / 12));

  const enviarPedido = () => {
    const lineas = items.map(i => `• ${i.q} × ${i.p.nombre} (${ars(i.p.precio * i.q)})`).join('\n');
    setAviso({
      titulo: 'Así le llegaría el pedido al comercio',
      mensaje: `Hola Tere! Quiero hacer este pedido:\n${lineas}\nTotal: ${ars(total)}\nEntrega: ${entrega === 'retiro' ? 'retiro en el local' : 'delivery'}`,
    });
  };
  const enviarCatering = () => {
    setAviso({
      titulo: 'Así le llegaría la consulta de catering',
      mensaje: `Hola Tere! Quiero cotizar catering "${pq.nombre}" para ${adultos} adultos${menores ? ` y ${menores} menores` : ''} el ${fechaLarga(fecha)}.\nEstimado según la web: ${ars(totalCatering)}`,
    });
  };

  const waMindwave = `https://wa.me/${MINDWAVE_WA}?text=${encodeURIComponent('Hola MindWave! Vi el sitio de ejemplo de rotisería y quiero uno así para mi comercio.')}`;

  return (
    <div className="ret">
      {/* Banda fija: sitio de ejemplo */}
      <div className="ret-demo" role="note">
        <span><b>Sitio de ejemplo</b><span className="ret-demo-long"> · comercio ficticio hecho por MindWave</span></span>
        <span className="ret-demo-links">
          <Link to="/">Volver a MindWave</Link>
          <a href={waMindwave} target="_blank" rel="noopener">Quiero uno así</a>
        </span>
      </div>

      <div className="ret-bar">
        Catering con <b>{NEGOCIO.anticipacionCatering} h de anticipación</b> · {NEGOCIO.cerrado}
      </div>

      <nav className={`ret-nav${scrolled ? ' is-scrolled' : ''}`} aria-label="Principal">
        <div className="ret-wrap ret-nav-in">
          <a className="ret-brand" href="#inicio"><span className="ret-logo" aria-hidden="true">T</span>{NEGOCIO.nombre}</a>
          <ul>
            <li><a href="#carta">Carta</a></li>
            <li><a href="#catering">Catering</a></li>
            <li><a href="#cuantos">¿Cuántos pido?</a></li>
            <li><a href="#preguntas">Preguntas</a></li>
          </ul>
          <button className="ret-btn ret-btn-main ret-cart-btn" onClick={() => setPanel(true)} aria-label={`Ver pedido, ${unidades} productos`}>
            Mi pedido{unidades > 0 && <span className="ret-badge">{unidades}</span>}
          </button>
        </div>
      </nav>

      <header className="ret-hero" id="inicio">
        <div className="ret-wrap ret-hero-grid">
          <div>
            <span className="ret-eyebrow">{NEGOCIO.rubro} · {NEGOCIO.ciudad}</span>
            <h1>Comida casera <em>para llevar</em> a tu mesa</h1>
            <p className="ret-lead">Empanadas, pollo al spiedo, pastas y tartas. Mirá los precios, armá tu pedido y mandalo por WhatsApp en un minuto.</p>
            <div className="ret-cta">
              <a className="ret-btn ret-btn-main" href="#carta">Ver la carta</a>
              <a className="ret-btn ret-btn-ghost" href="#catering">Cotizar catering</a>
            </div>
            <ul className="ret-chips">
              <li>🕒 {NEGOCIO.horario}</li>
              <li>🛵 Delivery y retiro</li>
              <li>💲 Precios a la vista</li>
            </ul>
          </div>
          <div className="ret-hero-img">
            <img src={`${IMG}/empanadas.webp`} alt="Empanadas al horno sobre tabla de madera" width={1400} height={934} />
            <img src={`${IMG}/pollo.webp`} alt="Pollo al spiedo dorado" width={1400} height={931} loading="lazy" />
            <div className="ret-hero-note">Hoy: <b>docena surtida {ars(CARTA.find(p => p.id === 'emp-docena')!.precio)}</b></div>
          </div>
        </div>
      </header>

      {/* Carta */}
      <section id="carta" className="ret-sec">
        <div className="ret-wrap">
          <span className="ret-eyebrow">Carta</span>
          <h2>Elegí, sumá y pedí</h2>
          <p className="ret-sub">Precios ilustrativos, actualizados al {NEGOCIO.preciosAl}. Tocá <b>+</b> para sumar al pedido.</p>

          <div className="ret-tabs" role="tablist" aria-label="Categorías">
            {CATEGORIAS.map(c => (
              <button key={c.id} role="tab" aria-selected={cat === c.id} className={cat === c.id ? 'on' : ''} onClick={() => setCat(c.id)}>
                {c.label}
              </button>
            ))}
          </div>

          <div className="ret-menu" role="tabpanel">
            {CARTA.filter(p => p.cat === cat).map(p => (
              <article key={p.id} className={`ret-item${p.img ? '' : ' no-img'}`}>
                {p.img && <img src={`${IMG}/${p.img}.webp`} alt={p.nombre} loading="lazy" />}
                <div className="ret-item-body">
                  {p.tag && <span className="ret-tag">{p.tag}</span>}
                  <h3>{p.nombre}</h3>
                  <p>{p.desc}</p>
                  {p.rinde && <p className="ret-rinde">Rinde: {p.rinde}</p>}
                  <div className="ret-item-foot">
                    <span className="ret-price">{ars(p.precio)} <small>{p.unidad}</small></span>
                    <div className="ret-stepper">
                      {carrito[p.id] ? (
                        <>
                          <button onClick={() => sumar(p.id, -1)} aria-label={`Quitar ${p.nombre}`}>−</button>
                          <output aria-live="polite">{carrito[p.id]}</output>
                        </>
                      ) : null}
                      <button className="add" onClick={() => sumar(p.id)} aria-label={`Sumar ${p.nombre}`}>+</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Catering */}
      <section id="catering" className="ret-sec ret-dark">
        <div className="ret-wrap">
          <span className="ret-eyebrow">Catering</span>
          <h2>Para tu evento, con precio por persona</h2>
          <p className="ret-sub">Elegí un paquete, decinos cuántos son y te mostramos el estimado al instante. Mínimo {CATERING_MIN_PERSONAS} personas, con {NEGOCIO.anticipacionCatering} h de anticipación.</p>

          <div className="ret-packs" role="radiogroup" aria-label="Paquetes de catering">
            {PAQUETES.map(p => (
              <button key={p.id} role="radio" aria-checked={paquete === p.id} className={`ret-pack${paquete === p.id ? ' on' : ''}${p.destacado ? ' star' : ''}`} onClick={() => setPaquete(p.id)}>
                {p.destacado && <span className="ret-tag">Más elegido</span>}
                <h3>{p.nombre}</h3>
                <p className="ret-pack-price">{ars(p.porPersona)} <small>por persona</small></p>
                <p className="ret-pack-ideal">{p.ideal}</p>
                <ul>{p.incluye.map(i => <li key={i}>{i}</li>)}</ul>
              </button>
            ))}
          </div>

          <div className="ret-quote">
            <div className="ret-fields">
              <label>Adultos
                <input type="number" min={0} max={300} value={adultos} onChange={e => setAdultos(Math.max(0, +e.target.value || 0))} />
              </label>
              <label>Menores (5 a 12 años, 50 %)
                <input type="number" min={0} max={300} value={menores} onChange={e => setMenores(Math.max(0, +e.target.value || 0))} />
              </label>
              <label>Fecha del evento
                <input type="date" min={minFecha} value={fecha} onChange={e => setFecha(e.target.value)} aria-describedby="ret-fecha-help" />
                <span id="ret-fecha-help" className={`ret-help${fecha && !fechaOk ? ' err' : ''}`}>
                  {fecha && !fechaOk ? `Necesitamos al menos ${NEGOCIO.anticipacionCatering} h: la primera fecha posible es ${fechaLarga(minFecha)}.` : `Desde el ${fechaLarga(minFecha)}.`}
                </span>
              </label>
            </div>
            <div className="ret-total">
              <span>Estimado {pq.nombre}</span>
              <b>{ars(totalCatering)}</b>
              <small>{personas} personas · precio final a confirmar</small>
              {personas < CATERING_MIN_PERSONAS && <small className="err">El mínimo es {CATERING_MIN_PERSONAS} personas.</small>}
              <button className="ret-btn ret-btn-wa" disabled={!cateringOk} onClick={enviarCatering}><WaIcon />Consultar por WhatsApp</button>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Cuántos pido? */}
      <section id="cuantos" className="ret-sec">
        <div className="ret-wrap ret-calc">
          <div>
            <span className="ret-eyebrow">Guía rápida</span>
            <h2>¿Cuántas empanadas pido?</h2>
            <p className="ret-sub">Contanos cuántos son y qué tipo de comida es. Te sugerimos la cantidad en docenas, para que no falte ni sobre.</p>
            <div className="ret-fields">
              <label>Adultos
                <input type="number" min={0} max={200} value={gAdultos} onChange={e => setGAdultos(Math.max(0, +e.target.value || 0))} />
              </label>
              <label>Chicos
                <input type="number" min={0} max={200} value={gMenores} onChange={e => setGMenores(Math.max(0, +e.target.value || 0))} />
              </label>
            </div>
            <fieldset className="ret-moments">
              <legend>¿Qué es?</legend>
              {(Object.keys(REGLA) as Momento[]).map(m => (
                <label key={m} className={momento === m ? 'on' : ''}>
                  <input type="radio" name="momento" checked={momento === m} onChange={() => setMomento(m)} />
                  <b>{REGLA[m].label}</b><span>{REGLA[m].ayuda}</span>
                </label>
              ))}
            </fieldset>
          </div>
          <div className="ret-result" aria-live="polite">
            <span>Te sugerimos</span>
            <b>{docenas} {docenas === 1 ? 'docena' : 'docenas'}</b>
            <small>≈ {sugeridas} empanadas · {regla.porAdulto} por adulto, {regla.porMenor} por chico</small>
            <p>{ars(docenas * CARTA.find(p => p.id === 'emp-docena')!.precio)} en docenas surtidas</p>
            <button className="ret-btn ret-btn-main" onClick={() => { sumar('emp-docena', docenas); setPanel(true); }}>Sumar {docenas} al pedido</button>
            <em>Regla orientativa: en un sitio real la define el comercio.</em>
          </div>
        </div>
      </section>

      {/* Preguntas */}
      <section id="preguntas" className="ret-sec ret-soft">
        <div className="ret-wrap ret-faq-grid">
          <div>
            <span className="ret-eyebrow">Preguntas frecuentes</span>
            <h2>Antes de pedir</h2>
            <dl className="ret-info">
              <div><dt>Dirección</dt><dd>{NEGOCIO.direccion}</dd></div>
              <div><dt>Horario</dt><dd>{NEGOCIO.horario}<br />{NEGOCIO.cerrado}</dd></div>
              <div><dt>Anticipación</dt><dd>Carta del día: en el momento · Catering: {NEGOCIO.anticipacionCatering} h</dd></div>
            </dl>
          </div>
          <div className="ret-faq">
            {FAQ.map(f => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <footer className="ret-foot">
        <div className="ret-wrap">
          <span>© {new Date().getFullYear()} {NEGOCIO.nombre} · comercio ficticio</span>
          <span>Fotos: <a href="https://www.pexels.com/license/" target="_blank" rel="noopener">Pexels</a> · Sitio de ejemplo por <Link to="/">MindWave</Link></span>
        </div>
      </footer>

      {/* Barra inferior de pedido (mobile y desktop) */}
      {unidades > 0 && !panel && (
        <button className="ret-sticky" onClick={() => setPanel(true)}>
          <span>{unidades} {unidades === 1 ? 'producto' : 'productos'} · <b>{ars(total)}</b></span>
          <span>Ver pedido →</span>
        </button>
      )}

      {/* Panel del pedido */}
      {panel && (
        <div className="ret-overlay" onClick={() => setPanel(false)}>
          <aside className="ret-panel" role="dialog" aria-modal="true" aria-label="Tu pedido" onClick={e => e.stopPropagation()}>
            <header><h3>Tu pedido</h3><button className="ret-x" onClick={() => setPanel(false)} aria-label="Cerrar">×</button></header>
            {items.length === 0 ? (
              <p className="ret-empty">Todavía no sumaste nada. <a href="#carta" onClick={() => setPanel(false)}>Ver la carta</a></p>
            ) : (
              <>
                <ul className="ret-lines">
                  {items.map(({ p, q }) => (
                    <li key={p.id}>
                      <div><b>{p.nombre}</b><small>{ars(p.precio)} {p.unidad}</small></div>
                      <div className="ret-stepper">
                        <button onClick={() => sumar(p.id, -1)} aria-label={`Quitar ${p.nombre}`}>−</button>
                        <output>{q}</output>
                        <button className="add" onClick={() => sumar(p.id)} aria-label={`Sumar ${p.nombre}`}>+</button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="ret-seg" role="radiogroup" aria-label="Entrega">
                  {(['retiro', 'delivery'] as const).map(m => (
                    <button key={m} role="radio" aria-checked={entrega === m} className={entrega === m ? 'on' : ''} onClick={() => setEntrega(m)}>
                      {m === 'retiro' ? 'Retiro en el local' : 'Delivery'}
                    </button>
                  ))}
                </div>
                <div className="ret-sum"><span>Total</span><b>{ars(total)}</b></div>
                <button className="ret-btn ret-btn-wa ret-full" onClick={enviarPedido}><WaIcon />Enviar pedido por WhatsApp</button>
              </>
            )}
          </aside>
        </div>
      )}

      {/* Aviso: esto es un ejemplo */}
      {aviso && (
        <div className="ret-overlay center" onClick={() => setAviso(null)}>
          <div className="ret-modal" role="dialog" aria-modal="true" aria-labelledby="ret-aviso-t" onClick={e => e.stopPropagation()}>
            <span className="ret-eyebrow">Sitio de ejemplo</span>
            <h3 id="ret-aviso-t">{aviso.titulo}</h3>
            <pre className="ret-msg">{aviso.mensaje}</pre>
            <p>Este comercio no existe, así que el mensaje no se envía. En un sitio real le llega así, armado, al WhatsApp del negocio.</p>
            <p><b>¿Querés uno así para tu comercio?</b></p>
            <div className="ret-cta">
              <a className="ret-btn ret-btn-wa" href={waMindwave} target="_blank" rel="noopener"><WaIcon />Hablar con MindWave</a>
              <button className="ret-btn ret-btn-ghost" onClick={() => setAviso(null)} autoFocus>Seguir mirando</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RotiseriaEjemplo;
