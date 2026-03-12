import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Noticias y Novedades' };

const categories = ['Todas', 'Negocios', 'Eventos', 'Turismo', 'Política', 'Capacitación'];

const allNews = [
  { tag: 'Negocios',     date: '10 de marzo de 2026',    title: 'Xalapa se posiciona como destino líder de inversión en Veracruz para 2026', excerpt: "Economistas estatales destacan los sectores tecnológico y agroturístico como principales motores de la inversión extranjera directa este año.", color: '#2D4A1E' },
  { tag: 'Eventos',      date: '5 de marzo de 2026',     title: 'Cumbre Empresarial Xalapa 2026 — Registro Abierto', excerpt: 'Únete a más de 600 empresarios, emprendedores e inversores en dos días de conferencias, networking y la Gala Empresarial anual.', color: '#B85C3A' },
  { tag: 'Turismo',      date: '28 de febrero de 2026',  title: 'Ampliación de la Ruta del Café abre oportunidades para productores locales', excerpt: 'CANACO se asocia con SECTUR Veracruz para extender la Ruta del Café por las zonas altas de Xalapa, impulsando nuevas empresas de agroturismo.', color: '#C9943A' },
  { tag: 'Política',     date: '22 de febrero de 2026',  title: 'Nuevos incentivos fiscales estatales para zonas comerciales', excerpt: 'El gobierno del estado de Veracruz presentó un paquete de alivio fiscal para zonas comerciales en seis municipios, incluido Xalapa.', color: '#3D2B1A' },
  { tag: 'Capacitación', date: '15 de febrero de 2026',  title: 'CANACO lanza certificación de comercio digital para PYMEs', excerpt: 'Un nuevo programa de certificación de ocho semanas, en alianza con la UV, prepara a pequeños empresarios para el comercio electrónico y el marketing digital.', color: '#6B7F4A' },
  { tag: 'Negocios',     date: '10 de febrero de 2026',  title: 'Delegación internacional de comercio visita el Hub de Innovación de Xalapa', excerpt: "Una misión comercial de España y Alemania exploró oportunidades de inversión en el emergente sector tecnológico y logístico de Xalapa.", color: '#2D4A1E' },
  { tag: 'Eventos',      date: '28 de enero de 2026',    title: 'Feria del Café Xalapa 2026 — Pabellón CANACO acepta expositores', excerpt: 'Reserva tu espacio de exposición en la feria anual del café, uno de los eventos comerciales más concurridos de Veracruz.', color: '#B85C3A' },
  { tag: 'Turismo',      date: '20 de enero de 2026',    title: 'Ampliación del Jardín Botánico de Xalapa impulsará el ecoturismo', excerpt: 'Una inversión estatal de 45 millones de pesos duplicará la capacidad de visitantes del Jardín Botánico Francisco Javier Clavijero.', color: '#C9943A' },
  { tag: 'Política',     date: '12 de enero de 2026',    title: 'CANACO presenta propuesta de reforma comercial al Congreso estatal', excerpt: 'Se entregó formalmente una propuesta integral para simplificar permisos empresariales y reducir la carga regulatoria para nuevas empresas.', color: '#3D2B1A' },
];

function LeafDecor({ className }: { className?: string }) {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path d="M60 10 C80 10, 110 30, 110 60 C110 90, 80 110, 60 110 C40 110, 10 90, 10 60 C10 30, 40 10, 60 10 Z" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3"/>
      <path d="M60 10 Q90 40, 60 110 Q30 40, 60 10 Z" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.2"/>
    </svg>
  );
}

