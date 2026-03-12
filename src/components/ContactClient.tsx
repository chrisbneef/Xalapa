'use client';

function LeafDecor({ className }: { className?: string }) {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path d="M60 10 C80 10, 110 30, 110 60 C110 90, 80 110, 60 110 C40 110, 10 90, 10 60 C10 30, 40 10, 60 10 Z" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3"/>
      <path d="M60 10 Q90 40, 60 110 Q30 40, 60 10 Z" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.2"/>
    </svg>
  );
}

const membershipTiers = [
  {
    name: 'Socio Básico',
    price: '$3,600',
    period: 'MXN / año',
    description: 'Ideal para personas físicas con actividad empresarial y microempresas.',
    features: ['Listado en el directorio de socios', 'Acceso a 4 eventos de networking al año', 'Boletín mensual', 'Gestión y representación empresarial'],
    color: 'var(--sage)',
    highlighted: false,
  },
  {
    name: 'Socio Activo',
    price: '$7,200',
    period: 'MXN / año',
    description: 'Para PYMEs en crecimiento que buscan visibilidad y conexiones.',
    features: ['Todo lo de Básico', 'Acceso ilimitado a eventos', 'Capacitaciones y talleres', 'Apoyo en relaciones gubernamentales', 'Posicionamiento preferente en el directorio'],
    color: 'var(--moss)',
    highlighted: true,
  },
  {
    name: 'Socio Corporativo',
    price: 'Personalizado',
    period: 'Precio especial',
    description: 'Para grandes empresas y socios estratégicos.',
    features: ['Todo lo de Activo', 'Acceso al consejo asesor', 'Oportunidades de co-branding', 'Presentaciones a inversores', 'Exposición en medios y relaciones públicas'],
    color: 'var(--terra)',
    highlighted: false,
  },
];

