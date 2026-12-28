import { useEffect, useState } from "react";
import {
  Shirt, Footprints, PartyPopper, Waves, CakeSlice, Heart, MessageCircle, Video, ClipboardCheck, FileText,
  Sparkles, Flower2, Droplets, CalendarHeart, Check, Plus, Menu, X,
} from "lucide-react";
import Metal from "./Metal.jsx";
import "./styles.css";

const TEL = "5491127473914";
const wa = (t) => `https://wa.me/${TEL}?text=${encodeURIComponent(t + " ¿Me pasan un presupuesto?")}`;
const GENERAL = wa("Hola Fenz, quiero una página web para mi negocio.");
const IG = "https://instagram.com/fenz.sitiosdigitales";
const pesos = (n) => "$ " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const Out = ({ href, className = "btn", children, ...r }) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer" {...r}>{children}</a>
);

const WhatsApp = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/* ─── Encabezado ─────────────────────────────────────────────── */
const NAV = [["#trabajos", "Trabajos"], ["#proba", "Probá el tuyo"], ["#cuenta", "Hacé la cuenta"], ["#servicios", "Servicios"], ["#dudas", "Dudas"]];

function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const s = () => setSolid(scrollY > innerHeight * 0.8);
    const k = (e) => e.key === "Escape" && setOpen(false);
    s();
    addEventListener("scroll", s, { passive: true });
    addEventListener("keydown", k);
    return () => { removeEventListener("scroll", s); removeEventListener("keydown", k); };
  }, []);
  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; }, [open]);
  return (
    <header className={"top" + (solid ? " solid" : "") + (open ? " open" : "")}>
      <a className="logo" href="#inicio" onClick={() => setOpen(false)}>Fenz</a>
      <nav id="menu" aria-label="Secciones">
        {NAV.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <Out href={GENERAL} className="btn mini">Presupuesto gratis</Out>
      </nav>
      <button className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="wrap">
        <h1>Tu local cierra.<br />Tu web sigue vendiendo.</h1>
        <p>Te piden fecha, turno o precio a las once de la noche. Hacemos la web que responde por vos.</p>
        <div className="acts">
          <Out href={GENERAL}><WhatsApp />Quiero mi presupuesto gratis</Out>
          <a className="txt" href="#trabajos">Ver trabajos</a>
        </div>
      </div>
    </section>
  );
}

/* ─── Calculadora ────────────────────────────────────────────── */
function Cuenta() {
  const [c, setC] = useState(3);
  const [k, setK] = useState(1);
  const [v, setV] = useState("900000");
  const mes = (c * k / 10) * (Number(v) || 0) * 52 / 12;
  const range = (id, label, val, set, max) => (
    <div className="rng">
      <label htmlFor={id}>{label}</label><output htmlFor={id}>{val}</output>
      <input id={id} type="range" min="1" max={max} value={val} style={{ "--p": ((val - 1) / (max - 1)) * 100 + "%" }} onChange={(e) => set(+e.target.value)} />
    </div>
  );
  return (
    <section className="cuenta" id="cuenta">
      <div className="wrap">
        <div className="lead">
          <h2>¿Cuánta plata se te va por no tener web?</h2>
          <ul>
            <li>Te piden una fecha a las 23. Contestás a las 10. Ya reservaron en otro lado.</li>
            <li>Te buscan en Google y aparece tu competencia.</li>
            <li>Se te va el día contestando “¿precio?” y “¿tenés lugar?”.</li>
          </ul>
        </div>
        <div className="calc">
          <div className="ins">
            {range("consultas", "Consultas que perdés por semana", c, setC, 40)}
            {range("compran", "De cada 10, ¿cuántas cerrarían con vos?", k, setK, 10)}
            <div className="fld">
              <label htmlFor="venta">Tu venta promedio, en pesos</label>
              <input id="venta" inputMode="numeric" value={v ? pesos(v) : ""} placeholder="$ 0" onChange={(e) => setV(e.target.value.replace(/\D/g, "").slice(0, 9))} />
            </div>
          </div>
          <div className="res" aria-live="polite">
            <span>Estás dejando pasar por mes</span>
            <strong style={{ "--n": pesos(mes).length }}>{pesos(mes)}</strong>
            <span>Son {pesos(mes * 12)} en un año.</span>
            <Out href={wa(`Hola Fenz, hice la cuenta y estoy dejando pasar unos ${pesos(mes)} por mes. Quiero una página web.`)}>Quiero recuperar esas ventas</Out>
          </div>
          <small>Es una estimación con los números que ponés vos, no una promesa de ventas. Los valores iniciales son de ejemplo.</small>
        </div>
      </div>
    </section>
  );
}

