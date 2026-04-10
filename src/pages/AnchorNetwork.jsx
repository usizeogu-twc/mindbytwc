import { useState } from 'react'
import { Nav, Footer } from './Landing'
import { IntakeForm } from './Mentor'

const CALENDLY = 'https://calendly.com/thewellbeingcognoscente'

export default function AnchorNetwork() {
  const [activeTab, setActiveTab] = useState('client')
  const [clientSubmitted, setClientSubmitted] = useState(false)
  const [providerSubmitted, setProviderSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const [clientForm, setClientForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    whatBringsYou: '', serviceType: '', groupSize: '',
    needs: '', readiness: 3, additionalInfo: '',
  })
  const [clientErrors, setClientErrors] = useState({})

  const [providerForm, setProviderForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    organisation: '', role: '', specialisms: '',
    culturalCompetency: '', serviceType: '', location: '',
    website: '', bio: '', additionalInfo: '',
  })
  const [providerErrors, setProviderErrors] = useState({})

  const setClient = (f, v) => setClientForm(p => ({ ...p, [f]: v }))
  const setProvider = (f, v) => setProviderForm(p => ({ ...p, [f]: v }))

  const validateClient = () => {
    const e = {}
    if (!clientForm.firstName.trim()) e.firstName = 'Required'
    if (!clientForm.email.trim() || !/\S+@\S+\.\S+/.test(clientForm.email)) e.email = 'Valid email required'
    if (!clientForm.whatBringsYou.trim()) e.whatBringsYou = 'Please tell us a little'
    setClientErrors(e); return Object.keys(e).length === 0
  }

  const validateProvider = () => {
    const e = {}
    if (!providerForm.firstName.trim()) e.firstName = 'Required'
    if (!providerForm.email.trim() || !/\S+@\S+\.\S+/.test(providerForm.email)) e.email = 'Valid email required'
    if (!providerForm.role.trim()) e.role = 'Required'
    if (!providerForm.specialisms.trim()) e.specialisms = 'Required'
    setProviderErrors(e); return Object.keys(e).length === 0
  }

  const submitClient = async () => {
    if (!validateClient()) return
    setSending(true)
    try {
      await fetch('/api/submit-mind', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...clientForm, type: 'client', service: 'Anchor Network', submittedAt: new Date().toISOString() }),
      })
    } catch {}
    setSending(false); setClientSubmitted(true); window.scrollTo(0, 0)
  }

  const submitProvider = async () => {
    if (!validateProvider()) return
    setSending(true)
    try {
      await fetch('/api/submit-mind', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...providerForm, type: 'network-member', service: 'Anchor Network', submittedAt: new Date().toISOString() }),
      })
    } catch {}
    setSending(false); setProviderSubmitted(true); window.scrollTo(0, 0)
  }

  return (
    <div className="page-wrap">
      <Nav />

      {/* Hero */}
      <section style={{ background: 'var(--teal-dark)', color: 'white', padding: '64px 24px', textAlign: 'center' }}>
        <div className="container fade-in" style={{ maxWidth: 600 }}>
          <span className="badge" style={{ marginBottom: 20, background: 'rgba(255,255,255,0.15)', color: 'white' }}>Professional Network</span>
          <h1 style={{ color: 'white', fontSize: 'clamp(30px,5vw,48px)', marginBottom: 16 }}>
            The Anchor Network
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 17, lineHeight: 1.8, maxWidth: 500, margin: '0 auto' }}>
            A curated community of culture-aware therapists, coaches and counsellors.
            When mentorship alone is not enough, we walk you to the right professional door.
          </p>
        </div>
      </section>

      {/* About */}
      <section style={{ padding: '56px 24px', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 40 }}>
            {[
              { icon: '🌍', title: 'Culture-Aware', desc: 'Every professional in the network understands the nuance of multicultural identity, generational trauma and lived experience.' },
              { icon: '⚓', title: 'Carefully Curated', desc: 'We do not signpost carelessly. Every member of The Anchor Network has been assessed for cultural competency and ethical practice.' },
              { icon: '🤝', title: 'Trusted Referrals', desc: 'Whether you come through MindByTWC or are referred by a professional, you will be met with genuine care and understanding.' },
              { icon: '🔒', title: 'Safe & Confidential', desc: 'Your privacy is paramount. All interactions are handled with the highest standards of confidentiality.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card">
                <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
                <h3 style={{ fontSize: 16, marginBottom: 6 }}>{title}</h3>
                <p style={{ fontSize: 13, color: 'var(--gray-500)', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section style={{ padding: '0 24px 64px', background: 'var(--warm-white)' }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <div style={{ display: 'flex', gap: 0, marginBottom: 32, borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1.5px solid var(--gray-200)' }}>
            {[['client', '🤲 I Need Support'], ['provider', '⚓ Join the Network']].map(([tab, label]) => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                flex: 1, padding: '14px', border: 'none', cursor: 'pointer',
                background: activeTab === tab ? 'var(--teal)' : 'var(--white)',
                color: activeTab === tab ? 'white' : 'var(--gray-700)',
                fontWeight: activeTab === tab ? 600 : 400,
                fontSize: 15, transition: 'var(--transition)',
              }}>{label}</button>
            ))}
          </div>

          {/* Client tab */}
          {activeTab === 'client' && (
            <div className="fade-in">
              {clientSubmitted ? (
                <div className="card card--teal" style={{ textAlign: 'center', padding: '48px 28px' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>⚓</div>
                  <h3 style={{ fontSize: 22, marginBottom: 12 }}>Thank you, {clientForm.firstName}.</h3>
                  <p style={{ fontSize: 15, color: 'var(--gray-700)', lineHeight: 1.75, marginBottom: 24 }}>
                    We have received your request and will reach out with the most appropriate professional match for your needs.
                  </p>
                  <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn--teal">
                    Book a Call with Usi First →
                  </a>
                </div>
              ) : (
                <div className="card">
                  <h3 style={{ fontSize: 18, marginBottom: 6 }}>Request a Professional Match</h3>
                  <p style={{ fontSize: 14, color: 'var(--gray-500)', marginBottom: 24 }}>Tell us about your needs and we will connect you with the right professional from our network.</p>
                  <IntakeForm form={clientForm} set={setClient} errors={clientErrors} sending={sending} onSubmit={submitClient} />
                </div>
              )}
            </div>
          )}

          {/* Provider tab */}
          {activeTab === 'provider' && (
            <div className="fade-in">
              {providerSubmitted ? (
                <div className="card card--teal" style={{ textAlign: 'center', padding: '48px 28px' }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>⚓</div>
                  <h3 style={{ fontSize: 22, marginBottom: 12 }}>Application received, {providerForm.firstName}.</h3>
                  <p style={{ fontSize: 15, color: 'var(--gray-700)', lineHeight: 1.75, marginBottom: 24 }}>
                    Thank you for your interest in joining The Anchor Network. Usi will review your application and be in touch directly.
                  </p>
                  <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn--teal">
                    Book an Introduction Call →
                  </a>
                </div>
              ) : (
                <div className="card">
                  <h3 style={{ fontSize: 18, marginBottom: 6 }}>Apply to Join The Anchor Network</h3>
                  <p style={{ fontSize: 14, color: 'var(--gray-500)', marginBottom: 24 }}>
                    We are looking for therapists, coaches and counsellors who are deeply committed to culture-aware, ethical practice.
                  </p>
                  <ProviderForm form={providerForm} set={setProvider} errors={providerErrors} sending={sending} onSubmit={submitProvider} />
                </div>
              )}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  )
}

function ProviderForm({ form, set, errors, sending, onSubmit }) {
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
        <div className="form-group">
          <label>First Name *</label>
          <input type="text" value={form.firstName} onChange={e => set('firstName', e.target.value)} placeholder="First name" />
          {errors.firstName && <span style={{ fontSize: 12, color: 'var(--red)' }}>{errors.firstName}</span>}
        </div>
        <div className="form-group">
          <label>Last Name</label>
          <input type="text" value={form.lastName} onChange={e => set('lastName', e.target.value)} placeholder="Last name" />
        </div>
      </div>
      <div className="form-group">
        <label>Email Address *</label>
        <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="professional@email.com" />
        {errors.email && <span style={{ fontSize: 12, color: 'var(--red)' }}>{errors.email}</span>}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
        <div className="form-group">
          <label>Phone Number</label>
          <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+44 7xxx xxxxxx" />
        </div>
        <div className="form-group">
          <label>Organisation / Practice</label>
          <input type="text" value={form.organisation} onChange={e => set('organisation', e.target.value)} placeholder="If applicable" />
        </div>
      </div>
      <div className="form-group">
        <label>Your Role / Title *</label>
        <input type="text" value={form.role} onChange={e => set('role', e.target.value)} placeholder="e.g. Psychotherapist, Life Coach, Counsellor" />
        {errors.role && <span style={{ fontSize: 12, color: 'var(--red)' }}>{errors.role}</span>}
      </div>
      <div className="form-group">
        <label>Your Specialisms *</label>
        <textarea value={form.specialisms} onChange={e => set('specialisms', e.target.value)} rows={3}
          placeholder="e.g. Trauma, anxiety, bereavement, identity, relationships, cultural adjustment..." />
        {errors.specialisms && <span style={{ fontSize: 12, color: 'var(--red)' }}>{errors.specialisms}</span>}
      </div>
      <div className="form-group">
        <label>Cultural Competency — Please describe your experience</label>
        <textarea value={form.culturalCompetency} onChange={e => set('culturalCompetency', e.target.value)} rows={3}
          placeholder="Tell us about your experience working with multicultural clients, your own background, and your cultural awareness training..." />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
        <div className="form-group">
          <label>Service Delivery</label>
          <select value={form.serviceType} onChange={e => set('serviceType', e.target.value)}>
            <option value="">Please select</option>
            <option value="in-person">In Person</option>
            <option value="remote">Remote / Online</option>
            <option value="both">Both</option>
          </select>
        </div>
        <div className="form-group">
          <label>Location / Region</label>
          <input type="text" value={form.location} onChange={e => set('location', e.target.value)} placeholder="e.g. London, UK / Online" />
        </div>
      </div>
      <div className="form-group">
        <label>Website or LinkedIn</label>
        <input type="text" value={form.website} onChange={e => set('website', e.target.value)} placeholder="https://" />
      </div>
      <div className="form-group">
        <label>Short Bio (2-3 sentences)</label>
        <textarea value={form.bio} onChange={e => set('bio', e.target.value)} rows={3}
          placeholder="Tell us about yourself and your approach..." />
      </div>
      <div className="form-group">
        <label>Anything else you would like us to know?</label>
        <textarea value={form.additionalInfo} onChange={e => set('additionalInfo', e.target.value)} rows={2}
          placeholder="Additional information or N/A" />
      </div>
      <button className="btn btn--teal btn--full" onClick={onSubmit} disabled={sending} style={{ marginTop: 8 }}>
        {sending ? <><span className="spinner" /> Sending…</> : 'Submit My Application →'}
      </button>
      <p style={{ fontSize: 12, color: 'var(--gray-500)', marginTop: 12, textAlign: 'center' }}>
        All applications are reviewed personally by Usi before any decision is made.
      </p>
    </>
  )
}