export default function ContactClient() {
  return (
    <>
      {/* Encabezado de página */}
      <div className="page-hero" style={{ position: 'relative' }}>
        <LeafDecor className="absolute right-16 top-6 text-white opacity-10 hidden lg:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.6rem' }}>
            Participa
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: 'var(--parchment)', marginBottom: '0.75rem' }}>
            Contacto y Membresía
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'rgba(245,237,218,0.75)', maxWidth: '560px', lineHeight: 1.7 }}>
            ¿Listo para unirte a la red empresarial más influyente de Xalapa? Nos encantaría escucharte.
          </p>
        </div>
      </div>

      {/* Planes de membresía */}
      <section style={{ background: 'var(--cream)', padding: '5rem 0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-eyebrow">Planes de Membresía</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}>Elige tu Membresía</h2>
            <div className="divider-leaf" style={{ margin: '0.75rem auto 0' }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {membershipTiers.map(({ name, price, period, description, features, color, highlighted }) => (
              <div
                key={name}
                style={{
                  background: highlighted ? 'var(--moss)' : 'white',
                  border: `2px solid ${highlighted ? 'var(--moss)' : 'var(--mist)'}`,
                  borderRadius: '4px', padding: '2rem', position: 'relative',
                  transform: highlighted ? 'scale(1.02)' : 'none',
                  boxShadow: highlighted ? '0 16px 40px rgba(45,74,30,0.2)' : 'none',
                }}
              >
                {highlighted && (
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'var(--ochre)', color: 'var(--bark)', fontFamily: 'var(--font-ui)', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '0.25rem 0.8rem', borderRadius: '2px', whiteSpace: 'nowrap' }}>
                    Más Popular
                  </div>
                )}

                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: highlighted ? 'var(--parchment)' : 'var(--bark)', marginBottom: '0.4rem' }}>{name}</div>
                <div style={{ marginBottom: '0.75rem' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', fontWeight: 700, color: highlighted ? 'var(--gold)' : color }}>{price}</span>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: highlighted ? 'rgba(245,237,218,0.7)' : 'var(--sage)', marginLeft: '6px' }}>{period}</span>
                </div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.92rem', color: highlighted ? 'rgba(245,237,218,0.75)' : 'var(--bark-light)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {description}
                </p>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem' }}>
                  {features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.6rem' }}>
                      <div style={{ width: '18px', height: '18px', background: highlighted ? 'rgba(212,168,75,0.3)' : 'rgba(45,74,30,0.12)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6l3 3 5-5" stroke={highlighted ? 'var(--gold)' : 'var(--moss)'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: highlighted ? 'rgba(245,237,218,0.82)' : 'var(--bark-light)', lineHeight: 1.5 }}>{f}</span>
                    </li>
                  ))}
                </ul>

                <button style={{ width: '100%', padding: '0.85rem', fontFamily: 'var(--font-ui)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', background: highlighted ? 'var(--ochre)' : 'transparent', color: highlighted ? 'var(--bark)' : 'var(--moss)', border: highlighted ? 'none' : '2px solid var(--moss)', borderRadius: '3px', cursor: 'pointer', transition: 'all 0.2s ease' }}>
                  {price === 'Personalizado' ? 'Consultar Precio' : 'Elegir este Plan'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulario de contacto + información */}
      <section style={{ background: 'var(--parchment)', padding: '5rem 0', borderTop: '1px solid var(--mist)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Información de contacto */}
            <div className="lg:col-span-2">
              <div className="section-eyebrow">Encuéntranos</div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', marginBottom: '0.5rem' }}>Contáctanos</h2>
              <div className="divider-leaf" />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
                    label: 'Dirección',
                    value: 'Calle Ursulo Galván 5, Zona Centro\n91000 Xalapa-Enríquez, Ver., México',
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.68 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
                    label: 'Teléfono',
                    value: '+52 228 817 2145',
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
                    label: 'Correo Electrónico',
                    value: 'info@canacoxalapa.org.mx',
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
                    label: 'Horario de Atención',
                    value: 'Lun–Vie  9:00 – 18:00\nSáb  9:00 – 13:00',
                  },
                ].map(({ icon, label, value }) => (
                  <div key={label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{ width: '40px', height: '40px', background: 'var(--moss)', color: 'white', borderRadius: '3px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {icon}
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--terra)', marginBottom: '0.2rem' }}>{label}</div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--bark-light)', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mapa placeholder */}
              <div style={{ marginTop: '2rem', height: '180px', background: 'linear-gradient(135deg, #2D4A1E, #3E6428)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                <LeafDecor className="absolute text-white opacity-10" />
                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', color: 'rgba(245,237,218,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>[Mapa de Google Maps]</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'rgba(245,237,218,0.5)', marginTop: '4px' }}>Zona Centro, Xalapa</div>
                </div>
              </div>
            </div>

            {/* Formulario */}
            <div className="lg:col-span-3">
              <div style={{ background: 'white', border: '1px solid var(--mist)', borderTop: '4px solid var(--moss)', padding: '2.5rem', borderRadius: '0 0 4px 4px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--bark)', marginBottom: '0.4rem' }}>
                  Envíanos un Mensaje
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.93rem', color: 'var(--bark-light)', marginBottom: '2rem', lineHeight: 1.6 }}>
                  ¿Interesado en la membresía, alianzas o consultas generales? Completa el formulario y te responderemos en un día hábil.
                </p>

                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    {[
                      { id: 'firstName', label: 'Nombre(s)', type: 'text', placeholder: 'Juan' },
                      { id: 'lastName',  label: 'Apellidos', type: 'text', placeholder: 'Pérez García' },
                    ].map(({ id, label, type, placeholder }) => (
                      <div key={id}>
                        <label htmlFor={id} style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--bark-light)', display: 'block', marginBottom: '0.4rem' }}>{label}</label>
                        <input id={id} type={type} placeholder={placeholder} style={{ width: '100%', padding: '0.6rem 0.85rem', fontFamily: 'var(--font-body)', fontSize: '0.95rem', border: '1px solid var(--mist)', borderRadius: '3px', outline: 'none', color: 'var(--bark)', background: 'white' }} />
                      </div>
                    ))}
                  </div>

                  {[
                    { id: 'company', label: 'Empresa / Nombre del Negocio', type: 'text',  placeholder: 'Mi Empresa S.A. de C.V.' },
                    { id: 'email',   label: 'Correo Electrónico',           type: 'email', placeholder: 'nombre@empresa.com' },
                    { id: 'phone',   label: 'Teléfono (opcional)',           type: 'tel',   placeholder: '+52 228 000 0000' },
                  ].map(({ id, label, type, placeholder }) => (
                    <div key={id} style={{ marginBottom: '1rem' }}>
                      <label htmlFor={id} style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--bark-light)', display: 'block', marginBottom: '0.4rem' }}>{label}</label>
                      <input id={id} type={type} placeholder={placeholder} style={{ width: '100%', padding: '0.6rem 0.85rem', fontFamily: 'var(--font-body)', fontSize: '0.95rem', border: '1px solid var(--mist)', borderRadius: '3px', outline: 'none', color: 'var(--bark)', background: 'white' }} />
                    </div>
                  ))}

                  <div style={{ marginBottom: '1rem' }}>
                    <label htmlFor="interest" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--bark-light)', display: 'block', marginBottom: '0.4rem' }}>
                      Me Interesa
                    </label>
                    <select id="interest" style={{ width: '100%', padding: '0.6rem 0.85rem', fontFamily: 'var(--font-body)', fontSize: '0.95rem', border: '1px solid var(--mist)', borderRadius: '3px', outline: 'none', color: 'var(--bark)', background: 'white', cursor: 'pointer' }}>
                      <option>Solicitud de membresía</option>
                      <option>Consulta de inversión</option>
                      <option>Alianza turística</option>
                      <option>Patrocinio de eventos</option>
                      <option>Información general</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: '1.5rem' }}>
                    <label htmlFor="message" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--bark-light)', display: 'block', marginBottom: '0.4rem' }}>
                      Mensaje
                    </label>
                    <textarea id="message" rows={4} placeholder="Cuéntanos sobre tu empresa y cómo podemos ayudarte..." style={{ width: '100%', padding: '0.6rem 0.85rem', fontFamily: 'var(--font-body)', fontSize: '0.95rem', border: '1px solid var(--mist)', borderRadius: '3px', outline: 'none', color: 'var(--bark)', background: 'white', resize: 'vertical', lineHeight: 1.6 }} />
                  </div>

                  <button type="submit" style={{ background: 'var(--terra)', color: 'white', fontFamily: 'var(--font-ui)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.9rem 2.5rem', borderRadius: '3px', border: 'none', cursor: 'pointer', transition: 'background 0.2s ease, transform 0.15s ease' }}>
                    Enviar Mensaje
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
