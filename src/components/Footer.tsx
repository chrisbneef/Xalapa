'use client';

import Link from 'next/link';

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4 4l16 16M4 20L20 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
);
const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20.06 12 20.06 12 20.06s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
  </svg>
);

const quickLinks = [
  { label: 'Inicio',               href: '/' },
  { label: 'Conoce Xalapa',        href: '/about' },
  { label: 'Noticias',             href: '/news' },
  { label: 'Directorio de Socios', href: '/members' },
  { label: 'Contacto',             href: '/contact' },
  { label: 'Hazte Socio',          href: '/contact' },
];

const resourceLinks = [
  { label: 'Recursos Empresariales',   href: '#' },
  { label: 'Turismo e Inversión',       href: '#' },
  { label: 'Informes Económicos',       href: '#' },
  { label: 'Calendario de Eventos',     href: '#' },
  { label: 'Beneficios para Socios',    href: '#' },
];

const socialLinks = [
  { icon: <FacebookIcon />,  label: 'Facebook',    href: '#' },
  { icon: <TwitterIcon />,   label: 'X / Twitter', href: '#' },
  { icon: <InstagramIcon />, label: 'Instagram',   href: '#' },
  { icon: <LinkedInIcon />,  label: 'LinkedIn',    href: '#' },
  { icon: <YoutubeIcon />,   label: 'YouTube',     href: '#' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Col 1 — Marca + contacto */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="footer-logo-mark">
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.4rem',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  paddingBottom: '5px',
                }}>C</span>
              </div>
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: 'var(--parchment)',
                  lineHeight: 1.15,
                }}>
                  CANACO Xalapa
                </div>
                <div style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.6rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--mist-dark)',
                  marginTop: '1px',
                }}>
                  Servytur
                </div>
              </div>
            </div>

            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              color: 'var(--mist)',
              lineHeight: 1.7,
              marginBottom: '1.25rem',
            }}>
              Fomentando el comercio, los servicios y el turismo en la capital de Veracruz desde 1917.
            </p>

            <address style={{
              fontStyle: 'normal',
              fontFamily: 'var(--font-ui)',
              fontSize: '0.78rem',
              lineHeight: 1.8,
              color: 'var(--mist-dark)',
            }}>
              <div style={{ marginBottom: '0.6rem' }}>
                <span style={{ color: 'var(--gold)', fontWeight: 600 }}>Dirección</span><br />
                Calle Ursulo Galván 5<br />
                Zona Centro<br />
                91000 Xalapa-Enríquez, Ver., México
              </div>
              <div>
                <span style={{ color: 'var(--gold)', fontWeight: 600 }}>Teléfono</span><br />
                <a
                  href="tel:+522288172145"
                  style={{ color: 'var(--mist)', textDecoration: 'none' }}
                  className="hover:text-white transition-colors"
                >
                  +52 228 817 2145
                </a>
              </div>
            </address>

            <div className="flex items-center gap-2 mt-5">
              {socialLinks.map(({ icon, label, href }) => (
                <a key={label} href={href} aria-label={label} className="social-icon" title={label}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Accesos directos */}
          <div>
            <div className="footer-heading">Accesos Directos</div>
            <nav>
              {quickLinks.map(({ label, href }) => (
                <Link key={label} href={href} className="footer-link">
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3 — Recursos */}
          <div>
            <div className="footer-heading">Recursos</div>
            <nav>
              {resourceLinks.map(({ label, href }) => (
                <a key={label} href={href} className="footer-link">
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 4 — Boletín */}
          <div>
            <div className="footer-heading">Mantente Informado</div>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem',
              color: 'var(--mist)',
              lineHeight: 1.6,
              marginBottom: '1rem',
            }}>
              Suscríbete a nuestro boletín para recibir las últimas noticias empresariales y eventos en Xalapa.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="tu@correo.com"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(212,220,200,0.2)',
                  borderRadius: '3px',
                  padding: '0.6rem 0.85rem',
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.8125rem',
                  color: 'var(--parchment)',
                  outline: 'none',
                  width: '100%',
                }}
              />
              <button
                type="submit"
                style={{
                  background: 'var(--ochre)',
                  color: 'var(--bark)',
                  fontFamily: 'var(--font-ui)',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '0.65rem 1rem',
                  borderRadius: '3px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease',
                }}
              >
                Suscribirme
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Barra inferior */}
      <div className="footer-bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p style={{
              fontFamily: 'var(--font-ui)',
              fontSize: '0.72rem',
              color: 'rgba(212,220,200,0.5)',
              letterSpacing: '0.03em',
            }}>
              © {new Date().getFullYear()} CANACO Servytur Xalapa. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-4">
              {['Aviso de Privacidad', 'Términos de Uso', 'Mapa del Sitio'].map((item) => (
                <a
                  key={item}
                  href="#"
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.72rem',
                    color: 'rgba(212,220,200,0.45)',
                    letterSpacing: '0.03em',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  className="hover:text-white"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
