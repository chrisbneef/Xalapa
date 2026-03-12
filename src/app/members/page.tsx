import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Directorio de Socios' };

const sectors = ['Todos los Sectores', 'Hospitalidad y Turismo', 'Comercio al por Menor', 'Servicios Profesionales', 'Alimentos y Agricultura', 'Tecnología', 'Educación', 'Salud y Bienestar', 'Manufactura'];

const members = [
  { name: 'Hotel Xalapa',              sector: 'Hospitalidad y Turismo',     description: 'Hotel de primer nivel en el corazón de Xalapa, al servicio de viajeros de negocios y turistas desde 1965.', initial: 'HX', color: '#2D4A1E' },
  { name: 'Café La Parroquia Xalapa',  sector: 'Alimentos y Agricultura',    description: 'Emblemática cafetería y restaurante xalapeño, que celebra los sabores regionales y el espíritu comunitario desde hace más de 80 años.', initial: 'LP', color: '#B85C3A' },
  { name: 'Grupo Comercial Sendero',   sector: 'Comercio al por Menor',      description: 'Grupo líder en comercio minorista que opera cuatro centros comerciales en la zona metropolitana de Xalapa-Enríquez.', initial: 'GC', color: '#C9943A' },
  { name: 'Estudio Notarial Herrera',  sector: 'Servicios Profesionales',    description: 'Notaría integral especializada en transacciones inmobiliarias, derecho corporativo y contratos mercantiles.', initial: 'EN', color: '#3D2B1A' },
  { name: 'BioVerde Agro',             sector: 'Alimentos y Agricultura',    description: 'Productor orgánico de café y vainilla con exportaciones a Norteamérica, Europa y Japón desde 2008.', initial: 'BV', color: '#6B7F4A' },
  { name: 'TechHub Xalapa',            sector: 'Tecnología',                 description: "Espacio de coworking y aceleradora de startups que apoya el ecosistema tecnológico emergente de Veracruz.", initial: 'TH', color: '#2D4A1E' },
  { name: 'Clínica Médica del Bosque', sector: 'Salud y Bienestar',          description: 'Prestador de servicios de salud privados con medicina general, cirugía y especialidades en Xalapa.', initial: 'CM', color: '#B85C3A' },
  { name: 'Constructora Arteaga',      sector: 'Manufactura',                description: 'Empresa regional de construcción e infraestructura con 30 años de proyectos en todo el estado de Veracruz.', initial: 'CA', color: '#C9943A' },
  { name: 'Instituto Cervantes Xalapa',sector: 'Educación',                  description: 'Instituto de idiomas y desarrollo profesional con programas de español, inglés y comunicación empresarial.', initial: 'IC', color: '#3D2B1A' },
  { name: 'Hacienda Los Ángeles',      sector: 'Hospitalidad y Turismo',     description: 'Hacienda boutique de agroturismo que ofrece recorridos cafeteros, hospedaje y experiencias culturales.', initial: 'HA', color: '#6B7F4A' },
  { name: 'Despacho Fiscal Morales',   sector: 'Servicios Profesionales',    description: 'Contaduría, asesoría fiscal y consultoría empresarial para PYMEs y clientes corporativos en Veracruz.', initial: 'DF', color: '#2D4A1E' },
  { name: 'Mercado Digital MX',        sector: 'Tecnología',                 description: 'Agencia de comercio electrónico especializada en entrada a mercados, marketing digital y venta en línea para marcas regionales.', initial: 'MD', color: '#B85C3A' },
];

function LeafDecor({ className }: { className?: string }) {
  return (
    <svg width="80" height="80" viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path d="M60 10 C80 10, 110 30, 110 60 C110 90, 80 110, 60 110 C40 110, 10 90, 10 60 C10 30, 40 10, 60 10 Z" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.4"/>
      <path d="M60 10 Q90 40, 60 110 Q30 40, 60 10 Z" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.25"/>
    </svg>
  );
}

