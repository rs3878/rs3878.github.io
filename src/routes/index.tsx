import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function PlaneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21 4 19 2c-2-2-4-2-5.5-.5L10 5 1.8 6.2l-1 1 4.5 2.3L7 11l-2 1-1 1 3 1 1 3 1-1 1-2 2.2 1.5 2.3 4.5 1-1z"/>
    </svg>
  )
}

function HeadsetIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.28h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6 6l1.27-.9a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z"/>
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
    </svg>
  )
}

function HeroSection() {
  return (
    <section className="relative min-h-screen grid-bg flex flex-col overflow-hidden">
      {/* Radial glow */}
      <div
        style={{
          position: 'absolute', inset: 0, zIndex: 0,
          background: 'radial-gradient(ellipse 80% 60% at 65% 40%, rgba(30,58,96,0.55) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Diagonal accent bar */}
      <div
        style={{
          position: 'absolute', top: 0, right: 0, width: '45%', height: '100%', zIndex: 0,
          background: 'linear-gradient(135deg, transparent 0%, rgba(15,30,56,0.7) 50%, rgba(8,13,26,0.9) 100%)',
          clipPath: 'polygon(25% 0, 100% 0, 100% 100%, 0% 100%)',
          borderLeft: '1px solid rgba(200,155,60,0.15)',
          pointerEvents: 'none',
        }}
      />

      {/* Nav */}
      <nav style={{ position: 'relative', zIndex: 10, padding: '1.5rem 2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(46,74,110,0.4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ color: 'var(--gold)' }}>
            <PlaneIcon />
          </div>
          <span className="display-font" style={{ fontSize: '1.5rem', color: 'var(--off-white)', letterSpacing: '0.08em' }}>
            CALIFORNIA SILKWINGS
          </span>
          <span style={{ fontSize: '0.65rem', color: 'var(--muted)', letterSpacing: '0.15em', textTransform: 'uppercase', marginLeft: '0.25rem', marginTop: '3px' }}>
            Aviation
          </span>
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#products" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--off-white)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}>
            Products
          </a>
          <a href="#about" style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--off-white)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}>
            About
          </a>
          <a href="#contact" className="btn-gold" style={{ fontSize: '0.75rem' }}>
            Contact Us
          </a>
        </div>
      </nav>

      {/* Hero content */}
      <div style={{ position: 'relative', zIndex: 10, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem 2.5rem 6rem', maxWidth: '72rem', margin: '0 auto', width: '100%' }}>

        {/* Eyebrow */}
        <div className="fade-up delay-1" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '2rem', height: '1px', background: 'var(--gold)' }} />
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>
            Professional Aviation Equipment
          </span>
        </div>

        {/* Main headline */}
        <h1 className="display-font fade-up delay-2" style={{ fontSize: 'clamp(4rem, 10vw, 9rem)', lineHeight: 0.9, color: 'var(--off-white)', marginBottom: '0' }}>
          ABOVE<br />
          <span style={{ color: 'var(--gold)', WebkitTextStroke: '1px var(--gold)', WebkitTextFillColor: 'transparent' }}>
            ALL ELSE.
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="fade-up delay-3" style={{ maxWidth: '42rem', fontSize: '1.1rem', lineHeight: 1.7, color: 'var(--text)', marginTop: '2rem', marginBottom: '3rem', fontWeight: 300 }}>
          From helicopter helmets to professional UAVs and night vision systems — California Silkwings supplies the aviation community with equipment engineered for the most demanding operational environments.
        </p>

        <div className="fade-up delay-4" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <a href="#products" className="btn-gold">View Products</a>
          <a href="#contact" className="btn-outline">Request Quote</a>
        </div>
      </div>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function ProductsSection() {
  const primary = products[0]
  const secondary = products[1]

  return (
    <section id="products" style={{ background: 'var(--navy-mid)', padding: '6rem 0', position: 'relative' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 2.5rem' }}>

        {/* Section header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ width: '2rem', height: '1px', background: 'var(--gold)' }} />
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>
            Product Catalog
          </span>
        </div>
        <h2 className="display-font" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--off-white)', marginBottom: '0.5rem' }}>
          OUR EQUIPMENT
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '1rem', maxWidth: '36rem', marginBottom: '4rem', fontWeight: 300 }}>
          All pricing and availability discussed directly. Contact us for specifications, customization, and bulk orders.
        </p>

        {/* Primary product — LH350 */}
        <div className="card-dark" style={{
          display: 'flex', flexWrap: 'wrap',
          borderRadius: '2px', overflow: 'hidden',
          borderLeft: '3px solid var(--gold)',
          marginBottom: '3rem',
        }}>
          {/* Image */}
          <div style={{ flex: '0 0 55%', minWidth: 'min(100%, 320px)', position: 'relative', overflow: 'hidden', background: 'var(--navy)', aspectRatio: '16/10' }}>
            <img
              src={primary.image}
              alt={primary.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.75) contrast(1.1)', transition: 'transform 0.6s ease, filter 0.4s ease' }}
              onMouseEnter={e => {
                const img = e.currentTarget as HTMLImageElement
                img.style.transform = 'scale(1.03)'
                img.style.filter = 'brightness(0.9) contrast(1.1)'
              }}
              onMouseLeave={e => {
                const img = e.currentTarget as HTMLImageElement
                img.style.transform = 'scale(1)'
                img.style.filter = 'brightness(0.75) contrast(1.1)'
              }}
            />
            {/* Featured badge */}
            <div style={{
              position: 'absolute', top: '1.25rem', left: '1.25rem',
              background: 'var(--gold)', color: 'var(--navy)',
              padding: '0.3rem 0.9rem',
              fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700,
              fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase',
            }}>
              Featured
            </div>
            {/* Category tag */}
            <div style={{
              position: 'absolute', bottom: '1.25rem', left: '1.25rem',
              background: 'rgba(8,13,26,0.85)', border: '1px solid rgba(200,155,60,0.4)',
              padding: '0.25rem 0.75rem',
              fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600,
              fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase',
              color: 'var(--gold)',
            }}>
              {primary.category}
            </div>
          </div>

          {/* Content */}
          <div style={{ flex: 1, minWidth: 'min(100%, 280px)', padding: '2.75rem 2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 className="display-font" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', color: 'var(--off-white)', marginBottom: '0.5rem', letterSpacing: '0.02em', lineHeight: 1.05 }}>
              {primary.name}
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--gold)', fontStyle: 'italic', fontWeight: 300, marginBottom: '1.5rem', lineHeight: 1.6 }}>
              {primary.tagline}
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {primary.features.map((f) => (
                <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.85rem', color: 'var(--text)', fontWeight: 300, lineHeight: 1.5 }}>
                  <span style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '2px' }}><CheckIcon /></span>
                  {f}
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link
                to="/products/$productId"
                params={{ productId: primary.id.toString() }}
                className="btn-gold"
                style={{ fontSize: '0.75rem' }}
              >
                View Details
              </Link>
              <a href="#contact" className="btn-outline" style={{ fontSize: '0.75rem' }}>
                Request a Quote
              </a>
            </div>
          </div>
        </div>

        {/* Secondary product — LH250 */}
        <div className="card-dark" style={{
          display: 'flex', flexWrap: 'wrap-reverse',
          borderRadius: '2px', overflow: 'hidden',
          border: '1px solid rgba(46,74,110,0.5)',
        }}>
          {/* Content */}
          <div style={{ flex: 1, minWidth: 'min(100%, 280px)', padding: '2.25rem 2.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {/* Category */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <div style={{ width: '1.25rem', height: '1px', background: 'var(--gold)' }} />
              <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>
                {secondary.category}
              </span>
            </div>
            <h3 className="display-font" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.25rem)', color: 'var(--off-white)', marginBottom: '0.5rem', letterSpacing: '0.02em', lineHeight: 1.05 }}>
              {secondary.name}
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--gold)', fontStyle: 'italic', fontWeight: 300, marginBottom: '1.25rem', lineHeight: 1.6 }}>
              {secondary.tagline}
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {secondary.features.map((f) => (
                <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.825rem', color: 'var(--muted)', fontWeight: 300, lineHeight: 1.5 }}>
                  <span style={{ color: 'rgba(200,155,60,0.7)', flexShrink: 0, marginTop: '2px' }}><CheckIcon /></span>
                  {f}
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link
                to="/products/$productId"
                params={{ productId: secondary.id.toString() }}
                className="btn-gold"
                style={{ fontSize: '0.75rem' }}
              >
                View Details
              </Link>
              <a href="#contact" className="btn-outline" style={{ fontSize: '0.75rem' }}>
                Request a Quote
              </a>
            </div>
          </div>

          {/* Image */}
          <div style={{ flex: '0 0 45%', minWidth: 'min(100%, 280px)', position: 'relative', overflow: 'hidden', background: 'var(--navy)', aspectRatio: '16/10' }}>
            <img
              src={secondary.image}
              alt={secondary.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.65) contrast(1.1)', transition: 'transform 0.6s ease, filter 0.4s ease' }}
              onMouseEnter={e => {
                const img = e.currentTarget as HTMLImageElement
                img.style.transform = 'scale(1.03)'
                img.style.filter = 'brightness(0.8) contrast(1.1)'
              }}
              onMouseLeave={e => {
                const img = e.currentTarget as HTMLImageElement
                img.style.transform = 'scale(1)'
                img.style.filter = 'brightness(0.65) contrast(1.1)'
              }}
            />
          </div>
        </div>

      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" style={{ background: 'var(--navy)', padding: '6rem 0', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', right: '-5rem', top: '50%', transform: 'translateY(-50%)',
        fontFamily: 'Bebas Neue, sans-serif', fontSize: '20rem', lineHeight: 1,
        color: 'rgba(46,74,110,0.08)', pointerEvents: 'none', userSelect: 'none', whiteSpace: 'nowrap',
      }}>
        CALIFORNIA SILKWINGS
      </div>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 2.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '2rem', height: '1px', background: 'var(--gold)' }} />
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>
                About California Silkwings
              </span>
            </div>
            <h2 className="display-font" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: 'var(--off-white)', marginBottom: '1.5rem', lineHeight: 0.95 }}>
              TRUSTED BY<br />PROFESSIONALS
            </h2>
            <p style={{ fontSize: '1rem', lineHeight: 1.8, color: 'var(--text)', marginBottom: '1.5rem', fontWeight: 300 }}>
              California Silkwings Aviation was founded by experienced rotary-wing pilots and avionics engineers who understood a simple truth: the right equipment saves lives. We source, distribute, and support professional-grade aviation equipment for military contractors, law enforcement aviation units, commercial operators, and serious enthusiasts.
            </p>
            <p style={{ fontSize: '1rem', lineHeight: 1.8, color: 'var(--text)', marginBottom: '2rem', fontWeight: 300 }}>
              Every product in our catalog has been evaluated in the field. We don't sell what we wouldn't fly with ourselves. Procurement, customization, and ongoing support are all handled through our direct sales team.
            </p>
            <a href="#contact" className="btn-gold">Talk to Our Team</a>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {[
              { icon: <ShieldIcon />, title: 'Certified Equipment', desc: 'All products meet or exceed relevant FAA, EASA, and MIL-SPEC standards for their category.' },
              { icon: <PlaneIcon />, title: 'Operator-Led Selection', desc: 'Our catalog is curated by active pilots and aviation professionals with real mission experience.' },
              { icon: <HeadsetIcon />, title: 'Direct Support', desc: 'No call centers. You reach our technical team directly for any inquiry or post-sale support.' },
              { icon: <MailIcon />, title: 'Custom Orders', desc: 'Bulk orders, custom configurations, and OEM variations available on request.' },
            ].map((item) => (
              <div key={item.title} className="card-dark" style={{ padding: '1.25rem', borderRadius: '2px' }}>
                <div style={{ color: 'var(--gold)', marginBottom: '0.75rem' }}>{item.icon}</div>
                <h4 style={{ fontSize: '0.95rem', marginBottom: '0.5rem', color: 'var(--off-white)' }}>{item.title}</h4>
                <p style={{ fontSize: '0.8rem', lineHeight: 1.6, color: 'var(--muted)', fontWeight: 300 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" style={{ background: 'var(--navy-mid)', padding: '6rem 0' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 2.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '2rem', height: '1px', background: 'var(--gold)' }} />
              <span style={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>
                Get in Touch
              </span>
            </div>
            <h2 className="display-font" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: 'var(--off-white)', marginBottom: '1.5rem', lineHeight: 0.95 }}>
              READY TO<br />EQUIP YOUR<br />OPERATION?
            </h2>
            <p style={{ fontSize: '1rem', lineHeight: 1.8, color: 'var(--text)', marginBottom: '2.5rem', fontWeight: 300 }}>
              All orders, pricing inquiries, and technical questions are handled through our direct sales team. We typically respond within 24 hours. No obligation consultation available.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Contact person */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '2.5rem', height: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(200,155,60,0.3)', color: 'var(--gold)', flexShrink: 0 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>Direct Contact</div>
                  <div style={{ fontSize: '1.1rem', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, letterSpacing: '0.05em', color: 'var(--off-white)' }}>Eliza Wu</div>
                </div>
              </div>

              <a href="tel:+16266738907" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text)', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--off-white)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}>
                <div style={{ width: '2.5rem', height: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(200,155,60,0.3)', color: 'var(--gold)', flexShrink: 0 }}>
                  <PhoneIcon />
                </div>
                <div>
                  <div style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>Phone</div>
                  <div style={{ fontSize: '1.1rem', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, letterSpacing: '0.05em' }}>626-673-8907</div>
                </div>
              </a>

              <a href="mailto:eliza@californiasilkwings.com" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text)', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--off-white)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}>
                <div style={{ width: '2.5rem', height: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(200,155,60,0.3)', color: 'var(--gold)', flexShrink: 0 }}>
                  <MailIcon />
                </div>
                <div>
                  <div style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>Email</div>
                  <div style={{ fontSize: '1.1rem', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, letterSpacing: '0.05em' }}>eliza@californiasilkwings.com</div>
                </div>
              </a>
            </div>
          </div>

          {/* Hours + notes */}
          <div>
            <div className="card-dark" style={{ padding: '2rem', borderRadius: '2px', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.25rem', fontFamily: 'Barlow Condensed, sans-serif' }}>
                Business Hours
              </h3>
              {[
                { day: 'Monday – Friday', hours: '08:00 – 17:00 EST' },
                { day: 'Saturday', hours: '09:00 – 13:00 EST' },
                { day: 'Sunday', hours: 'Closed' },
              ].map((row) => (
                <div key={row.day} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid rgba(46,74,110,0.5)', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--muted)' }}>{row.day}</span>
                  <span style={{ color: 'var(--off-white)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>{row.hours}</span>
                </div>
              ))}
            </div>

            <div className="card-dark" style={{ padding: '1.5rem', borderRadius: '2px', borderLeft: '3px solid var(--gold)' }}>
              <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: 'var(--muted)', fontWeight: 300 }}>
                <span style={{ color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>NOTE: </span>
                California Silkwings does not process online payments. All purchases are finalized via phone or email with our sales team. Government and institutional purchase orders accepted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', borderTop: '1px solid rgba(46,74,110,0.5)', padding: '2rem 2.5rem' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ color: 'var(--gold)', opacity: 0.7 }}><PlaneIcon /></span>
          <span className="display-font" style={{ fontSize: '1.1rem', color: 'var(--muted)', letterSpacing: '0.08em' }}>CALIFORNIA SILKWINGS</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
          <p style={{ fontSize: '0.75rem', color: 'rgba(139,160,187,0.5)', letterSpacing: '0.05em', margin: 0 }}>
            © 2025 California Silkwings Aviation Inc. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <Link to="/privacy-policy" style={{ fontSize: '0.7rem', color: 'rgba(139,160,187,0.4)', letterSpacing: '0.08em', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(139,160,187,0.4)')}>
              Privacy Policy
            </Link>
            <span style={{ fontSize: '0.7rem', color: 'rgba(139,160,187,0.2)' }}>|</span>
            <Link to="/terms-of-service" style={{ fontSize: '0.7rem', color: 'rgba(139,160,187,0.4)', letterSpacing: '0.08em', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(139,160,187,0.4)')}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </>
  )
}
