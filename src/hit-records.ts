const hitPrefix = 'rage-royale:hits:'

// Each page writes its own counters, so simultaneous hits in other tabs
// never read and overwrite the same localStorage value.
const pageId = crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)
const pageHits = new Map<string, number>()

function localDay(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return [date.getFullYear(), month, day].join('-')
}

export function recordHit(now = new Date()) {
  const key = hitPrefix + localDay(now) + ':' + pageId
  const count = (pageHits.get(key) ?? 0) + 1
  pageHits.set(key, count)
  try {
    localStorage.setItem(key, String(count))
  } catch {
    // The in-memory count still includes hits when storage fails.
  }
}

export function readTotals(now = new Date()) {
  const today = localDay(now)
  const monday = new Date(now)
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7))
  const start = localDay(monday)
  monday.setDate(monday.getDate() + 7)
  const end = localDay(monday)
  const hits = new Map(pageHits)
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index)
      if (!key?.startsWith(hitPrefix)) continue
      const stored = Number(localStorage.getItem(key))
      if (Number.isSafeInteger(stored) && stored > (hits.get(key) ?? 0)) hits.set(key, stored)
    }
  } catch {
    // Use the counters available in this tab.
  }

  const totals = { today: 0, week: 0, lifetime: 0 }
  for (const [key, count] of hits) {
    const day = key.slice(hitPrefix.length, hitPrefix.length + 10)
    totals.lifetime += count
    if (day >= start && day < end) totals.week += count
    if (day === today) totals.today += count
  }
  return totals
}
