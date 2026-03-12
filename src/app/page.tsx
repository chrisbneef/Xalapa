import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Inicio',
};

const newsItems = [
  {
    tag: 'Negocios',
    date: '10 de marzo de 2026',
    title: 'Xalapa se posiciona como destino líder de inversión en Veracruz para 2026',
    excerpt: 'Economistas estatales destacan los sectores tecnológico y agroturístico como principales motores de la inversión extranjera directa este año.',
    color: '#2D4A1E',
  },
  {
    tag: 'Eventos',
    date: '5 de marzo de 2026',
    title: 'Cumbre Empresarial Xalapa 2026 — Registro Abierto',
    excerpt: 'Únete a más de 600 empresarios, emprendedores e inversores en dos días de conferencias, networking y la Gala Empresarial anual.',
    color: '#B85C3A',
  },
  {
    tag: 'Turismo',
    date: '28 de febrero de 2026',
    title: 'Ampliación de la Ruta del Café abre oportunidades para productores locales',
    excerpt: 'CANACO se asocia con SECTUR Veracruz para extender la Ruta del Café por las zonas altas de Xalapa, impulsando nuevas empresas de agroturismo.',
    color: '#C9943A',
  },
];

const stats = [
  { number: '1,200+', label: 'Empresas Socias' },
  { number: '4,800+', label: 'Empleos Respaldados' },
  { number: '38',     label: 'Eventos Anuales' },
  { number: '$2.4B',  label: 'Volumen Comercial MXN' },
];

const benefits = [
  'Acceso a eventos exclusivos de networking empresarial',
  'Listado gratuito en el directorio de socios CANACO',
  'Representación y gestión ante el gobierno',
  'Capacitaciones, talleres y programas de certificación',
  'Programas de conexión con turistas e inversores',
  'Informes mensuales de inteligencia empresarial',
];

const communityColors = [
  '#2D4A1E', '#6B7F4A', '#B85C3A',
  '#C9943A', '#3D2B1A', '#C4786A',
];