/* ─── Trabajos ───────────────────────────────────────────────── */
const WORKS = [
  { id: "quinta", n: "Luna de Campo", d: "Quinta para eventos. El cliente elige una fecha libre y pide la reserva; el dueño la confirma desde su panel." },
  { id: "julia", n: "Julia Moretti", d: "Landing para una psicóloga. Una sola idea: que quien la lee se anime a pedir la primera sesión." },
];
function Trabajos() {
  return (
    <section className="works" id="trabajos">
      <div className="wrap">
        <div className="head">
          <h2>Mirá lo que hacemos</h2>
          <p>Son sitios de muestra que diseñamos con negocios ficticios, para que veas hasta dónde podemos llevar el tuyo.</p>
        </div>
        {WORKS.map((w) => (
          <figure key={w.id} className={"work " + w.id}>
            <div className="shots">
              <img className="desk" src={`img/${w.id}-d.webp`} width="1500" height="938" loading="lazy" alt={`Sitio de muestra ${w.n} en computadora`} />
              <img className="cel" src={`img/${w.id}-m.webp`} width="640" height="1385" loading="lazy" alt={`Sitio de muestra ${w.n} en celular`} />
            </div>
            <figcaption><h3>{w.n}</h3><p>{w.d}</p></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ─── Servicios ──────────────────────────────────────────────── */
function Servicios() {
  return (
    <section className="serv" id="servicios">
      <div className="wrap">
        <h2>Elegí cómo querés crecer</h2>
        <div className="grid">
          <article className="tienda">
            <div className="copy">
              <h3>Tienda online</h3>
              <p><b>Vendé mientras dormís.</b> Catálogo, carrito y cobros con Mercado Pago funcionando a toda hora. Vos solo preparás los pedidos.</p>
              <p className="dias">Lista en 2 a 3 semanas</p>
              <Out href={wa("Hola Fenz, tengo un negocio y quiero una tienda online.")}>Quiero mi tienda</Out>
            </div>
            <div className="ticket" aria-hidden="true">
              <p className="ok"><Check />Pago aprobado</p>
              <dl>
                <div><dt>Remera</dt><dd>$ 24.900</dd></div>
                <div><dt>Jean</dt><dd>$ 52.000</dd></div>
                <div className="tot"><dt>Total</dt><dd>$ 76.900</dd></div>
              </dl>
              <span>Cobrado con Mercado Pago a las 23:47</span>
            </div>
          </article>
          <article className="land">
            <div className="copy">
              <h3>Landing page</h3>
              <p><b>Una página, un objetivo: que te escriban.</b> Ideal si hacés publicidad o tenés un servicio estrella. Sin distracciones, directo a la consulta.</p>
              <p className="dias">Lista en 5 a 7 días</p>
              <Out href={wa("Hola Fenz, tengo un negocio y quiero una landing page.")}>Quiero mi landing</Out>
            </div>
            <div className="chat" aria-hidden="true">
              <p>Hola, vi tu página. ¿Tenés turno esta semana?</p>
              <p>Dale, el jueves a las 16 me sirve</p>
            </div>
          </article>
          <article className="inst">
            <div className="copy">
              <h3>Web institucional</h3>
              <p><b>Que te elijan antes de llamarte.</b> Tu empresa bien presentada: quién sos, qué hacés y por qué confiar en vos.</p>
              <p className="dias">Lista en 10 a 14 días</p>
              <Out href={wa("Hola Fenz, tengo un negocio y quiero una web institucional.")}>Quiero mi web</Out>
            </div>
            <ul className="hojas" aria-hidden="true"><li>Quiénes somos</li><li>Qué hacemos</li><li>Trabajos</li><li>Contacto</li></ul>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ─── Probá el tuyo ──────────────────────────────────────────── */
const Jean = (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" {...p}><path d="M6 3h12l1.5 18h-5L12 9.5 9.500 21h-5zM6 6.500h12M12 3v6.500" /></svg>;
const Campera = (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" {...p}><path d="M9 3 4.500 5.500 2.500 17l3 .8L7 12v9h10v-9l1.500 5.800 3-.8-2-11.500L15 3l-3 3zM12 6v15M9 15h1M14 15h1" /></svg>;
const RUBROS = {
  Eventos: { n: "Tu Salón", s: "Elegí tu fecha y reservala online", a: ["Nueva reserva", "Fiesta de 15, un sábado a la noche"], b: "Ver fechas libres", p: [["Fiesta de 15", 900000, PartyPopper], ["Casamiento", 1400000, Heart], ["Cumpleaños", 650000, CakeSlice], ["Día de pileta", 380000, Waves]] },
  Profesionales: { n: "Tu Consultorio", s: "Pedí tu turno en un minuto", a: ["Nuevo turno", "Primera consulta, jueves 10 h"], b: "Pedir turno", p: [["Primera consulta", 35000, MessageCircle], ["Consulta online", 30000, Video], ["Control", 28000, ClipboardCheck], ["Informe", 45000, FileText]] },
  Estética: { n: "Tu Estética", s: "Reservá tu turno en un minuto", a: ["Nuevo turno", "Limpieza facial, jueves 16 h"], b: "Reservar turno", p: [["Limpieza facial", 32000, Droplets], ["Masajes", 38000, Flower2], ["Productos", 21000, Sparkles], ["Pack mensual", 95000, CalendarHeart]] },
  Tienda: { n: "Tu Marca", s: "Envíos a todo el país", a: ["Nueva venta", "Remera y jean"], b: "Comprar ahora", p: [["Remera", 24900, Shirt], ["Jean", 52000, Jean], ["Campera", 89000, Campera], ["Zapatillas", 95000, Footprints]] },
};
function Proba() {
  const [name, setName] = useState("");
  const [r, setR] = useState("Eventos");
  const x = RUBROS[r];
  const nom = name.trim();
  return (
    <section className="proba" id="proba">
      <div className="wrap">
        <div className="form">
          <h2>Mirá tu negocio vendiendo a las 23:47</h2>
          <p>Escribí el nombre, elegí el rubro y fijate cómo te vería un cliente desde el celular.</p>
          <label htmlFor="negocio">¿Cómo se llama tu negocio?</label>
          <input id="negocio" maxLength="28" autoComplete="organization" placeholder="Escribí el nombre acá" value={name} onChange={(e) => setName(e.target.value)} />
          <div className="chips" role="group" aria-label="Rubro">
            {Object.keys(RUBROS).map((k) => <button key={k} type="button" aria-pressed={k === r} onClick={() => setR(k)}>{k}</button>)}
          </div>
          <Out href={wa(nom ? `Hola Fenz, tengo un negocio que se llama ${nom} (rubro: ${r.toLowerCase()}) y quiero una web así.` : `Hola Fenz, tengo un negocio (rubro: ${r.toLowerCase()}) y quiero una web así.`)}><WhatsApp />Quiero la mía</Out>
          <small>Vista de ejemplo: productos, precios y ventas ilustrativos.</small>
        </div>
        <div className="phone">
          <div className="push" key={r}><b>{x.a[0]} a las 23:47</b><span>{x.a[1]}</span></div>
          <div className="screen">
            <div className="bar"><span>23:47</span></div>
            <div className="cover"><strong>{nom || x.n}</strong><span>{x.s}</span></div>
            <div className="prods">
              {x.p.map(([n, p, I]) => <div key={n}><i><I strokeWidth={1.3} /></i><span>{n}</span><b>{pesos(p)}</b></div>)}
            </div>
            <div className="buy"><span>{x.b}</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Pasos y dudas ──────────────────────────────────────────── */
const PASOS = [
  ["Nos escribís", "Nos contás qué vendés y a quién. Te pasamos un presupuesto sin cargo."],
  ["Te mostramos el diseño", "Ves cómo va a quedar antes de que programemos nada. Ajustamos colores, textos y orden."],
  ["Empezás a vender", "Probamos todo en celular y computadora, publicamos y tu negocio queda abierto las 24 horas."],
];
const DUDAS = [
  ["¿Cuánto sale?", "Depende de lo que necesites. Contanos tu idea y te pasamos el presupuesto sin cargo. El precio queda fijo antes de empezar."],
  ["¿Cuánto tarda?", "Una landing, de 5 a 7 días. Una web institucional, de 10 a 14 días. Una tienda online, de 2 a 3 semanas. Se cuenta desde que aprobás el diseño."],
  ["¿El precio incluye el hosting y el dominio?", "No. Se pagan aparte, directo al proveedor. Te ayudamos a elegir uno que entre en tu presupuesto."],
  ["Ya tengo Instagram. ¿Para qué quiero una web?", "Instagram hace que te conozcan. La web muestra precios, responde dudas y cobra aunque estés durmiendo. Y es tuya: no depende de un algoritmo."],
  ["¿Y si después necesito cambios?", "Las webs institucionales y las tiendas incluyen un panel para editar, un video que te enseña a usarlo y un mes de soporte para ajustes menores."],
];
function Pasos() {
  return (
    <section className="pasos" id="como-es">
      <div className="wrap">
        <div className="head">
          <h2>De la idea a vender, en tres pasos</h2>
          <p>Vos sabés de tu negocio, nosotros de webs. No necesitás entender nada de tecnología: te guiamos por WhatsApp.</p>
        </div>
        <ol>{PASOS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </div>
    </section>
  );
}
function Dudas() {
  return (
    <section className="dudas" id="dudas">
      <div className="wrap">
        <div><h2>Lo que te estás preguntando</h2><p>Sin letra chica. Si te queda otra duda, <Out className="lnk" href={`https://wa.me/${TEL}`}>escribinos</Out>.</p></div>
        <div>{DUDAS.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}<Plus aria-hidden="true" /></summary><p>{a}</p></details>)}</div>
      </div>
    </section>
  );
}

function Final() {
  return (
    <section className="final">
      <div className="wrap">
        <h2>Esta noche alguien va a buscar lo que vendés</h2>
        <p>Que te encuentre a vos. Escribinos y lo empezamos hoy.</p>
        <Out href={GENERAL}><WhatsApp />Quiero mi presupuesto gratis</Out>
      </div>
      <footer className="wrap">
        <b className="logo">Fenz</b>
        <span>© {new Date().getFullYear()} Fenz, desarrollo web digital. Todos los derechos reservados.</span>
        <a className="lnk" href="privacidad.html">Privacidad</a>
        <Out className="lnk" href={IG}>Instagram</Out>
      </footer>
    </section>
  );
}

/* Botón de WhatsApp: aparece al pasar la portada y se esconde en el cierre, que ya tiene el suyo. */
function Flotante() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const seen = new Set();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setOn(!seen.size);
    });
    document.querySelectorAll(".hero,.final,.proba").forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return <Out href={GENERAL} className={"float" + (on ? " on" : "")} aria-label="Escribinos por WhatsApp" tabIndex={on ? 0 : -1}><WhatsApp /></Out>;
}

export default function FenzLanding() {
  return (
    <>
      <Metal />
      <Header />
      <main><Hero /><Trabajos /><Proba /><Cuenta /><Servicios /><Pasos /><Dudas /><Final /></main>
      <Flotante />
    </>
  );
}
