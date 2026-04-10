import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Nav, Footer } from './Landing'

const CALENDLY = 'https://calendly.com/thewellbeingcognoscente'

const SERVICE_MAP = {
  MENTOR: {
    path: '/mentor',
    icon: '🪞',
    title: 'Mentor Before The Mirror',
    badge: 'Mentorship',
    badgeColor: 'var(--navy)',
    color: 'var(--navy)',
    desc: 'This is exactly where mentorship begins. Mentor Before The Mirror was created for moments like yours — where you need a steady, experienced voice to walk alongside you before the mirror of professional help.',
    cta: 'Begin Your Journey',
    ctaStyle: 'btn--navy',
  },
  ANCHOR: {
    path: '/anchor',
    icon: '⚓',
    title: 'The Anchor Network',
    badge: 'Professional Support',
    badgeColor: 'var(--teal-dark)',
    color: 'var(--teal-dark)',
    desc: 'What you are carrying may need more than mentoring alone can reach — and that is completely okay. The Anchor Network connects you with culture-aware therapists, coaches and counsellors who truly understand your world.',
    cta: 'Find Your Anchor',
    ctaStyle: 'btn--teal',
  },
  COMPASS: {
    path: '/mentor',
    icon: '🧭',
    title: 'The Compass Suite',
    badge: 'Structured Mentorship',
    badgeColor: 'var(--sage)',
    color: 'var(--sage)',
    desc: 'You are ready for structure and direction. The Compass Suite offers guided mentorship courses through Mentor Before The Mirror — a clear framework to walk through at your own pace, with Usi beside you.',
    cta: 'Explore The Compass Suite',
    ctaStyle: 'btn--outline',
  },
  PRODUCTIVITY: {
    path: '/productivity',
    icon: '⚙️',
    title: 'The Productivity Bundle',
    badge: 'Business Support',
    badgeColor: 'var(--gold-dark)',
    color: 'var(--gold-dark)',
    desc: 'Your focus is your business — and it deserves a solid foundation. The Productivity Bundle gives small businesses and sole traders the digital systems, backend structure and online presence to work smarter.',
    cta: 'Build Your Business',
    ctaStyle: 'btn--gold',
  },
  BOOKS: {
    path: '/books',
    icon: '📚',
    title: 'The Bookstore',
    badge: 'Self-Paced',
    badgeColor: 'var(--sage)',
    color: 'var(--sage)',
    desc: 'Sometimes the first step is a quiet one — just you and a book. Our titles are written for moments exactly like this. Start here, at your own pace, and let the words meet you where you are.',
    cta: 'Explore the Books',
    ctaStyle: 'btn--outline',
  },
}

