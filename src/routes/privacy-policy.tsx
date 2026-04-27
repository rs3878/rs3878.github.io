import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/privacy-policy')({
  component: PrivacyPolicyPage,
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
    heading: 'Information We Collect',
    content: 'We collect information that you voluntarily provide through our website forms, including your name, email address, company, and inquiry details.',
  },
  {
    heading: 'How We Use Your Information',
    content: null,
    list: [
      'Respond to inquiries and provide requested information',
      'Communicate regarding our services and solutions',
      'Improve our website and user experience',
    ],
  },
  {
    heading: 'Information Sharing',
    content: 'We do not sell, rent, or share your personal information with third parties for marketing purposes.',
  },
  {
    heading: 'Data Security',
    content: 'We take reasonable measures to protect your information but cannot guarantee absolute security.',
  },
  {
    heading: 'Cookies and Analytics',
    content: 'We may use basic analytics tools to understand website usage and improve performance.',
  },
  {
    heading: 'Third-Party Links',
    content: 'Our website may contain links to external sites. We are not responsible for their content or privacy practices.',
  },
]

function PrivacyPolicyPage() {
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
          PRIVACY POLICY
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '3.5rem', fontWeight: 300 }}>
          Last updated: 2026
        </p>

        <p style={{ fontSize: '1rem', lineHeight: 1.8, color: 'var(--text)', marginBottom: '3rem', fontWeight: 300, borderLeft: '3px solid var(--gold)', paddingLeft: '1.25rem' }}>
          California Silkwings Aviation Inc. ("we", "our", or "us") respects your privacy and is committed to protecting your information.
        </p>

        {/* Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {sections.map((s) => (
            <div key={s.heading} style={{ borderBottom: '1px solid rgba(46,74,110,0.3)', paddingBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, marginBottom: '0.75rem' }}>
                {s.heading}
              </h2>
              {s.content && (
                <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--text)', fontWeight: 300 }}>
                  {s.content}
                </p>
              )}
              {s.list && (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {s.list.map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--text)', fontWeight: 300 }}>
                      <span style={{ color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, flexShrink: 0 }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Contact */}
          <div>
            <h2 style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 700, marginBottom: '0.75rem' }}>
              Contact
            </h2>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--text)', fontWeight: 300 }}>
              For privacy-related questions, contact us at{' '}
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
            <Link to="/privacy-policy" style={{ fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.08em', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600 }}>
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" style={{ fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '0.08em', fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 600, transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
