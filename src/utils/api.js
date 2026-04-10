/**
 * MindByTWC — API helpers
 */

/**
 * Submit any form (client intake, diagnosis, provider application)
 * @param {object} data
 * @returns {Promise<void>}
 */
export async function submitMind(data) {
  const res = await fetch('/api/submit-mind', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Submission failed')
}

/**
 * Fetch clients from the dashboard
 * @returns {Promise<Array>}
 */
export async function fetchClients() {
  const res = await fetch('/api/clients-mind')
  if (!res.ok) throw new Error('Could not load clients')
  return res.json()
}

/**
 * Fetch network members from the dashboard
 * @returns {Promise<Array>}
 */
export async function fetchMembers() {
  const res = await fetch('/api/clients-mind?type=members')
  if (!res.ok) throw new Error('Could not load network members')
  return res.json()
}
