import { useNavigate, NavLink } from 'react-router-dom'

const CALENDLY = 'https://calendly.com/thewellbeingcognoscente'
const WEBSITE  = 'https://usi101.com'
const EMAIL    = 'mailto:support@thewellbeingc.com'

const SERVICES = [
  {
    path: '/mentor',
    badge: 'Mentorship',
    badgeStyle: 'badge--navy',
    title: 'Mentor Before\nThe Mirror',
    desc: 'A safe, guided space to find yourself, reconnect with your true identity, and live from that place. One-to-one mentoring with Usi — before the mirror of professional help.',
    cta: 'Begin Your Journey',
    icon: '🪞',
    color: 'var(--navy)',
    bg: 'var(--navy)',
    light: 'rgba(44,55,72,0.07)',
  },
  {
    path: '/anchor',
    badge: 'Professional Network',
    badgeStyle: 'badge--teal',
    title: 'The Anchor\nNetwork',
    desc: 'A curated space of culture-aware therapists, coaches and counsellors. If your needs go beyond mentoring, we will walk you to the right professional door.',
    cta: 'Find Your Anchor',
    icon: '⚓',
    color: 'var(--teal-dark)',
    bg: 'var(--teal)',
    light: 'var(--teal-light)',
  },
  {
    path: '/productivity',
    badge: 'Business Support',
    badgeStyle: 'badge--gold',
    title: 'The Productivity\nBundle',
    desc: 'Digital systems, backend setup and a strong digital footprint for small businesses and sole traders. Work smarter, not harder — starting with your foundations.',
    cta: 'Build Your Business',
    icon: '⚙️',
    color: 'var(--gold-dark)',
    bg: 'var(--gold)',
    light: 'var(--gold-light)',
  },
  {
    path: '/books',
    badge: 'Bookstore',
    badgeStyle: 'badge--sage',
    title: 'The Bookstore',
    desc: "Books written for moments exactly like this. Start at your own pace, in your own time. Each title is a companion for the journey inward — and forward.",
    cta: 'Explore the Books',
    icon: '📚',
    color: 'var(--sage)',
    bg: 'var(--sage)',
    light: 'var(--sage-light)',
  },
]

