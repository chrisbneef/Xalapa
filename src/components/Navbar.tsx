'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Inicio',              href: '/' },
  { label: 'Conoce Xalapa',       href: '/about' },
  { label: 'Noticias',            href: '/news' },
  { label: 'Directorio de Socios',href: '/members' },
  { label: 'Contacto',            href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* ── Barra de utilidades ─────────────────────────────────── */}
      <div className="utility-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-9">
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', color: 'var(--mist)', letterSpacing: '0.03em' }}>
              Cámara Nacional de Comercio, Servicios y Turismo — Xalapa-Enríquez, Ver.
            </span>
            <div className="hidden sm:flex items-center gap-5">
              <a
                href="tel:+522288172145"
                style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', color: 'var(--mist-dark)', letterSpacing: '0.04em' }}
                className="hover:text-white transition-colors"
              >
                +52 228 817 2145
              </a>
              <span style={{ color: 'rgba(212,220,200,0.3)' }}>|</span>
              <a
                href="#"
                style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', color: 'var(--mist-dark)', letterSpacing: '0.04em' }}
                className="hover:text-white transition-colors"
              >
                Acceso de Socios
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Navbar principal ────────────────────────────────────── */}
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[68px]">

            {/* Logotipo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <div className="nav-logo-mark">
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.5rem',
                  color: 'white',
                  lineHeight: 1,
                  paddingBottom: '6px',
                }}>C</span>
              </div>
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '1.125rem',
                  color: 'var(--bark)',
                  lineHeight: 1.1,
                }}>
                  CANACO Xalapa
                </div>
                <div style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--sage)',
                  marginTop: '1px',
                }}>
                  La Ciudad de las Flores
                </div>
              </div>
            </Link>

            {/* Enlaces de navegación — escritorio */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className={`nav-link${pathname === href ? ' !text-moss' : ''}`}
                  style={pathname === href ? { color: 'var(--moss)' } : {}}
                >
                  {label}
                  {pathname === href && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '-4px',
                        left: 0,
                        width: '100%',
                        height: '2px',
                        background: 'var(--ochre)',
                        borderRadius: '1px',
                      }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA + botón móvil */}
            <div className="flex items-center gap-3">
              <Link href="/contact" className="btn-member hidden sm:block">
                Hazte Socio
              </Link>
              <button
                className="lg:hidden p-2"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Abrir menú"
                style={{ color: 'var(--bark)' }}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

          </div>
        </div>

        {/* ── Menú móvil ───────────────────────────────────────── */}
        {menuOpen && (
          <div
            style={{
              background: 'var(--cream)',
              borderTop: '1px solid var(--mist)',
              borderBottom: '3px solid var(--moss)',
            }}
          >
            <div className="max-w-7xl mx-auto px-4 py-4">
              <div className="flex flex-col gap-1">
                {navLinks.map(({ label, href }) => (
                  <Link
                    key={href}
                    href={href}
                    style={{
                      fontFamily: 'var(--font-ui)',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: pathname === href ? 'var(--moss)' : 'var(--bark-light)',
                      padding: '0.6rem 0.5rem',
                      borderBottom: '1px solid var(--mist)',
                    }}
                  >
                    {label}
                  </Link>
                ))}
                <Link href="/contact" className="btn-member mt-3 text-center">
                  Hazte Socio
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