export default function NewsPage() {
  return (
    <>
      {/* Encabezado de página */}
      <div className="page-hero" style={{ position: 'relative' }}>
        <LeafDecor className="absolute right-16 top-6 text-white opacity-10 hidden lg:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.6rem' }}>Últimas Noticias</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--parchment)', marginBottom: '0.75rem' }}>Noticias y Novedades</h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'rgba(245,237,218,0.75)', maxWidth: '560px', lineHeight: 1.7 }}>
            Inteligencia empresarial, anuncios de eventos y actualizaciones de política para socios y aliados de CANACO Xalapa.
          </p>
        </div>
      </div>

      {/* Barra de filtros */}
      <div style={{ background: 'var(--parchment)', borderBottom: '2px solid var(--mist)', position: 'sticky', top: '68px', zIndex: 50 }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3" style={{ scrollbarWidth: 'none' }}>
            {categories.map((cat, i) => (
              <button
                key={cat}
                style={{
                  fontFamily: 'var(--font-ui)', fontSize: '0.72rem', fontWeight: 700,
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  padding: '0.45rem 0.9rem', borderRadius: '2px', border: '1px solid',
                  whiteSpace: 'nowrap', cursor: 'pointer',
                  background: i === 0 ? 'var(--moss)' : 'transparent',
                  color: i === 0 ? 'white' : 'var(--bark-light)',
                  borderColor: i === 0 ? 'var(--moss)' : 'var(--mist)',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cuadrícula de noticias */}
      <section style={{ background: 'var(--cream)', padding: '4rem 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Artículo destacado */}
          <div style={{ marginBottom: '3rem' }}>
            <div style={{ background: allNews[0].color, height: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', borderRadius: '4px 4px 0 0' }}>
              <LeafDecor className="text-white opacity-20 absolute" />
              <div style={{ position: 'absolute', bottom: '14px', left: '16px', fontFamily: 'var(--font-ui)', fontSize: '0.6rem', color: 'rgba(245,237,218,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                [Imagen de referencia]
              </div>
            </div>
            <div style={{ background: 'white', border: '1px solid var(--mist)', borderTop: 'none', padding: '1.75rem 2rem', borderRadius: '0 0 4px 4px' }}>
              <div className="flex items-center gap-3 mb-2">
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terra)' }}>
                  {allNews[0].tag}
                </span>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', color: 'var(--sage)' }}>
                  {allNews[0].date}
                </span>
                <span style={{ background: 'rgba(212,168,75,0.2)', color: 'var(--ochre)', fontFamily: 'var(--font-ui)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.15rem 0.5rem', borderRadius: '2px' }}>
                  Destacado
                </span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)', fontWeight: 600, color: 'var(--bark)', marginBottom: '0.75rem', lineHeight: 1.25 }}>
                {allNews[0].title}
              </h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--bark-light)', lineHeight: 1.7, marginBottom: '1rem', maxWidth: '680px' }}>
                {allNews[0].excerpt}
              </p>
              <a href="#" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--terra)', textDecoration: 'none' }}>
                Leer Artículo Completo →
              </a>
            </div>
          </div>

          {/* Resto de artículos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allNews.slice(1).map(({ tag, date, title, excerpt, color }) => (
              <article key={title} className="news-card">
                <div style={{ height: '160px', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <LeafDecor className="text-white opacity-20 absolute" />
                </div>
                <div style={{ padding: '1.1rem 1.25rem 1.4rem' }}>
                  <div className="flex items-center gap-3 mb-2">
                    <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terra)' }}>{tag}</span>
                    <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.68rem', color: 'var(--sage)' }}>{date}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600, color: 'var(--bark)', marginBottom: '0.5rem', lineHeight: 1.3 }}>{title}</h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--bark-light)', lineHeight: 1.65, marginBottom: '0.85rem' }}>{excerpt}</p>
                  <a href="#" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--terra)', textDecoration: 'none' }}>
                    Leer Más →
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Cargar más */}
          <div className="text-center mt-10">
            <button style={{ fontFamily: 'var(--font-ui)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', border: '2px solid var(--moss)', color: 'var(--moss)', padding: '0.8rem 2rem', borderRadius: '3px', background: 'transparent', cursor: 'pointer', transition: 'all 0.2s ease' }}>
              Cargar Más Artículos
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
