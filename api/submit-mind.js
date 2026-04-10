/**
 * Vercel Serverless Function — POST /api/submit-mind
 * Proxies form submissions to Google Apps Script (avoids CORS)
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL_MIND
  if (!SCRIPT_URL) {
    console.error('GOOGLE_SCRIPT_URL_MIND is not set')
    return res.status(500).json({ error: 'Server configuration error' })
  }

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    })

    const text = await response.text()
    return res.status(200).json({ ok: true, message: text })
  } catch (err) {
    console.error('Submit error:', err)
    return res.status(500).json({ error: 'Failed to submit' })
  }
}
