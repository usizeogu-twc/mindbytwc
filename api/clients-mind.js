/**
 * Vercel Serverless Function — GET /api/clients-mind
 * ?type=members  → returns Network Members sheet
 * (no param)     → returns Clients sheet
 */
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL_MIND
  if (!SCRIPT_URL) {
    console.error('GOOGLE_SCRIPT_URL_MIND is not set')
    return res.status(500).json({ error: 'Server configuration error' })
  }

  const type = req.query.type === 'members' ? 'members' : 'clients'

  try {
    const url = `${SCRIPT_URL}?type=${type}&token=${process.env.DASHBOARD_SECRET_MIND || 'UsiTwcMind2026'}`
    const response = await fetch(url)
    const data = await response.json()
    return res.status(200).json(data)
  } catch (err) {
    console.error('Fetch error:', err)
    return res.status(500).json({ error: 'Failed to fetch data' })
  }
}
