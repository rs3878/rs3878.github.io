import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/terms-of-service')({
  component: TermsOfServicePage,
})

function ArrowLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
    </svg>
  )
}

const sections = [
  {
    heading: 'Use of Website',
    content: 'This website is provided for informational purposes regarding aviation consulting and equipment sourcing services offered by California Silkwings Aviation Inc.',
  },
  {
    heading: 'No Guarantee of Availability',
    content: 'Product specifications, availability, and service offerings may change without notice.',
  },
  {
    heading: 'No Binding Agreement',
    content: 'Submitting an inquiry or contacting us through this website does not constitute a binding agreement or contract.',
  },
  {
    heading: 'Limitation of Liability',
    content: 'California Silkwings Aviation Inc. is not liable for any direct, indirect, incidental, or consequential damages arising from the use of this website.',
  },
  {
    heading: 'Intellectual Property',
    content: 'All content on this website, including text and images, is the property of California Silkwings Aviation Inc. and may not be used without permission.',
  },
  {
    heading: 'Third-Party Content',
    content: 'We are not responsible for content or services provided by third-party websites linked from this site.',
  },
  {
    heading: 'Governing Law',
    content: 'These terms are governed by the laws of the State of California, United States.',
  },
]

function TermsOfServicePage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--navy)' }}>
      {/* Top nav */}
      <div style={{ borderBottom: '1px solid rgba(46,74,110,0.4)', padding: '1.25rem 2.5rem' }}>
        <Link
          to="/"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, transition: 'color 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
        >
          <ArrowLeftIcon />
          Back to Home
        </Link>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '52rem', margin: '0 auto', padding: '5rem 2.5rem 6rem' }}>
        {/* Eyebrow */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ width: '2rem', height: '1px', background: 'var(--gold)' }} />
          <span style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>
            Legal
          </span>
        </div>

        <h1 className="display-font" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: 'var(--off-white)', marginBottom: '0.75rem', lineHeight: 1 }}>
          TERMS OF SERVICE
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '3.5rem', fontWeight: 300 }}>
          Last updated: 2026
        </p>

        <p style={{ fontSize: '1rem', lineHeight: 1.8, color: 'var(--text)', marginBottom: '3rem', fontWeight: 300, borderLeft: '3px solid var(--gold)', paddingLeft: '1.25rem' }}>
          By accessing and using this website, you agree to the following terms and conditions.
        </p>

        {/* Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {sections.map((s) => (
            <div key={s.heading} style={{ borderBottom: '1px solid rgba(46,74,110,0.3)', paddingBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, marginBottom: '0.75rem' }}>
                {s.heading}
              </h2>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--text)', fontWeight: 300 }}>
                {s.content}
              </p>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h2 style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, marginBottom: '0.75rem' }}>
              Contact
            </h2>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--text)', fontWeight: 300 }}>
              For questions regarding these terms, contact us at{' '}
              <a href="mailto:eliza@californiasilkwings.com" style={{ color: 'var(--gold)', transition: 'opacity 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                eliza@californiasilkwings.com
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Footer strip */}
      <div style={{ borderTop: '1px solid rgba(46,74,110,0.4)', padding: '1.5rem 2.5rem' }}>
        <div style={{ maxWidth: '52rem', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.75rem', color: 'rgba(139,160,187,0.5)', letterSpacing: '0.05em' }}>
            © 2025 California Silkwings Aviation Inc. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/privacy-policy" style={{ fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '0.08em', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}>
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" style={{ fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.08em', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