export default function Landing() {
  const navigate = useNavigate()
  return (
    <div className="page-wrap">
      <Nav />

      {/* ── Hero ── */}
      <section style={{
        background: 'var(--navy)',
        color: 'var(--white)',
        padding: '80px 24px 64px',
        textAlign: 'center',
      }}>
        <div className="container fade-in" style={{ maxWidth: 640 }}>
          <div style={{ marginBottom: 28 }}>
            <MindByTWCLogo size="lg" light />
          </div>
          <h1 style={{
            color: 'var(--white)', fontSize: 'clamp(34px,5.5vw,54px)',
            marginBottom: 20, lineHeight: 1.15,
          }}>
            Find Your Way.<br />
            <em style={{ color: 'var(--teal)' }}>Live From Your Truth.</em>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 17, lineHeight: 1.75, marginBottom: 40, maxWidth: 520, margin: '0 auto 40px' }}>
            Whether you are navigating identity, trauma, single motherhood, cultural disconnect
            or building something of your own — you are in the right place.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn--teal btn--lg" onClick={() => navigate('/diagnosis')}>
              Take the Life Diagnosis →
            </button>
            <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn--outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.4)' }}>
              Book a Conversation
            </a>
          </div>
          <p style={{ marginTop: 20, fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>
            Free · Confidential · No pressure
          </p>
        </div>
      </section>

      {/* ── Diagnosis Nudge ── */}
      <section style={{ background: 'var(--teal-light)', padding: '40px 24px', textAlign: 'center', borderBottom: '1px solid rgba(61,158,120,0.2)' }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <p style={{ fontSize: 16, color: 'var(--teal-dark)', fontFamily: 'var(--font-heading)', fontStyle: 'italic', marginBottom: 12 }}>
            "Not sure where to start?"
          </p>
          <p style={{ fontSize: 15, color: 'var(--gray-700)', marginBottom: 20 }}>
            Our free Life Diagnosis takes 3 minutes and tells you exactly which service fits where you are right now.
          </p>
          <button className="btn btn--teal" onClick={() => navigate('/diagnosis')}>
            Start My Life Diagnosis — It is Free
          </button>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section style={{ padding: '64px 24px' }}>
        <div className="container--wide">
          <h2 style={{ textAlign: 'center', fontSize: 30, marginBottom: 8 }}>How We Can Support You</h2>
          <p style={{ textAlign: 'center', color: 'var(--gray-500)', marginBottom: 48, fontSize: 15 }}>
            Every service is designed to meet you exactly where you are.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {SERVICES.map(s => (
              <ServiceCard key={s.path} service={s} onClick={() => navigate(s.path)} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Dedicated Spaces ── */}
      <section style={{ background: 'var(--warm-white-dk)', padding: '56px 24px' }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <h2 style={{ textAlign: 'center', fontSize: 28, marginBottom: 12 }}>Dedicated Spaces</h2>
          <p style={{ textAlign: 'center', color: 'var(--gray-500)', marginBottom: 40, fontSize: 15 }}>
            MindByTWC holds space for those who have often felt unseen.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[
              { icon: '👑', title: 'The Single Mother', desc: 'A dedicated space that honours the strength, complexity and unique needs of single mothers navigating life on all fronts.' },
              { icon: '🌍', title: 'Multicultural Women', desc: 'Culture-aware support for women navigating identity, belonging, and growth across cultural worlds.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{icon}</div>
                <h3 style={{ fontSize: 17, marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: 13, color: 'var(--gray-500)', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About / Mission ── */}
      <section style={{ padding: '56px 24px', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: 600, textAlign: 'center' }}>
          <span className="badge badge--sage" style={{ marginBottom: 20 }}>Mind & Matter by TWC</span>
          <h2 style={{ fontSize: 28, marginBottom: 16 }}>Before the mirror of professional help, there is mentorship.</h2>
          <p style={{ color: 'var(--gray-700)', fontSize: 16, lineHeight: 1.8, marginBottom: 28 }}>
            MindByTWC exists in the space between where you are and where you need to be.
            Not therapy. Not coaching. Mentorship — guided by someone who has walked through
            the fire and knows the way out.
          </p>
          <a href={WEBSITE} target="_blank" rel="noreferrer" className="btn btn--outline">
            Know More at usi101.com
          </a>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: 'var(--navy)', color: 'var(--white)', padding: '56px 24px', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: 520 }}>
          <h2 style={{ color: 'var(--white)', fontSize: 28, marginBottom: 12 }}>
            You do not have to figure this out alone.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 32, fontSize: 16, lineHeight: 1.7 }}>
            One conversation could change everything. Book a free call with Usi today.
          </p>
          <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn--teal btn--lg">
            Book a Free Conversation →
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}

/* ── Service card ───────────────────────────────────────────── */
function ServiceCard({ service, onClick }) {
  const { badge, badgeStyle, title, desc, cta, icon, light } = service
  return (
    <div
      className="card"
      onClick={onClick}
      style={{ cursor: 'pointer', transition: 'var(--transition)', borderTop: `3px solid ${service.bg}` }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
    >
      <div style={{ fontSize: 32, marginBottom: 16 }}>{icon}</div>
      <span className={`badge ${badgeStyle}`} style={{ marginBottom: 12 }}>{badge}</span>
      <h3 style={{ fontSize: 20, marginBottom: 10, whiteSpace: 'pre-line' }}>{title}</h3>
      <p style={{ fontSize: 14, color: 'var(--gray-500)', lineHeight: 1.7, marginBottom: 20 }}>{desc}</p>
      <span style={{ fontSize: 14, fontWeight: 600, color: service.color, textDecoration: 'underline' }}>{cta} →</span>
    </div>
  )
}

/* ── Shared Nav ─────────────────────────────────────────────── */
export function Nav() {
  return (
    <nav className="nav">
      <div className="nav__inner">
        <NavLink to="/"><MindByTWCLogo /></NavLink>
        <div className="nav__links">
          {[
            ['/diagnosis', 'Life Diagnosis'],
            ['/mentor', 'Mentorship'],
            ['/anchor', 'Anchor Network'],
            ['/productivity', 'Productivity'],
            ['/books', 'Books'],
          ].map(([path, label]) => (
            <NavLink key={path} to={path} className={({ isActive }) => `nav__link${isActive ? ' nav__link--active' : ''}`}>
              {label}
            </NavLink>
          ))}
        </div>
        <a href="mailto:support@thewellbeingc.com" className="btn btn--teal btn--sm">Get in Touch</a>
      </div>
    </nav>
  )
}

/* ── Shared Footer ──────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="footer">
      <MindByTWCLogo light />
      <p style={{ marginTop: 16, marginBottom: 8 }}>
        <a href={EMAIL}>support@thewellbeingc.com</a>
        {' · '}
        <a href={CALENDLY} target="_blank" rel="noreferrer">Book a Conversation</a>
        {' · '}
        <a href={WEBSITE} target="_blank" rel="noreferrer">usi101.com</a>
      </p>
      <p style={{ opacity: 0.5, fontSize: 12 }}>
        © 2026 MindByTWC · The Wellbeing Cognoscente Limited
      </p>
    </footer>
  )
}

/* ── Logo ───────────────────────────────────────────────────── */
export function MindByTWCLogo({ size = 'md', light = false }) {
  const color = light ? 'var(--white)' : 'var(--navy)'
  const accent = 'var(--teal)'
  const sizes = { sm: [14, 10, 8], md: [18, 13, 10], lg: [24, 17, 13] }
  const [main, sub, tag] = sizes[size] || sizes.md
  return (
    <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 0, lineHeight: 1 }}>
      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: main, color, letterSpacing: '-0.01em' }}>Mind</span>
      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontStyle: 'italic', fontSize: sub, color: accent, margin: '0 1px' }}>By</span>
      <span style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: tag, color, letterSpacing: '0.1em' }}>TWC</span>
    </div>
  )
}
