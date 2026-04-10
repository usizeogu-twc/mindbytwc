/**
 * MindByTWC — Life Diagnosis Engine
 * Maps form answers to one of: MENTOR | ANCHOR | COMPASS | PRODUCTIVITY | BOOKS
 */

export function generateMindDiagnosis(form) {
  const scores = { MENTOR: 0, ANCHOR: 0, COMPASS: 0, PRODUCTIVITY: 0, BOOKS: 0 }

  // ── Step 1: Where are you now ──────────────────────────────────
  switch (form.whereYouAre) {
    case 'lost':       scores.ANCHOR += 3; scores.MENTOR += 2; break
    case 'struggling': scores.MENTOR += 3; scores.ANCHOR += 1; break
    case 'coping':     scores.MENTOR += 2; scores.COMPASS += 2; break
    case 'ready':      scores.COMPASS += 3; scores.MENTOR += 1; break
    case 'building':   scores.PRODUCTIVITY += 4; scores.COMPASS += 1; break
  }

  // ── Step 2: What weighs on you ─────────────────────────────────
  const weighs = form.weighsOnYou || []
  if (weighs.includes('past'))          { scores.ANCHOR += 3; scores.MENTOR += 1 }
  if (weighs.includes('identity'))      { scores.MENTOR += 3; scores.COMPASS += 1 }
  if (weighs.includes('alone'))         { scores.MENTOR += 2; scores.ANCHOR += 1 }
  if (weighs.includes('cultural'))      { scores.MENTOR += 2; scores.ANCHOR += 1 }
  if (weighs.includes('business'))      { scores.PRODUCTIVITY += 4 }
  if (weighs.includes('relationships')) { scores.MENTOR += 2; scores.ANCHOR += 2 }

  // ── Step 3: Who you are ────────────────────────────────────────
  const describes = form.describes || []
  if (describes.includes('single-mother'))  { scores.MENTOR += 3 }
  if (describes.includes('multicultural'))  { scores.MENTOR += 2; scores.ANCHOR += 1 }
  if (describes.includes('misunderstood'))  { scores.ANCHOR += 2; scores.MENTOR += 1 }
  if (describes.includes('trauma'))         { scores.ANCHOR += 4 }
  if (describes.includes('pressure'))       { scores.MENTOR += 2; scores.COMPASS += 1 }

  // ── Step 4: Support type ───────────────────────────────────────
  switch (form.supportType) {
    case 'mentor':   scores.MENTOR += 5; break
    case 'therapy':  scores.ANCHOR += 5; break
    case 'courses':  scores.COMPASS += 5; break
    case 'business': scores.PRODUCTIVITY += 5; break
    case 'books':    scores.BOOKS += 5; break
  }

  // ── Books signal: low readiness + self-paced preference ────────
  if (form.readiness >= 4) scores.BOOKS += 1

  // ── Tiebreak: ANCHOR beats MENTOR when trauma is heavy ─────────
  if (describes.includes('trauma') && scores.ANCHOR === scores.MENTOR) scores.ANCHOR += 1

  // ── Sort to find primary and secondary ────────────────────────
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1])
  const primary = sorted[0][0]
  const secondaryCandidate = sorted[1]
  // Only surface a secondary if it has a meaningful score and is different enough
  const secondary = (secondaryCandidate[1] >= 2 && secondaryCandidate[0] !== primary) ? secondaryCandidate[0] : null

  const snapshot = buildSnapshot(form, primary)
  const summaryLine = buildSummaryLine(form, primary)
  const tips = buildTips(form, primary, describes)

  return { primary, secondary, snapshot, summaryLine, tips, scores }
}

/* ── Narrative builders ─────────────────────────────────────────── */

function buildSnapshot(form, primary) {
  const name = form.firstName ? `${form.firstName}, ` : ''
  const snapshots = {
    MENTOR: `${name}you are carrying a lot — and much of it quietly. You are at a point where having a steady, experienced voice beside you could change everything. This is not a crisis; it is a call to go deeper.`,
    ANCHOR: `${name}what you are carrying has roots that go deep — and that deserves more than good intentions. You need a professional who truly understands your world: your culture, your story, your complexity.`,
    COMPASS: `${name}you know yourself well enough to know that structured support is what will move you forward. You are not starting from scratch — you are ready to build with intention.`,
    PRODUCTIVITY: `${name}your energy is in your business — and rightly so. But without the right digital foundations beneath you, growth will always feel harder than it should. You are ready to work smarter.`,
    BOOKS: `${name}you are at the beginning of something important. Books are a beautiful place to start — they meet you where you are, ask nothing of you, and give you language for things you may not yet have words for.`,
  }
  return snapshots[primary] || snapshots.MENTOR
}

function buildSummaryLine(form, primary) {
  const lines = {
    MENTOR: 'You are ready for mentorship — a real, grounded voice to walk alongside you.',
    ANCHOR: 'You deserve professional, culture-aware support — and we know exactly where to find it.',
    COMPASS: 'Structured mentorship is your next step — and the map already exists.',
    PRODUCTIVITY: 'Your business needs a solid digital foundation — and we can build it with you.',
    BOOKS: 'The right book at the right time can open a door you did not know was there.',
  }
  return lines[primary] || lines.MENTOR
}

function buildTips(form, primary, describes) {
  const all = {
    MENTOR: [
      'Mentorship is not therapy — but it can be the bridge that makes therapy possible, or unnecessary.',
      'You do not have to have it all figured out before you begin. You just have to begin.',
      'Finding someone who understands your world — your culture, your context, your complexity — is not a luxury. It is a necessity.',
    ],
    ANCHOR: [
      'Reaching for professional support is one of the bravest things a person can do.',
      'Therapy and counselling work best when the person sitting across from you truly understands where you come from.',
      'The Anchor Network exists because generic referrals are not good enough for people with your depth of experience.',
    ],
    COMPASS: [
      'Structure is not restriction — it is a framework for freedom.',
      'The Compass Suite meets you where you are and guides you step by step, at your own pace.',
      'Knowing you are ready is half the work. The other half is choosing to start.',
    ],
    PRODUCTIVITY: [
      'A strong digital foundation is the difference between working hard and working smart.',
      'Your time as a business owner is your most valuable resource. Systems protect it.',
      'You do not need to understand technology to benefit from it — that is what we are here for.',
    ],
    BOOKS: [
      'Reading is an act of self-care. Choosing a book about your own story is an act of courage.',
      'You do not have to be in crisis to benefit from support — you just have to be curious.',
      'Sometimes all it takes is one sentence that says exactly what you have been feeling but could not put into words.',
    ],
  }

  const tips = [...(all[primary] || [])]

  // Add identity-specific tip if relevant
  if (describes.includes('single-mother'))
    tips.push('Single mothers carry extraordinary weight. You deserve support that honours that — not minimises it.')
  if (describes.includes('multicultural') || describes.includes('misunderstood'))
    tips.push('You should never have to translate your experience for the person supporting you. That is not support — it is extra labour.')

  return tips.slice(0, 4)
}
