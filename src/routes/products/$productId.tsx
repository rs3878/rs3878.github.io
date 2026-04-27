import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'

export const Route = createFileRoute('/products/$productId')({
  component: ProductDetailPage,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Product not found')
    return product
  },
})

function ArrowLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.28h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6 6l1.27-.9a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z"/>
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  )
}

function ProductDetailPage() {
  const product = Route.useLoaderData()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--navy)' }}>
      {/* Top nav bar */}
      <div style={{ borderBottom: '1px solid rgba(46,74,110,0.4)', padding: '1.25rem 2.5rem' }}>
        <Link
          to="/"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, transition: 'color 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
        >
          <ArrowLeftIcon />
          Back to Products
        </Link>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '4rem 2.5rem', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '4rem', alignItems: 'start' }}>
        {/* Image */}
        <div style={{ position: 'sticky', top: '2rem' }}>
          <div style={{ position: 'relative', borderRadius: '2px', overflow: 'hidden', background: 'var(--navy-mid)', border: '1px solid rgba(46,74,110,0.6)', aspectRatio: '4/3' }}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.8) contrast(1.1)' }}
            />
            {/* Category badge */}
            <div style={{
              position: 'absolute', top: '1.25rem', left: '1.25rem',
              background: 'rgba(8,13,26,0.9)', border: '1px solid rgba(200,155,60,0.5)',
              padding: '0.3rem 0.9rem',
              fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700,
              fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase',
              color: 'var(--gold)',
            }}>
              {product.category}
            </div>
          </div>
        </div>

        {/* Details */}
        <div>
          {/* Eyebrow */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <div style={{ width: '1.5rem', height: '1px', background: 'var(--gold)' }} />
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>
              California Silkwings Equipment
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, color: 'var(--off-white)', marginBottom: '0.5rem', letterSpacing: '0.03em', lineHeight: 1.05 }}>
            {product.name}
          </h1>
          <p style={{ fontSize: '1rem', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 400, fontStyle: 'italic', marginBottom: '1.75rem', letterSpacing: '0.02em' }}>
            {product.tagline}
          </p>

          <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--text)', marginBottom: '2.5rem', fontWeight: 300 }}>
            {product.description}
          </p>

          {/* Specs table */}
          <div style={{ marginBottom: '2.5rem' }}>
            <h3 style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, marginBottom: '1rem' }}>
              Key Specifications
            </h3>
            <div className="card-dark" style={{ borderRadius: '2px', overflow: 'hidden' }}>
              {product.specs.map((spec, i) => (
                <div key={spec.label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '0.75rem 1.25rem',
                  background: i % 2 === 0 ? 'transparent' : 'rgba(15,30,56,0.4)',
                  borderBottom: i < product.specs.length - 1 ? '1px solid rgba(46,74,110,0.3)' : 'none',
                }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 300 }}>{spec.label}</span>
                  <span style={{ fontSize: '0.875rem', color: 'var(--off-white)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, letterSpacing: '0.05em' }}>{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing note */}
          <div style={{ background: 'rgba(200,155,60,0.07)', border: '1px solid rgba(200,155,60,0.25)', borderLeft: '3px solid var(--gold)', padding: '1rem 1.25rem', marginBottom: '2rem', borderRadius: '0 2px 2px 0' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 1.6, fontWeight: 300 }}>
              <span style={{ color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700 }}>PRICING & AVAILABILITY — </span>
              Contact our sales team directly. Pricing varies by configuration and order volume. Government POs and institutional procurement welcome.
            </p>
          </div>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="tel:+15550000000" className="btn-gold" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <PhoneIcon />
              Call to Order
            </a>
            <a href={`mailto:eliza@californiasilkwings.com?subject=Inquiry: ${encodeURIComponent(product.name)}`} className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MailIcon />
              Email Inquiry
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