export default function MembersPage() {
  return (
    <>
      {/* Encabezado de página */}
      <div className="page-hero" style={{ position: 'relative' }}>
        <LeafDecor className="absolute right-16 top-8 text-white opacity-10 hidden lg:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.6rem' }}>Directorio</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--parchment)', marginBottom: '0.75rem' }}>Directorio de Socios</h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'rgba(245,237,218,0.75)', maxWidth: '560px', lineHeight: 1.7 }}>
            Descubre las empresas más activas de Xalapa en todos los sectores — tus aliados en comercio, turismo y crecimiento.
          </p>
        </div>
      </div>

      {/* Barra de búsqueda y filtros */}
      <div style={{ background: 'var(--parchment)', borderBottom: '2px solid var(--mist)', position: 'sticky', top: '68px', zIndex: 50 }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <div style={{ position: 'relative', flex: 1, maxWidth: '380px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" strokeWidth="2" strokeLinecap="round" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}>
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="search"
                placeholder="Buscar socios..."
                style={{ width: '100%', paddingLeft: '36px', paddingRight: '12px', paddingTop: '0.5rem', paddingBottom: '0.5rem', fontFamily: 'var(--font-ui)', fontSize: '0.8rem', border: '1px solid var(--mist)', borderRadius: '3px', background: 'white', color: 'var(--bark)', outline: 'none' }}
              />
            </div>

            <select
              style={{ fontFamily: 'var(--font-ui)', fontSize: '0.78rem', padding: '0.5rem 0.85rem', border: '1px solid var(--mist)', borderRadius: '3px', background: 'white', color: 'var(--bark)', cursor: 'pointer', outline: 'none' }}
            >
              {sectors.map((s) => <option key={s}>{s}</option>)}
            </select>

            <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', color: 'var(--sage)', whiteSpace: 'nowrap' }}>
              {members.length} socios registrados
            </span>
          </div>
        </div>
      </div>

      {/* Cuadrícula de socios */}
      <section style={{ background: 'var(--cream)', padding: '4rem 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {members.map(({ name, sector, description, initial, color }) => (
              <div
                key={name}
                style={{
                  background: 'white',
                  border: '1px solid var(--mist)',
                  borderBottom: '3px solid var(--mist)',
                  padding: '1.5rem',
                  display: 'flex',
                  gap: '1rem',
                  transition: 'border-bottom-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
                  cursor: 'pointer',
                }}
                className="hover:shadow-md hover:-translate-y-px"
              >
                <div style={{ width: '52px', height: '52px', background: color, borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'rgba(255,255,255,0.9)', position: 'relative', zIndex: 1 }}>{initial}</span>
                  <LeafDecor className="absolute -bottom-4 -right-4 text-white opacity-10" />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terra)', marginBottom: '0.2rem' }}>
                    {sector}
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, color: 'var(--bark)', marginBottom: '0.4rem', lineHeight: 1.25 }}>
                    {name}
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: 'var(--bark-light)', lineHeight: 1.6 }}>
                    {description}
                  </p>
                  <a href="#" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--moss)', textDecoration: 'none', display: 'inline-block', marginTop: '0.6rem' }}>
                    Ver Perfil →
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Paginación */}
          <div className="flex items-center justify-center gap-2 mt-10">
            {[1, 2, 3, '...', 8].map((p, i) => (
              <button
                key={i}
                style={{ width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-ui)', fontSize: '0.8rem', fontWeight: p === 1 ? 700 : 400, background: p === 1 ? 'var(--moss)' : 'transparent', color: p === 1 ? 'white' : 'var(--bark-light)', border: p === 1 ? 'none' : '1px solid var(--mist)', borderRadius: '3px', cursor: 'pointer' }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA para unirse */}
      <section style={{ background: 'var(--parchment)', borderTop: '1px solid var(--mist)', padding: '4rem 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--bark)', marginBottom: '0.6rem' }}>
            ¿Está Registrada tu Empresa?
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--bark-light)', marginBottom: '1.75rem', maxWidth: '480px', margin: '0 auto 1.75rem' }}>
            Los socios de CANACO cuentan con un listado gratuito en este directorio, visible para miles de clientes locales, turistas e inversores.
          </p>
          <Link href="/contact" className="btn-primary">Únete a CANACO Hoy</Link>
        </div>
      </section>
    </>
  );
}