function LeafDecor({ className }: { className?: string }) {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path d="M60 10 C80 10, 110 30, 110 60 C110 90, 80 110, 60 110 C40 110, 10 90, 10 60 C10 30, 40 10, 60 10 Z" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3"/>
      <path d="M60 10 Q90 40, 60 110 Q30 40, 60 10 Z" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.2"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 6l3 3 5-5" stroke="var(--bark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ══ HERO ══════════════════════════════════════════════════════ */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="hero-pattern" />
        <LeafDecor className="absolute top-8 right-12 opacity-20 text-white hidden lg:block" aria-hidden="true" />
        <LeafDecor className="absolute bottom-4 left-8 opacity-10 text-white hidden lg:block" aria-hidden="true" />

        <div className="hero-content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <div className="hero-tag animate-fade-up-1">
              La Ciudad de las Flores · Xalapa, Veracruz
            </div>

            <h1
              className="animate-fade-up-2"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 5vw, 3.75rem)', fontWeight: 700, color: 'var(--parchment)', marginTop: '1.25rem', marginBottom: '1rem', lineHeight: 1.1 }}
            >
              Donde el Comercio<br />
              <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Florece</em> en Veracruz
            </h1>

            <p
              className="animate-fade-up-3"
              style={{ fontFamily: 'var(--font-body)', fontSize: '1.15rem', color: 'rgba(245, 237, 218, 0.82)', maxWidth: '520px', marginBottom: '2rem', lineHeight: 1.75 }}
            >
              CANACO Servytur Xalapa conecta empresas, atrae inversión y defiende
              la vitalidad económica de la capital cultural de Veracruz desde 1917.
            </p>

            <div className="animate-fade-up-4 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Hazte Socio
              </Link>
              <Link href="/about" className="btn-outline-light">
                Descubre Xalapa
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ ESTADÍSTICAS ══════════════════════════════════════════════ */}
      <section className="stats-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map(({ number, label }) => (
              <div key={label} className="stat-item py-4">
                <div className="stat-number">{number}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ NOTICIAS ══════════════════════════════════════════════════ */}
      <section style={{ background: 'var(--cream)', padding: '5rem 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="section-eyebrow">Últimas Noticias</div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
                Noticias y Novedades
              </h2>
              <div className="divider-leaf" />
            </div>
            <Link href="/news" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--moss)', borderBottom: '2px solid var(--ochre)', paddingBottom: '2px', whiteSpace: 'nowrap', textDecoration: 'none' }}>
              Ver Todas las Noticias →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsItems.map(({ tag, date, title, excerpt, color }) => (
              <article key={title} className="news-card">
                <div className="news-card-img" style={{ background: color, position: 'relative' }}>
                  <LeafDecor className="text-white opacity-20 absolute" />
                  <div style={{ position: 'absolute', bottom: '12px', left: '14px', fontFamily: 'var(--font-ui)', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(245,237,218,0.7)' }}>
                    [Imagen de referencia]
                  </div>
                </div>
                <div style={{ padding: '1.25rem 1.35rem 1.5rem' }}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="news-tag">{tag}</span>
                    <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', color: 'var(--sage)', letterSpacing: '0.04em' }}>{date}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--bark)', lineHeight: 1.3, marginBottom: '0.65rem' }}>{title}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.93rem', color: 'var(--bark-light)', lineHeight: 1.65, marginBottom: '1rem' }}>{excerpt}</p>
                  <a href="#" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--terra)', textDecoration: 'none' }}>
                    Leer Más →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ RETORNO DE PARTICIPACIÓN ══════════════════════════════════ */}
      <section className="impact-section" style={{ padding: '5rem 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-eyebrow">¿Por qué asociarte?</div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '0.5rem' }}>
                Retorno de<br />Participación
              </h2>
              <div className="divider-leaf" />
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: 'var(--bark-light)', lineHeight: 1.75, marginBottom: '1.5rem', maxWidth: '480px' }}>
                La membresía en CANACO Xalapa te conecta con la red empresarial más
                influyente de la región. Desde el café y la hospitalidad hasta la tecnología
                y la manufactura — amplificamos tu voz y abrimos puertas que generan
                crecimiento real.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                {[
                  { n: '87%', label: 'de los socios reportan nuevas alianzas' },
                  { n: '3×',  label: 'de retorno promedio sobre el costo de membresía' },
                  { n: '62%', label: 'amplían sus contactos gubernamentales' },
                  { n: '94%', label: 'renuevan su membresía cada año' },
                ].map(({ n, label }) => (
                  <div key={label} className="flex items-start gap-3">
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--terra)', lineHeight: 1, flexShrink: 0 }}>{n}</span>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--bark-light)', lineHeight: 1.4, paddingTop: '4px' }}>{label}</span>
                  </div>
                ))}
              </div>

              <Link href="/contact" className="btn-primary">
                Comenzar mi Membresía
              </Link>
            </div>

            <div className="photo-mosaic">
              {communityColors.map((bg, i) => (
                <div key={i} className={`photo-tile${i === 0 ? ' photo-main' : ''}`} style={{ background: `linear-gradient(135deg, ${bg}cc, ${bg})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <LeafDecor className="text-white opacity-20" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ GALERÍA COMUNITARIA ═══════════════════════════════════════ */}
      <section style={{ padding: '5rem 0', background: 'var(--cream)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="section-eyebrow">Nuestra Comunidad</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
              Xalapa en Movimiento
            </h2>
            <div className="divider-leaf" style={{ margin: '0.75rem auto 0' }} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {['#3E6428', '#B85C3A', '#C9943A', '#3D2B1A'].map((bg, i) => (
              <div key={i} className="photo-tile" style={{ height: '200px', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <LeafDecor className="text-white opacity-20" />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {communityColors.map((bg, i) => (
              <div key={i} className="photo-tile" style={{ height: '120px', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center' }}>Foto</div>
              </div>
            ))}
          </div>

          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--sage)', textAlign: 'center', marginTop: '1rem', fontStyle: 'italic' }}>
            Espacios para fotografía — reemplazar con imágenes reales de la comunidad y eventos
          </p>
        </div>
      </section>

      {/* ══ PRÓXIMOS EVENTOS ══════════════════════════════════════════ */}
      <section style={{ background: 'var(--parchment)', padding: '5rem 0', borderTop: '1px solid var(--mist)', borderBottom: '1px solid var(--mist)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="section-eyebrow">Calendario</div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
                Próximos Eventos
              </h2>
              <div className="divider-leaf" />
            </div>
            <a href="#" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--moss)', borderBottom: '2px solid var(--ochre)', paddingBottom: '2px', textDecoration: 'none', whiteSpace: 'nowrap' }}>
              Ver Calendario Completo →
            </a>
          </div>

          <div className="flex flex-col gap-4">
            {[
              { date: 'MAR 18', title: 'Desayuno de Networking — Zona Centro', location: 'Hotel Xalapa, Sala Veracruz', type: 'Networking' },
              { date: 'MAR 25', title: 'Webinar: Comercio Digital para PYMEs', location: 'En línea — Zoom', type: 'Capacitación' },
              { date: 'ABR 3',  title: 'Feria del Café Xalapa — Día Empresarial', location: 'Parque Juárez, Xalapa', type: 'Feria' },
              { date: 'ABR 12', title: 'Gala Empresarial Anual 2026', location: 'Casino Xalapeño', type: 'Gala' },
            ].map(({ date, title, location, type }) => (
              <div key={title} style={{ background: 'white', border: '1px solid var(--mist)', borderLeft: '4px solid var(--moss)', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1.5rem', transition: 'box-shadow 0.2s ease' }} className="hover:shadow-md">
                <div style={{ minWidth: '52px', textAlign: 'center', background: 'var(--moss)', color: 'var(--parchment)', borderRadius: '3px', padding: '0.4rem 0.2rem', flexShrink: 0 }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.08em', lineHeight: 1.2 }}>{date.split(' ')[0]}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, lineHeight: 1 }}>{date.split(' ')[1]}</div>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600, color: 'var(--bark)', lineHeight: 1.2, marginBottom: '0.2rem' }}>{title}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'var(--sage)', letterSpacing: '0.03em' }}>{location}</div>
                </div>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--terra)', background: 'rgba(184,92,58,0.08)', padding: '0.25rem 0.6rem', borderRadius: '2px', whiteSpace: 'nowrap', flexShrink: 0 }}>
                  {type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA MEMBRESÍA ═════════════════════════════════════════════ */}
      <section className="membership-cta" style={{ padding: '5rem 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: 'relative', zIndex: 1 }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.75rem' }}>
                La Membresía Tiene Sus Ventajas
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--parchment)', lineHeight: 1.1, marginBottom: '1.25rem' }}>
                Crece con la<br />
                Comunidad<br />
                <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Empresarial</em><br />
                de Xalapa
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: 'rgba(245,237,218,0.7)', lineHeight: 1.75, maxWidth: '440px', marginBottom: '2rem' }}>
                Únete a más de 1,200 empresas que confían en CANACO Xalapa para conectarse
                con oportunidades, recursos y las personas que moldean el futuro económico
                de Veracruz.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn-primary">Solicitar Membresía</Link>
                <Link href="/members" className="btn-outline-light">Ver Directorio de Socios</Link>
              </div>
            </div>

            <div style={{ background: 'rgba(245,237,218,0.07)', border: '1px solid rgba(245,237,218,0.15)', borderRadius: '6px', padding: '2rem 2.25rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--gold)', marginBottom: '1.25rem' }}>
                ¿Qué Incluye?
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3" style={{ marginBottom: '0.85rem' }}>
                    <div className="benefit-check" style={{ marginTop: '2px' }}><CheckIcon /></div>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'rgba(245,237,218,0.82)', lineHeight: 1.5 }}>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(245,237,218,0.15)', fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'rgba(245,237,218,0.5)', letterSpacing: '0.03em' }}>
                Membresía anual desde <strong style={{ color: 'var(--gold)' }}>MXN $3,600 / año</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
