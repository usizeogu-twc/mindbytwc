import { useState } from 'react'
import { Nav, Footer } from './Landing'

const CALENDLY = 'https://calendly.com/thewellbeingcognoscente'

const PACKAGES = [
  {
    name: 'Starter Foundation',
    icon: '🌱',
    price: 'From a conversation',
    desc: 'For sole traders just getting started. We set up your digital essentials — email, basic systems, and a clean online presence.',
    includes: ['Professional email setup', 'Basic CRM / contact system', 'Social media profile audit', 'Starter digital footprint review'],
    color: 'var(--teal)',
  },
  {
    name: 'Business Builder',
    icon: '⚙️',
    price: 'From a conversation',
    desc: 'For growing small businesses ready to work smarter. Backend systems, automation, and a stronger digital presence.',
    includes: ['Full backend systems setup', 'Workflow automation basics', 'Digital footprint strategy', 'Booking and scheduling systems', 'Document and file management'],
    color: 'var(--navy)',
    featured: true,
  },
  {
    name: 'Digital Presence Pro',
    icon: '🚀',
    price: 'From a conversation',
    desc: 'For businesses ready to scale. A complete digital strategy including systems, presence, and collaboration tools.',
    includes: ['Everything in Business Builder', 'Advanced automation', 'Online booking and payments setup', 'Collaboration platform integration', 'Ongoing digital support'],
    color: 'var(--gold)',
  },
]

