import { useState } from 'react'
import { Nav, Footer } from './Landing'

const CALENDLY = 'https://calendly.com/thewellbeingcognoscente'

export default function Mentor() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    whatBringsYou: '', serviceType: '', groupSize: '',
    needs: '', readiness: 3, additionalInfo: '',
  })
  const [errors, setErrors] = useState({})

  const set = (f, v) => setForm(p => ({ ...p, [f]: v }))

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.whatBringsYou.trim()) e.whatBringsYou = 'Please tell us a little'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setSending(true)
    try {
      await fetch('/api/submit-mind', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: 'client', service: 'Mentor Before The Mirror', submittedAt: new Date().toISOString() }),
      })
    } catch {}
    setSending(false)
    setSubmitted(true)
    window.scrollTo(0, 0)
  }

  return (
    <div className="page-wrap">
      <Nav />

      {/* Hero */}
      <section style={{ background: 'var(--navy)', color: 'white', padding: '64px 24px', textAlign: 'center' }}>
        <div className="container fade-in" style={{ maxWidth: 600 }}>
          <span className="badge badge--teal" style={{ marginBottom: 20 }}>Mentorship</span>
          <h1 style={{ color: 'white', fontSize: 'clamp(30px,5vw,48px)', marginBottom: 16, lineHeight: 1.2 }}>
            Mentor Before<br />The Mirror
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 17, lineHeight: 1.8, maxWidth: 500, margin: '0 auto' }}>
            The mirror is professional help. Before you reach it, there is mentorship —
            a space to find yourself, understand your story, and begin to live from your truth.
          </p>
        </div>
      </section>

      {/* What it is */}
      <section style={{ padding: '56px 24px', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 40 }}>
            {[
              { icon: '🧭', title: 'Find Your True North', desc: 'Reconnect with your identity — who you really are beneath the roles, expectations and wounds.' },
              { icon: '🌿', title: 'Unpack What You Carry', desc: 'A safe, non-judgmental space to explore what has shaped you and begin to move beyond it.' },
              { icon: '👑', title: 'For Single Mothers', desc: 'Dedicated support for single mothers navigating identity, strength and rebuilding — with someone who understands.' },
              { icon: '🌍', title: 'Culture-Aware Space', desc: 'Support that holds the full complexity of multicultural identity — without asking you to translate yourself.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card card--sage">
                <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
                <h3 style={{ fontSize: 16, marginBottom: 6 }}>{title}</h3>
                <p style={{ fontSize: 13, color: 'var(--gray-500)', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>

          <div className="card" style={{ borderLeft: '4px solid var(--navy)', marginBottom: 32 }}>
            <p style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', fontSize: 18, color: 'var(--navy)', lineHeight: 1.7 }}>
              "Mentor Before The Mirror exists in the space between where you are and where you need to be. Not therapy. Mentorship — guided by someone who has walked through the fire and knows the way out."
            </p>
            <p style={{ marginTop: 12, fontSize: 13, color: 'var(--gray-500)' }}>— Usi, Founder · MindByTWC</p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn--navy btn--lg">
              Book a Free Discovery Call →
            </a>
            <p style={{ marginTop: 12, fontSize: 13, color: 'var(--gray-500)' }}>30 minutes · No commitment · Completely free</p>
          </div>
        </div>
      </section>

      {/* The Compass Suite */}
      <section style={{ background: 'var(--warm-white-dk)', padding: '56px 24px' }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: 32 }}>
            <div style={{ fontSize: 48 }}>🧭</div>
            <div>
              <span className="badge badge--gold" style={{ marginBottom: 10 }}>Client Intake</span>
              <h2 style={{ fontSize: 26, marginBottom: 10 }}>The Compass Suite</h2>
              <p style={{ fontSize: 15, color: 'var(--gray-700)', lineHeight: 1.75 }}>
                The Compass Suite is your entry point into structured mentorship with Usi.
                Complete the form below and we will reach out to tailor the right package for you.
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="card card--teal fade-in" style={{ textAlign: 'center', padding: '48px 28px' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>✦</div>
              <h3 style={{ fontSize: 22, marginBottom: 12 }}>Thank you, {form.firstName}.</h3>
              <p style={{ fontSize: 15, color: 'var(--gray-700)', lineHeight: 1.75, marginBottom: 24 }}>
                Your intake form has been received. Usi will be in touch personally to talk through your needs and next steps.
              </p>
              <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn--navy">
                Book a Call While You Wait →
              </a>
            </div>
          ) : (
            <div className="card">
              <IntakeForm form={form} set={set} errors={errors} sending={sending} onSubmit={handleSubmit} />
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

/* ── Shared Intake Form ────────────────────────────────────── */
export function IntakeForm({ form, set, errors, sending, onSubmit, title }) {
  return (
    <>
      {title && <h3 style={{ fontSize: 18, marginBottom: 20 }}>{title}</h3>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
        <div className="form-group">
          <label>First Name *</label>
          <input type="text" value={form.firstName} onChange={e => set('firstName', e.target.value)} placeholder="Your first name" />
          {errors.firstName && <span style={{ fontSize: 12, color: 'var(--red)' }}>{errors.firstName}</span>}
        </div>
        <div className="form-group">
          <label>Last Name</label>
          <input type="text" value={form.lastName} onChange={e => set('lastName', e.target.value)} placeholder="Your last name" />
        </div>
      </div>
      <div className="form-group">
        <label>Email Address *</label>
        <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="your@email.com" />
        {errors.email && <span style={{ fontSize: 12, color: 'var(--red)' }}>{errors.email}</span>}
      </div>
      <div className="form-group">
        <label>Phone Number</label>
        <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+44 7xxx xxxxxx" />
      </div>
      <div className="form-group">
        <label>What brings you here today? *</label>
        <textarea value={form.whatBringsYou} onChange={e => set('whatBringsYou', e.target.value)}
          placeholder="Tell us what has led you to reach out..." rows={3} />
        {errors.whatBringsYou && <span style={{ fontSize: 12, color: 'var(--red)' }}>{errors.whatBringsYou}</span>}
      </div>
      <div className="form-group">
        <label>Please describe your needs in detail</label>
        <textarea value={form.needs} onChange={e => set('needs', e.target.value)}
          placeholder="Share as much as you are comfortable with — this helps us tailor the right package for you..." rows={4} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
        <div className="form-group">
          <label>In Person or Remote?</label>
          <select value={form.serviceType} onChange={e => set('serviceType', e.target.value)}>
            <option value="">Please select</option>
            <option value="in-person">In Person</option>
            <option value="remote">Remote / Online</option>
            <option value="either">Either works</option>
          </select>
        </div>
        <div className="form-group">
          <label>Who is this service for?</label>
          <select value={form.groupSize} onChange={e => set('groupSize', e.target.value)}>
            <option value="">Please select</option>
            <option value="individual">Just me</option>
            <option value="couple-married">Married Couple</option>
            <option value="couple-dating">Situationship / Dating Couple</option>
            <option value="family">Family</option>
            <option value="complicated">It is complicated</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label>Readiness level — when are you looking to start?</label>
        <div style={{ padding: '12px 0 4px' }}>
          <input type="range" min="1" max="5" step="1" value={form.readiness} onChange={e => set('readiness', Number(e.target.value))} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
            {[['1','Right Now'],['2','Soon'],['3','3 Months'],['4','4-5 Months'],['5','6 Months']].map(([n,l]) => (
              <span key={n} style={{ fontSize: 11, color: form.readiness === Number(n) ? 'var(--teal-dark)' : 'var(--gray-400)', fontWeight: form.readiness === Number(n) ? 700 : 400, textAlign: 'center', width: 60 }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="form-group">
        <label>Any additional information?</label>
        <textarea value={form.additionalInfo} onChange={e => set('additionalInfo', e.target.value)}
          placeholder="If you have shared everything you need, just write N/A" rows={2} />
      </div>
      <button className="btn btn--navy btn--full" onClick={onSubmit} disabled={sending} style={{ marginTop: 8 }}>
        {sending ? <><span className="spinner" /> Sending…</> : 'Submit My Intake Form →'}
      </button>
      <p style={{ fontSize: 12, color: 'var(--gray-500)', marginTop: 12, textAlign: 'center' }}>
        Your details are confidential and will never be shared with third parties.
      </p>
    </>
  )
}
