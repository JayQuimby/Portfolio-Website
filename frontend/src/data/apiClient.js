let cache = null

export async function fetchAll() {
  if (cache) return cache
  try {
    const res = await fetch('/api/all')
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const json = await res.json()
    if (!json.success) throw new Error('API returned success: false')
    cache = json.data
    return cache
  } catch (err) {
    console.warn('API fetch failed, using fallback data:', err)
    return getFallbackData()
  }
}

function getFallbackData() {
  return {
    About_Me: 'Portfolio data is currently unavailable.',
    Education: [],
    Professional_Experience: [],
    Personal_Projects: [],
    Hobbies: [],
    contact: []
  }
}
