import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Nav, Footer } from './Landing'
import { generateMindDiagnosis } from '../utils/diagnosis'

const STEPS = [
  { id: 1, label: 'Where You Are' },
  { id: 2, label: 'What Weighs on You' },
  { id: 3, label: 'Your World' },
  { id: 4, label: 'Support Needed' },
  { id: 5, label: 'Your Readiness' },
]

const INITIAL = {
  whereYouAre: '',
  weighsOnYou: [],
  describes: [],
  supportType: '',
  readiness: 3,
  // Contact (shown on step 5)
  firstName: '', lastName: '', email: '', phone: '',
  serviceType: '',
  groupSize: '',
  additionalInfo: '',
}

export default function Diagnosis() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})

  const set = (f, v) => setForm(p => ({ ...p, [f]: v }))
  const toggle = (f, v) => setForm(p => {
    const arr = p[f] || []
    return { ...p, [f]: arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v] }
  })

  const validate = () => {
    const e = {}
    if (step === 1 && !form.whereYouAre) e.whereYouAre = 'Please choose one'
    if (step === 4 && !form.supportType) e.supportType = 'Please choose one'
    if (step === 5) {
      if (!form.firstName.trim()) e.firstName = 'Required'
      if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => { if (validate()) { setStep(s => s + 1); window.scrollTo(0, 0) } }
  const back = () => { setStep(s => s - 1); window.scrollTo(0, 0) }

  const handleSubmit = () => {
    if (!validate()) return
    const diagnosis = generateMindDiagnosis(form)
    sessionStorage.setItem('mindProfile', JSON.stringify({ form, diagnosis }))
    // Fire-and-forget to backend
    fetch('/api/submit-mind', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, diagnosis, submittedAt: new Date().toISOString(), type: 'client' }),
    }).catch(() => {})
    navigate('/results')
  }

  const progress = ((step - 1) / (STEPS.length - 1)) * 100

  return (
    <div className="page-wrap">
      <Nav />

      <header style={{ background: 'var(--navy)', padding: '32px 24px 0', position: 'sticky', top: 57, zIndex: 10 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12 }}>
          <div>
            <h2 style={{ color: 'white', fontSize: 18, margin: 0 }}>Life Diagnosis</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginTop: 2 }}>Step {step} of {STEPS.length} — {STEPS[step - 1].label}</p>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {STEPS.map(s => (
              <div key={s.id} style={{
                width: 8, height: 8, borderRadius: '50%',
                background: s.id <= step ? 'var(--teal)' : 'rgba(255,255,255,0.2)',
                transition: 'var(--transition)',
              }} />
            ))}
          </div>
        </div>
        <div style={{ height: 3, background: 'rgba(255,255,255,0.15)' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: 'var(--teal)', transition: 'width 0.4s ease' }} />
        </div>
      </header>

      <main style={{ flex: 1, padding: '40px 24px 80px', background: 'var(--warm-white)' }}>
        <div className="container fade-in" key={step}>

          {/* ── Step 1: Where are you now ── */}
          {step === 1 && (
            <section>
              <h2 style={{ fontSize: 28, marginBottom: 8 }}>Where are you right now?</h2>
              <p style={{ color: 'var(--gray-500)', marginBottom: 32 }}>Be honest — there are no wrong answers. This is just between you and us.</p>
              <div className="option-grid" style={{ gridTemplateColumns: '1fr' }}>
                {[
                  ['lost', '😶', 'I feel lost and do not know who I am anymore'],
                  ['struggling', '🌊', 'I know who I am but I am struggling to move forward'],
                  ['coping', '🕯️', 'I am coping, but I know something needs to change'],
                  ['ready', '🌱', 'I am ready to grow and just need the right direction'],
                  ['building', '🔧', 'I am building something and need practical support'],
                ].map(([val, icon, label]) => (
                  <RadioCard key={val} name="whereYouAre" value={val}
                    checked={form.whereYouAre === val}
                    onChange={() => set('whereYouAre', val)}
                    label={label} icon={icon}
                  />
                ))}
              </div>
              {errors.whereYouAre && <p style={{ color: 'var(--red)', fontSize: 13, marginTop: 8 }}>{errors.whereYouAre}</p>}
            </section>
          )}

          {/* ── Step 2: What weighs on you ── */}
          {step === 2 && (
            <section>
              <h2 style={{ fontSize: 28, marginBottom: 8 }}>What is weighing on you most?</h2>
              <p style={{ color: 'var(--gray-500)', marginBottom: 32 }}>Select everything that resonates — you can choose more than one.</p>
              <div className="option-grid" style={{ gridTemplateColumns: '1fr' }}>
                {[
                  ['past', '🔒', 'Past experiences I have not fully dealt with'],
                  ['identity', '🧭', 'My identity — who I am and where I belong'],
                  ['alone', '🤲', 'Navigating life alone and carrying it all'],
                  ['cultural', '🌍', 'Cultural or family expectations I carry'],
                  ['business', '💼', 'My business or career is not where I want it to be'],
                  ['relationships', '💔', 'My relationships and connections'],
                ].map(([val, icon, label]) => (
                  <CheckCard key={val} value={val} icon={icon}
                    checked={(form.weighsOnYou || []).includes(val)}
                    onChange={() => toggle('weighsOnYou', val)}
                    label={label}
                  />
                ))}
              </div>
            </section>
          )}

          {/* ── Step 3: Who you are ── */}
          {step === 3 && (
            <section>
              <h2 style={{ fontSize: 28, marginBottom: 8 }}>Do any of these describe you?</h2>
              <p style={{ color: 'var(--gray-500)', marginBottom: 32 }}>We want to make sure the support we recommend truly fits your world.</p>
              <div className="option-grid" style={{ gridTemplateColumns: '1fr' }}>
                {[
                  ['single-mother', '👑', 'I am a single mother'],
                  ['multicultural', '🌺', 'I come from a multicultural background'],
                  ['misunderstood', '🫧', 'I often feel culturally misunderstood or unseen'],
                  ['trauma', '🌿', 'I have experienced trauma that still affects me today'],
                  ['pressure', '🏋️', 'I feel pressure to hold everything together for others'],
                  ['none', '✦', 'None of these — or I prefer not to say'],
                ].map(([val, icon, label]) => (
                  <CheckCard key={val} value={val} icon={icon}
                    checked={(form.describes || []).includes(val)}
                    onChange={() => toggle('describes', val)}
                    label={label}
                  />
                ))}
              </div>
            </section>
          )}

          {/* ── Step 4: Support type ── */}
          {step === 4 && (
            <section>
              <h2 style={{ fontSize: 28, marginBottom: 8 }}>What kind of support feels right?</h2>
              <p style={{ color: 'var(--gray-500)', marginBottom: 32 }}>Trust your instinct — what draws you in right now?</p>
              <div className="option-grid" style={{ gridTemplateColumns: '1fr' }}>
                {[
                  ['mentor', '🪞', 'One-to-one mentoring and guided reflection with Usi'],
                  ['therapy', '⚓', 'Professional therapeutic or counselling support'],
                  ['courses', '🧭', 'Structured courses and frameworks I can work through'],
                  ['business', '⚙️', 'Practical tools and digital systems for my business'],
                  ['books', '📚', 'Books and resources I can explore at my own pace'],
                ].map(([val, icon, label]) => (
                  <RadioCard key={val} name="supportType" value={val}
                    checked={form.supportType === val}
                    onChange={() => set('supportType', val)}
                    label={label} icon={icon}
                  />
                ))}
              </div>
              {errors.supportType && <p style={{ color: 'var(--red)', fontSize: 13, marginTop: 8 }}>{errors.supportType}</p>}

              <hr className="divider" style={{ margin: '28px 0' }} />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
                <div className="form-group">
                  <label>In Person or Remote?</label>
                  <select value={form.serviceType} onChange={e => set('serviceType', e.target.value)}>
                    <option value="">Please select</option>
                    <option value="in-person">In Person</option>
                    <option value="remote">Remote / Online</option>
                    <option value="either">Either works for me</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Who is the service for?</label>
                  <select value={form.groupSize} onChange={e => set('groupSize', e.target.value)}>
                    <option value="">Please select</option>
                    <option value="individual">Just me (Individual)</option>
                    <option value="couple-married">Married Couple</option>
                    <option value="couple-dating">Situationship / Dating Couple</option>
                    <option value="family">Family</option>
                    <option value="complicated">It is complicated</option>
                  </select>
                </div>
              </div>
            </section>
          )}

          {/* ── Step 5: Readiness + Contact ── */}
          {step === 5 && (
            <section>
              <h2 style={{ fontSize: 28, marginBottom: 8 }}>Almost there</h2>
              <p style={{ color: 'var(--gray-500)', marginBottom: 32 }}>Leave your details so we can send your results and reach out personally.</p>

              <div className="form-group" style={{ marginBottom: 32 }}>
                <label>How soon are you looking for support?</label>
                <div style={{ padding: '20px 0 8px' }}>
                  <input type="range" min="1" max="5" step="1"
                    value={form.readiness}
                    onChange={e => set('readiness', Number(e.target.value))}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                    {[
                      [1,'Right Now'],
                      [2,'Soon'],
                      [3,'3 Months'],
                      [4,'4-5 Months'],
                      [5,'6 Months'],
                    ].map(([n, l]) => (
                      <span key={n} style={{
                        fontSize: 11, color: form.readiness === n ? 'var(--teal-dark)' : 'var(--gray-500)',
                        fontWeight: form.readiness === n ? 700 : 400, textAlign: 'center', width: 60,
                      }}>{l}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
                <Field label="First Name *" error={errors.firstName}>
                  <input type="text" value={form.firstName} onChange={e => set('firstName', e.target.value)} placeholder="Your first name" />
                </Field>
                <Field label="Last Name">
                  <input type="text" value={form.lastName} onChange={e => set('lastName', e.target.value)} placeholder="Your last name" />
                </Field>
              </div>
              <Field label="Email Address *" error={errors.email}>
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="your@email.com" />
              </Field>
              <Field label="Phone Number">
                <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+44 7xxx xxxxxx" />
              </Field>
              <Field label="Tell us more about what you need (optional)">
                <textarea value={form.additionalInfo} onChange={e => set('additionalInfo', e.target.value)}
                  placeholder="Share as much or as little as you like. This helps us tailor the right support for you..." />
              </Field>

              <div className="card card--sage" style={{ marginTop: 8 }}>
                <p style={{ fontSize: 13, color: 'var(--gray-700)', lineHeight: 1.7 }}>
                  Your responses are completely confidential. We will never share your information with third parties.
                  By submitting, you agree to Usi reaching out to share your results and next steps.
                </p>
              </div>
            </section>
          )}

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 40, paddingTop: 24, borderTop: '1px solid var(--gray-200)' }}>
            {step > 1
              ? <button className="btn btn--outline" onClick={back}>← Back</button>
              : <div />
            }
            {step < STEPS.length
              ? <button className="btn btn--navy" onClick={next}>Continue →</button>
              : <button className="btn btn--teal btn--lg" onClick={handleSubmit}>Get My Results →</button>
            }
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      {children}
      {error && <span style={{ fontSize: 12, color: 'var(--red)', marginTop: 2 }}>{error}</span>}
    </div>
  )
}

function RadioCard({ name, value, checked, onChange, label, icon }) {
  return (
    <label className="option-card">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      <span className="option-card__label" style={{ gap: 14, padding: '14px 18px' }}>
        <span className="option-card__radio" style={{ flexShrink: 0 }} />
        {icon && <span style={{ fontSize: 20, flexShrink: 0 }}>{icon}</span>}
        <span style={{ fontWeight: 500, fontSize: 15 }}>{label}</span>
      </span>
    </label>
  )
}

function CheckCard({ value, checked, onChange, label, icon }) {
  return (
    <label className="option-card">
      <input type="checkbox" value={value} checked={checked} onChange={onChange} />
      <span className="option-card__label" style={{ gap: 14, padding: '14px 18px' }}>
        <span className="option-card__check" style={{ flexShrink: 0 }}>
          {checked && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </span>
        {icon && <span style={{ fontSize: 20, flexShrink: 0 }}>{icon}</span>}
        <span style={{ fontWeight: 500, fontSize: 15 }}>{label}</span>
      </span>
    </label>
  )
}
