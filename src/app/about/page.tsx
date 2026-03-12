import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Conoce Xalapa' };

function LeafDecor({ className }: { className?: string }) {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path d="M60 10 C80 10, 110 30, 110 60 C110 90, 80 110, 60 110 C40 110, 10 90, 10 60 C10 30, 40 10, 60 10 Z" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3"/>
      <path d="M60 10 Q90 40, 60 110 Q30 40, 60 10 Z" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.2"/>
    </svg>
  );
}

const highlights = [
  { icon: '🌺', title: 'La Ciudad de las Flores', body: "El clima templado y brumoso de Xalapa fomenta una biodiversidad extraordinaria. Orquídeas, dalias y camelias florecen durante todo el año en sus parques y jardines." },
  { icon: '☕', title: 'Capital del Café', body: "A 1,400 m de altitud en la Sierra Madre, las tierras altas de Xalapa producen algunos de los granos de Arábica más preciados de México a lo largo de la famosa Ruta del Café." },
  { icon: '🎨', title: 'Patrimonio Cultural', body: 'Sede del Museo de Antropología de Xalapa — la colección prehispánica más importante de México fuera de la capital — y hogar de una vibrante escena artística y universitaria.' },
  { icon: '🏛️', title: 'Sede de Gobierno', body: 'Capital del estado de Veracruz desde 1824. Xalapa alberga el poder legislativo estatal, dependencias federales clave y una creciente concentración de servicios profesionales.' },
  { icon: '🌿', title: 'Reserva Ecológica', body: 'Rodeada de bosque de niebla, Xalapa es la puerta de entrada al Parque Nacional Cofre de Perote y la Reserva de la Biosfera El Cielo — imanes para la inversión en ecoturismo.' },
  { icon: '📈', title: 'Economía en Crecimiento', body: "Una fuerza laboral joven y preparada, egresada de la Universidad Veracruzana, impulsa startups de fintech, empresas de BPO y proyectos de agri-tech que convierten a Xalapa en el hub de innovación emergente de Veracruz." },
];

export default function AboutPage() {
  return (
    <>
      {/* Encabezado de página */}
      <div className="page-hero" style={{ position: 'relative' }}>
        <LeafDecor className="absolute right-16 top-6 text-white opacity-10 hidden lg:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.6rem' }}>
            Explora
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--parchment)', marginBottom: '0.75rem' }}>
            Conoce Xalapa
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'rgba(245,237,218,0.75)', maxWidth: '560px', lineHeight: 1.7 }}>
            La capital cultural de Veracruz — una ciudad de flores, café y carácter colonial a 1,400 metros sobre el nivel del mar.
          </p>
        </div>
      </div>

      {/* Introducción */}
      <section style={{ background: 'var(--cream)', padding: '5rem 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="section-eyebrow">¿Por qué Xalapa?</div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', marginBottom: '0.5rem' }}>
                Una Ciudad que Inspira los Negocios
              </h2>
              <div className="divider-leaf" />
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: 'var(--bark-light)', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                Xalapa-Enríquez se encuentra en el cruce entre la cultura serrana y el comercio costero. Con más de 600,000 habitantes y la universidad estatal más grande de México, ofrece una combinación de capital intelectual, riqueza cultural y posición geográfica estratégica que pocas ciudades mexicanas pueden igualar.
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: 'var(--bark-light)', lineHeight: 1.8, marginBottom: '2rem' }}>
                Para inversores y empresas que buscan una ciudad mexicana auténtica con infraestructura moderna, cercanía al Puerto de Veracruz y un mercado local apasionado — Xalapa es la respuesta.
              </p>
              <Link href="/contact" className="btn-primary">Contáctanos</Link>
            </div>

            {/* Bloque de estadísticas */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: '600K+',  l: 'Habitantes' },
                { n: '90 min', l: 'al Puerto de Veracruz' },
                { n: '1,400m', l: 'Altitud (Clima Templado)' },
                { n: '75K+',   l: 'Estudiantes Universitarios' },
              ].map(({ n, l }) => (
                <div key={l} style={{ background: 'var(--parchment)', border: '1px solid var(--mist)', borderLeft: '4px solid var(--ochre)', padding: '1.5rem 1.25rem' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--moss)', lineHeight: 1 }}>{n}</div>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--sage)', marginTop: '0.4rem' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cuadrícula de destacados */}
      <section style={{ background: 'var(--parchment)', padding: '5rem 0', borderTop: '1px solid var(--mist)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-eyebrow">Lo que Nos Hace Únicos</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}>Seis Razones para Invertir en Xalapa</h2>
            <div className="divider-leaf" style={{ margin: '0.75rem auto 0' }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map(({ icon, title, body }) => (
              <div key={title} style={{ background: 'white', border: '1px solid var(--mist)', borderBottom: '3px solid var(--moss)', padding: '1.75rem', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }} className="hover:-translate-y-1 hover:shadow-lg">
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, color: 'var(--bark)', marginBottom: '0.5rem' }}>{title}</h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--bark-light)', lineHeight: 1.7 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banda CTA */}
      <section style={{ background: 'var(--moss)', padding: '4rem 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: 'var(--parchment)', marginBottom: '0.75rem' }}>
            ¿Listo para Hacer Negocios en Xalapa?
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', color: 'rgba(245,237,218,0.75)', marginBottom: '2rem' }}>
            Nuestro equipo conecta a inversores y emprendedores con las personas y recursos indicados.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary">Contáctanos</Link>
            <Link href="/members" className="btn-outline-light">Ver Directorio de Socios</Link>
          </div>
        </div>
      </section>
    </>
  );
}
