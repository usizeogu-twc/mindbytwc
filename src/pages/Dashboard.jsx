import { useState, useEffect } from 'react'
import { Nav } from './Landing'

const PASSWORD = 'UsiTwcMind2026'

function StatCard({ label, value, color }) {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '20px 16px' }}>
      <div style={{ fontSize: 28, fontWeight: 700, color: color || 'var(--navy)', marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 12, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
    </div>
  )
}

function ServiceBadge({ service }) {
  const map = {
    'Mentor Before The Mirror': { bg: 'var(--navy)', text: 'white' },
    'Anchor Network': { bg: 'var(--teal)', text: 'white' },
    'Productivity Bundle': { bg: 'var(--gold)', text: 'var(--navy)' },
    'Life Diagnosis': { bg: 'var(--sage)', text: 'white' },
  }
  const style = Object.entries(map).find(([k]) => service?.includes(k))?.[1] || { bg: 'var(--gray-200)', text: 'var(--gray-700)' }
  return (
    <span style={{
      display: 'inline-block', padding: '2px 10px', borderRadius: 20,
      fontSize: 11, fontWeight: 600, background: style.bg, color: style.text,
    }}>{service || '—'}</span>
  )
}

export default function Dashboard() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [pwError, setPwError] = useState('')
  const [tab, setTab] = useState('clients')

  const [clients, setClients] = useState([])
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const login = () => {
    if (pw === PASSWORD) { setAuthed(true); setPwError('') }
    else setPwError('Incorrect password. Please try again.')
  }

  useEffect(() => {
    if (!authed) return
    setLoading(true)
    setError('')
    Promise.all([
      fetch('/api/clients-mind').then(r => r.json()),
      fetch('/api/clients-mind?type=members').then(r => r.json()),
    ])
      .then(([c, m]) => {
        setClients(Array.isArray(c) ? c : [])
        setMembers(Array.isArray(m) ? m : [])
      })
      .catch(() => setError('Could not load data. Check your Google Apps Script connection.'))
      .finally(() => setLoading(false))
  }, [authed])

  /* ── Login screen ── */
  if (!authed) {
    return (
      <div className="page-wrap">
        <Nav />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '64px 24px', background: 'var(--warm-white)' }}>
          <div className="card" style={{ maxWidth: 380, width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>🔒</div>
            <h2 style={{ fontSize: 22, marginBottom: 8 }}>Admin Dashboard</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 24 }}>MindByTWC — Restricted Access</p>
            <div className="form-group">
              <label>Password</label>
              <input type="password" value={pw}
                onChange={e => setPw(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && login()}
                placeholder="Enter dashboard password"
                autoFocus
              />
              {pwError && <span style={{ fontSize: 12, color: 'var(--red)' }}>{pwError}</span>}
            </div>
            <button className="btn btn--navy btn--full" onClick={login}>Enter Dashboard →</button>
          </div>
        </div>
      </div>
    )
  }

  /* ── Main dashboard ── */
  const rows = tab === 'clients' ? clients : members
  const filtered = rows.filter(r => {
    const q = search.toLowerCase()
    return (
      r.firstName?.toLowerCase().includes(q) ||
      r.lastName?.toLowerCase().includes(q) ||
      r.email?.toLowerCase().includes(q) ||
      r.service?.toLowerCase().includes(q) ||
      r.role?.toLowerCase().includes(q) ||
      r.organisation?.toLowerCase().includes(q)
    )
  })

  const exportCSV = () => {
    if (!rows.length) return
    const keys = Object.keys(rows[0])
    const csv = [keys.join(','), ...rows.map(r => keys.map(k => `"${(r[k] || '').toString().replace(/"/g, '""')}"`).join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob)
    a.download = `mindbytwc-${tab}-${new Date().toISOString().slice(0, 10)}.csv`; a.click()
  }

  /* Stats */
  const totalClients = clients.length
  const mentorClients = clients.filter(c => c.service?.includes('Mentor')).length
  const anchorClients = clients.filter(c => c.service?.includes('Anchor')).length
  const productivityClients = clients.filter(c => c.service?.includes('Productivity')).length
  const totalMembers = members.length

  return (
    <div className="page-wrap">
      <Nav />

      <div style={{ background: 'var(--navy)', padding: '32px 24px' }}>
        <div className="container--wide">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 style={{ color: 'white', fontSize: 24, marginBottom: 4 }}>MindByTWC Dashboard</h1>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>Admin view — all submissions and network members</p>
            </div>
            <button className="btn btn--outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }} onClick={() => setAuthed(false)}>
              Sign Out
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16, marginTop: 28 }}>
            <StatCard label="Total Clients" value={totalClients} color="var(--teal)" />
            <StatCard label="Mentor" value={mentorClients} color="var(--navy)" />
            <StatCard label="Anchor" value={anchorClients} color="var(--teal-dark)" />
            <StatCard label="Productivity" value={productivityClients} color="var(--gold-dark)" />
            <StatCard label="Network Members" value={totalMembers} color="var(--sage)" />
          </div>
        </div>
      </div>

      <div style={{ padding: '32px 24px', background: 'var(--warm-white)', flex: 1 }}>
        <div className="container--wide">

          {/* Tab switcher */}
          <div style={{ display: 'flex', gap: 0, marginBottom: 24, borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1.5px solid var(--gray-200)', maxWidth: 440 }}>
            {[['clients', '👤 Clients'], ['members', '⚓ Network Members']].map(([t, label]) => (
              <button key={t} onClick={() => { setTab(t); setSelected(null); setSearch('') }} style={{
                flex: 1, padding: '12px', border: 'none', cursor: 'pointer',
                background: tab === t ? 'var(--navy)' : 'var(--white)',
                color: tab === t ? 'white' : 'var(--gray-700)',
                fontWeight: tab === t ? 600 : 400, fontSize: 14,
                transition: 'var(--transition)',
              }}>{label}</button>
            ))}
          </div>

          {/* Toolbar */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder={tab === 'clients' ? 'Search by name, email or service…' : 'Search by name, role, specialisms…'}
              style={{ flex: 1, minWidth: 200, padding: '10px 14px', border: '1.5px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', fontSize: 14, background: 'var(--white)' }}
            />
            <button className="btn btn--outline btn--sm" onClick={exportCSV}>⬇ Export CSV</button>
          </div>

          {loading && <p style={{ color: 'var(--gray-500)', padding: 24 }}>Loading…</p>}
          {error && <p style={{ color: 'var(--red)', padding: 16, background: 'var(--white)', borderRadius: 'var(--radius-sm)', fontSize: 14 }}>{error}</p>}

          {!loading && !error && (
            <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 340px' : '1fr', gap: 20 }}>

              {/* Table */}
              <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                {filtered.length === 0 ? (
                  <p style={{ padding: 32, color: 'var(--gray-500)', textAlign: 'center', fontSize: 14 }}>
                    {rows.length === 0 ? 'No records yet.' : 'No results match your search.'}
                  </p>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                      <thead>
                        <tr style={{ background: 'var(--warm-white)', borderBottom: '1.5px solid var(--gray-200)' }}>
                          {tab === 'clients' ? (
                            <>
                              <Th>Name</Th>
                              <Th>Email</Th>
                              <Th>Service</Th>
                              <Th>Date</Th>
                              <Th></Th>
                            </>
                          ) : (
                            <>
                              <Th>Name</Th>
                              <Th>Email</Th>
                              <Th>Role</Th>
                              <Th>Organisation</Th>
                              <Th>Date</Th>
                              <Th></Th>
                            </>
                          )}
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((r, i) => (
                          <tr key={i}
                            onClick={() => setSelected(selected === r ? null : r)}
                            style={{
                              borderBottom: '1px solid var(--gray-200)', cursor: 'pointer',
                              background: selected === r ? 'var(--warm-white)' : 'var(--white)',
                              transition: 'background 0.15s',
                            }}
                          >
                            {tab === 'clients' ? (
                              <>
                                <Td><strong>{r.firstName} {r.lastName}</strong></Td>
                                <Td>{r.email}</Td>
                                <Td><ServiceBadge service={r.service} /></Td>
                                <Td style={{ color: 'var(--gray-500)' }}>{r.submittedAt ? new Date(r.submittedAt).toLocaleDateString('en-GB') : '—'}</Td>
                                <Td>
                                  <div style={{ display: 'flex', gap: 6 }}>
                                    {r.email && <a href={`mailto:${r.email}`} className="btn btn--outline btn--sm" onClick={e => e.stopPropagation()}>Email</a>}
                                    {r.phone && <a href={`tel:${r.phone}`} className="btn btn--outline btn--sm" onClick={e => e.stopPropagation()}>Call</a>}
                                  </div>
                                </Td>
                              </>
                            ) : (
                              <>
                                <Td><strong>{r.firstName} {r.lastName}</strong></Td>
                                <Td>{r.email}</Td>
                                <Td>{r.role || '—'}</Td>
                                <Td>{r.organisation || '—'}</Td>
                                <Td style={{ color: 'var(--gray-500)' }}>{r.submittedAt ? new Date(r.submittedAt).toLocaleDateString('en-GB') : '—'}</Td>
                                <Td>
                                  <div style={{ display: 'flex', gap: 6 }}>
                                    {r.email && <a href={`mailto:${r.email}`} className="btn btn--outline btn--sm" onClick={e => e.stopPropagation()}>Email</a>}
                                    {r.website && <a href={r.website} target="_blank" rel="noreferrer" className="btn btn--outline btn--sm" onClick={e => e.stopPropagation()}>Website</a>}
                                  </div>
                                </Td>
                              </>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Detail panel */}
              {selected && (
                <div className="card fade-in" style={{ alignSelf: 'start' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div>
                      <h3 style={{ fontSize: 18, marginBottom: 4 }}>{selected.firstName} {selected.lastName}</h3>
                      <ServiceBadge service={selected.service || selected.role} />
                    </div>
                    <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: 'var(--gray-400)', padding: '0 4px' }}>×</button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {selected.email && <Detail label="Email" value={selected.email} />}
                    {selected.phone && <Detail label="Phone" value={selected.phone} />}
                    {selected.serviceType && <Detail label="Service Type" value={selected.serviceType} />}
                    {selected.groupSize && <Detail label="For" value={selected.groupSize} />}
                    {selected.readiness && <Detail label="Readiness" value={['','Right now','Soon','3 months','4-5 months','6 months'][selected.readiness] || selected.readiness} />}

                    {/* Client fields */}
                    {selected.whatBringsYou && <Detail label="What brings them" value={selected.whatBringsYou} multiline />}
                    {selected.needs && <Detail label="Needs" value={selected.needs} multiline />}
                    {selected.currentChallenge && <Detail label="Challenge" value={selected.currentChallenge} multiline />}
                    {selected.businessName && <Detail label="Business" value={selected.businessName} />}
                    {selected.businessType && <Detail label="Business Type" value={selected.businessType} />}
                    {selected.packageInterest && <Detail label="Package" value={selected.packageInterest} />}

                    {/* Provider fields */}
                    {selected.role && tab === 'members' && <Detail label="Role" value={selected.role} />}
                    {selected.organisation && <Detail label="Organisation" value={selected.organisation} />}
                    {selected.specialisms && <Detail label="Specialisms" value={selected.specialisms} multiline />}
                    {selected.culturalCompetency && <Detail label="Cultural Competency" value={selected.culturalCompetency} multiline />}
                    {selected.location && <Detail label="Location" value={selected.location} />}
                    {selected.website && <Detail label="Website" value={<a href={selected.website} target="_blank" rel="noreferrer" style={{ color: 'var(--teal)' }}>{selected.website}</a>} />}
                    {selected.bio && <Detail label="Bio" value={selected.bio} multiline />}

                    {selected.additionalInfo && selected.additionalInfo !== 'N/A' && <Detail label="Additional Info" value={selected.additionalInfo} multiline />}
                    {selected.submittedAt && <Detail label="Submitted" value={new Date(selected.submittedAt).toLocaleString('en-GB')} />}
                  </div>

                  <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {selected.email && (
                      <a href={`mailto:${selected.email}`} className="btn btn--navy btn--full">
                        Send Email →
                      </a>
                    )}
                    {selected.phone && (
                      <a href={`tel:${selected.phone}`} className="btn btn--outline btn--full">
                        Call {selected.firstName}
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Th({ children }) {
  return <th style={{ padding: '10px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--gray-500)', whiteSpace: 'nowrap' }}>{children}</th>
}

function Td({ children, style }) {
  return <td style={{ padding: '12px 16px', verticalAlign: 'middle', ...style }}>{children}</td>
}

function Detail({ label, value, multiline }) {
  return (
    <div style={{ borderBottom: '1px solid var(--gray-100)', paddingBottom: 8 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>{label}</div>
      <div style={{ fontSize: 13, color: 'var(--gray-700)', lineHeight: multiline ? 1.65 : 1.3 }}>{value}</div>
    </div>
  )
}