export default function Productivity() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    businessName: '', businessType: '', currentChallenge: '',
    packageInterest: '', serviceType: '', additionalInfo: '',
  })
  const [errors, setErrors] = useState({})

  const set = (f, v) => setForm(p => ({ ...p, [f]: v }))

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.currentChallenge.trim()) e.currentChallenge = 'Please tell us a little'
    setErrors(e); return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setSending(true)
    try {
      await fetch('/api/submit-mind', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: 'client', service: 'Productivity Bundle', submittedAt: new Date().toISOString() }),
      })
    } catch {}
    setSending(false); setSubmitted(true); window.scrollTo(0, 0)
  }

  return (
    <div className="page-wrap">
      <Nav />

      <section style={{ background: 'var(--navy)', color: 'white', padding: '64px 24px', textAlign: 'center' }}>
        <div className="container fade-in" style={{ maxWidth: 600 }}>
          <span className="badge badge--gold" style={{ marginBottom: 20 }}>Business Support</span>
          <h1 style={{ color: 'white', fontSize: 'clamp(30px,5vw,48px)', marginBottom: 16 }}>
            The Productivity Bundle
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 17, lineHeight: 1.8, maxWidth: 520, margin: '0 auto 32px' }}>
            Digital systems, backend setup and a strong online presence for small businesses and sole traders. Built around your needs — not a template.
          </p>
          <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn--gold btn--lg">
            Book a Free Discovery Call →
          </a>
        </div>
      </section>

      {/* Packages */}
      <section style={{ padding: '56px 24px', background: 'var(--warm-white)' }}>
        <div className="container--wide">
          <h2 style={{ textAlign: 'center', fontSize: 28, marginBottom: 8 }}>Our Packages</h2>
          <p style={{ textAlign: 'center', color: 'var(--gray-500)', marginBottom: 40, fontSize: 15 }}>
            All packages are tailored to your specific business. Pricing is discussed after a free discovery call.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {PACKAGES.map(pkg => (
              <div key={pkg.name} className="card" style={{
                borderTop: `4px solid ${pkg.color}`,
                position: 'relative',
                transform: pkg.featured ? 'scale(1.02)' : '',
                boxShadow: pkg.featured ? 'var(--shadow-lg)' : '',
              }}>
                {pkg.featured && (
                  <div style={{ position: 'absolute', top: -12, right: 20 }}>
                    <span className="badge badge--navy">Most Popular</span>
                  </div>
                )}
                <div style={{ fontSize: 36, marginBottom: 12 }}>{pkg.icon}</div>
                <h3 style={{ fontSize: 20, marginBottom: 6 }}>{pkg.name}</h3>
                <p style={{ fontSize: 13, color: pkg.color, fontWeight: 600, marginBottom: 12 }}>{pkg.price}</p>
                <p style={{ fontSize: 14, color: 'var(--gray-500)', lineHeight: 1.7, marginBottom: 16 }}>{pkg.desc}</p>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {pkg.includes.map(item => (
                    <li key={item} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 6, fontSize: 13, color: 'var(--gray-700)' }}>
                      <span style={{ color: pkg.color, flexShrink: 0, marginTop: 2 }}>✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intake form */}
      <section style={{ padding: '56px 24px', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <h2 style={{ fontSize: 26, marginBottom: 8, textAlign: 'center' }}>Tell Us About Your Business</h2>
          <p style={{ color: 'var(--gray-500)', marginBottom: 32, textAlign: 'center' }}>
            No two businesses are the same. Fill in your details and we will come back to you with a tailored approach.
          </p>

          {submitted ? (
            <div className="card card--teal fade-in" style={{ textAlign: 'center', padding: '48px 28px' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>⚙️</div>
              <h3 style={{ fontSize: 22, marginBottom: 12 }}>Thank you, {form.firstName}.</h3>
              <p style={{ fontSize: 15, color: 'var(--gray-700)', lineHeight: 1.75, marginBottom: 24 }}>
                We have received your enquiry and will be in touch to discuss your business needs and the best approach for you.
              </p>
              <a href={CALENDLY} target="_blank" rel="noreferrer" className="btn btn--navy">
                Book a Discovery Call →
              </a>
            </div>
          ) : (
            <div className="card">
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
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="your@email.com" />
                {errors.email && <span style={{ fontSize: 12, color: 'var(--red)' }}>{errors.email}</span>}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+44 7xxx xxxxxx" />
                </div>
                <div className="form-group">
                  <label>Business / Trading Name</label>
                  <input type="text" value={form.businessName} onChange={e => set('businessName', e.target.value)} placeholder="Your business name" />
                </div>
              </div>
              <div className="form-group">
                <label>Type of Business</label>
                <input type="text" value={form.businessType} onChange={e => set('businessType', e.target.value)} placeholder="e.g. Sole trader, freelance consultant, small e-commerce..." />
              </div>
              <div className="form-group">
                <label>What is your biggest digital challenge right now? *</label>
                <textarea value={form.currentChallenge} onChange={e => set('currentChallenge', e.target.value)} rows={4}
                  placeholder="Tell us what is not working, what feels overwhelming, or what you wish you had in place..." />
                {errors.currentChallenge && <span style={{ fontSize: 12, color: 'var(--red)' }}>{errors.currentChallenge}</span>}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
                <div className="form-group">
                  <label>Package of Interest</label>
                  <select value={form.packageInterest} onChange={e => set('packageInterest', e.target.value)}>
                    <option value="">Not sure yet</option>
                    <option value="starter">Starter Foundation</option>
                    <option value="builder">Business Builder</option>
                    <option value="pro">Digital Presence Pro</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>In Person or Remote?</label>
                  <select value={form.serviceType} onChange={e => set('serviceType', e.target.value)}>
                    <option value="">Please select</option>
                    <option value="in-person">In Person</option>
                    <option value="remote">Remote / Online</option>
                    <option value="either">Either works</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Anything else to share?</label>
                <textarea value={form.additionalInfo} onChange={e => set('additionalInfo', e.target.value)} rows={2}
                  placeholder="Additional information or N/A" />
              </div>
              <button className="btn btn--navy btn--full" onClick={handleSubmit} disabled={sending} style={{ marginTop: 8 }}>
                {sending ? <><span className="spinner" /> Sending…</> : 'Submit Enquiry →'}
              </button>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  )
}
