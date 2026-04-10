import { Nav, Footer } from './Landing'

const CALENDLY = 'https://calendly.com/thewellbeingcognoscente'
const BOOKSTORE_URL = 'https://linktr.ee/estherusi'

const FEATURED = [
  {
    title: 'Mind & Matter',
    subtitle: 'Navigating the space between who you are and who you are becoming',
    icon: '🦁',
    desc: 'A deeply personal exploration of identity, strength and self-discovery — written for those who are carrying more than most people can see.',
  },
  {
    title: 'The Single Thread',
    subtitle: 'A guide for single mothers who are relearning themselves',
    icon: '👑',
    desc: 'Written from lived experience, this book holds the reality of single motherhood with honesty, warmth and practical wisdom.',
  },
  {
    title: 'Where Do I Belong?',
    subtitle: 'Finding home in a multicultural identity',
    icon: '🌍',
    desc: 'For those who have always lived between two worlds — this book offers language, validation and a path forward.',
  },
]

export default function Books() {
  return (
    <div className="page-wrap">
      <Nav />

      {/* Hero */}
      <section style={{ background: 'var(--navy)', color: 'white', padding: '64px 24px', textAlign: 'center' }}>
        <div className="container fade-in" style={{ maxWidth: 580 }}>
          <span className="badge badge--teal" style={{ marginBottom: 20 }}>The Bookstore</span>
          <h1 style={{ color: 'white', fontSize: 'clamp(30px,5vw,48px)', marginBottom: 16, lineHeight: 1.2 }}>
            Words That Meet You<br />Where You Are
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 17, lineHeight: 1.8, maxWidth: 500, margin: '0 auto 32px' }}>
            Books written from the inside out — for the people carrying quiet burdens, searching for themselves, and finding the courage to grow.
          </p>
          <a href={BOOKSTORE_URL} target="_blank" rel="noreferrer" className="btn btn--teal btn--lg">
            Browse the Full Bookstore →
          </a>
        </div>
      </section>

      {/* Featured titles */}
      <section style={{ padding: '56px 24px', background: 'var(--warm-white)' }}>
        <div className="container--wide">
          <h2 style={{ textAlign: 'center', fontSize: 28, marginBottom: 8 }}>Featured Titles</h2>
          <p style={{ textAlign: 'center', color: 'var(--gray-500)', marginBottom: 40, fontSize: 15, maxWidth: 480, margin: '0 auto 40px' }}>
            Each book is written with a specific person in mind. You may find that person is you.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {FEATURED.map(book => (
              <div key={book.title} className="card" style={{ borderTop: '4px solid var(--teal)' }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{book.icon}</div>
                <h3 style={{ fontSize: 19, marginBottom: 6 }}>{book.title}</h3>
                <p style={{ fontSize: 12, color: 'var(--teal-dark)', fontStyle: 'italic', marginBottom: 12, lineHeight: 1.5 }}>{book.subtitle}</p>
                <p style={{ fontSize: 14, color: 'var(--gray-500)', lineHeight: 1.7, marginBottom: 20 }}>{book.desc}</p>
                <a href={BOOKSTORE_URL} target="_blank" rel="noreferrer" className="btn btn--outline btn--sm">
                  View Book →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section style={{ padding: '56px 24px', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <div className="card" style={{ borderLeft: '4px solid var(--gold)', textAlign: 'left' }}>
            <p style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', fontSize: 20, color: 'var(--navy)', lineHeight: 1.7, marginBottom: 16 }}>
              "Sometimes the first step is a quiet one — just you and a book. Let the words find you."
            </p>
            <p style={{ fontSize: 13, color: 'var(--gray-500)' }}>— Usi, Founder · MindByTWC</p>
          </div>
        </div>
      </section>

      {/* Why reading matters */}
      <section style={{ padding: '0 24px 56px', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[
              { icon: '📖', title: 'Self-Paced', desc: 'Read at your own speed, in your own time. No appointments, no pressure — just you and the page.' },
              { icon: '✦', title: 'Written with Care', desc: 'Every title is crafted with intentionality and rooted in lived experience, not theory alone.' },
              { icon: '🌱', title: 'A Starting Point', desc: 'Books can open the door to deeper work. Many readers begin here and find their way to mentorship or support.' },
              { icon: '🎁', title: 'Give as a Gift', desc: 'The right book at the right time can change everything. These titles make meaningful, thoughtful gifts.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card card--sage">
                <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
                <h3 style={{ fontSize: 15, marginBottom: 6 }}>{title}</h3>
                <p style={{ fontSize: 13, color: 'var(--gray-500)', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '0 24px 72px', background: 'var(--white)' }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <div className="card card--navy" style={{ textAlign: 'center', padding: '40px 28px' }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>📚</div>
            <h3 style={{ color: 'white', fontSize: 22, marginBottom: 12 }}>Ready to start?</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 28, lineHeight: 1.7, maxWidth: 400, margin: '0 auto 28px' }}>
              Visit the full bookstore to browse all available titles and find the one that is meant for you.
            </p>
            <a href={BOOKSTORE_URL} target="_blank" rel="noreferrer" className="btn btn--teal btn--lg">
              Visit the Bookstore →
            </a>
            <p style={{ marginTop: 20, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
              Not sure where to start?{' '}
              <a href={CALENDLY} target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'underline' }}>
                Book a free call with Usi
              </a>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