export default function DiagnosisResults() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)

  useEffect(() => {
    const raw = sessionStorage.getItem('mindProfile')
    if (!raw) { navigate('/diagnosis'); return }
    setData(JSON.parse(raw))
  }, [navigate])

  if (!data) return null

  const { form, diagnosis } = data
  const primary = SERVICE_MAP[diagnosis.primary] || SERVICE_MAP.MENTOR
  const secondary = diagnosis.secondary ? SERVICE_MAP[diagnosis.secondary] : null
  const readinessLabel = ['', 'Right now', 'Soon', 'In about 3 months', 'In 4-5 months', 'In about 6 months'][form.readiness] || ''

  return (
    <div className="page-wrap">
      <Nav />

      {/* Hero */}
      <section style={{ background: 'var(--navy)', color: 'white', padding: '56px 24px', textAlign: 'center' }}>
        <div className="container fade-in" style={{ maxWidth: 580 }}>
          <span className="badge badge--teal" style={{ marginBottom: 20 }}>Your Life Diagnosis</span>
          <h1 style={{ color: 'white', fontSize: 'clamp(28px,5vw,42px)', marginBottom: 12 }}>
            {form.firstName ? `Here is where you are, ${form.firstName}.` : 'Here is where you are.'}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 1.75 }}>
            {diagnosis.summaryLine}
          </p>
        </div>
      </section>

      <main style={{ padding: '48px 24px 80px' }}>
        <div className="container fade-in">

          {/* Mindset summary */}
          <div className="card" style={{ borderLeft: '4px solid var(--teal)', marginBottom: 32 }}>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--gray-500)', marginBottom: 12 }}>
              Your Mindset Snapshot
            </p>
            <p style={{ fontSize: 16, color: 'var(--gray-700)', lineHeight: 1.8 }}>{diagnosis.snapshot}</p>
            {readinessLabel && (
              <p style={{ marginTop: 12, fontSize: 13, color: 'var(--teal-dark)', fontWeight: 600 }}>
                You are looking for support: <strong>{readinessLabel}</strong>
              </p>
            )}
          </div>

          {/* Primary recommendation */}
          <h2 style={{ fontSize: 24, marginBottom: 20 }}>Your Best Next Step</h2>
          <div className="card" style={{ borderTop: `4px solid ${primary.color}`, marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ fontSize: 40, flexShrink: 0 }}>{primary.icon}</div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: primary.badgeColor, letterSpacing: '0.07em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                  {primary.badge} — Recommended for You
                </span>
                <h3 style={{ fontSize: 22, marginBottom: 10 }}>{primary.title}</h3>
                <p style={{ fontSize: 15, color: 'var(--gray-700)', lineHeight: 1.75, marginBottom: 20 }}>{primary.desc}</p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <Link to={primary.path} className={`btn ${primary.ctaStyle}`}>{primary.cta} →</Link>
                  <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn--outline">
                    Book a Free Call First
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Secondary */}
          {secondary && (
            <>
              <h2 style={{ fontSize: 20, marginBottom: 16, color: 'var(--gray-700)' }}>Also Worth Exploring</h2>
              <div className="card" style={{ borderLeft: `3px solid ${secondary.color}`, marginBottom: 32 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 28 }}>{secondary.icon}</span>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{secondary.title}</p>
                    <p style={{ fontSize: 14, color: 'var(--gray-500)', lineHeight: 1.7, marginBottom: 14 }}>{secondary.desc}</p>
                    <Link to={secondary.path} className="btn btn--outline btn--sm">{secondary.cta} →</Link>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Dedicated space callout */}
          {(form.describes?.includes('single-mother') || form.describes?.includes('multicultural') || form.describes?.includes('misunderstood')) && (
            <div className="card card--teal" style={{ marginBottom: 32 }}>
              <p style={{ fontWeight: 700, marginBottom: 6 }}>
                {form.describes.includes('single-mother') ? '👑 A Note for You' : '🌍 A Note for You'}
              </p>
              <p style={{ fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.75 }}>
                {form.describes.includes('single-mother')
                  ? 'MindByTWC holds a dedicated space for single mothers. You carry extraordinary weight. Our support is designed to honour that — not minimise it.'
                  : 'MindByTWC is a culture-aware space. You will never have to translate your experience here. We understand the nuance of navigating multiple worlds.'}
              </p>
            </div>
          )}

          {/* Tips */}
          {diagnosis.tips && diagnosis.tips.length > 0 && (
            <div style={{ marginBottom: 32 }}>
              <h2 style={{ fontSize: 20, marginBottom: 16 }}>Words for Where You Are</h2>
              {diagnosis.tips.map((tip, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 12, padding: '14px 16px', marginBottom: 10,
                  background: 'var(--white)', borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--gray-200)',
                }}>
                  <span style={{ color: 'var(--teal)', flexShrink: 0, fontFamily: 'var(--font-heading)', fontSize: 18 }}>✦</span>
                  <p style={{ fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.75 }}>{tip}</p>
                </div>
              ))}
            </div>
          )}

          {/* Final CTA */}
          <div className="card card--navy" style={{ textAlign: 'center', padding: '40px 28px' }}>
            <h3 style={{ color: 'white', fontSize: 22, marginBottom: 12 }}>
              You took the first step. Let us take the next one together.
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 28, lineHeight: 1.7 }}>
              A free conversation with Usi costs nothing and could change everything.
            </p>
            <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn--teal btn--lg">
              Book My Free Conversation →
            </a>
            <p style={{ marginTop: 16, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
              support@thewellbeingc.com
            </p>
          </div>

          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <button className="btn btn--ghost" onClick={() => navigate('/')}>← Back to Home</button>
            <button className="btn btn--ghost" onClick={() => { sessionStorage.removeItem('mindProfile'); navigate('/diagnosis') }} style={{ marginLeft: 8 }}>
              Retake Diagnosis
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
