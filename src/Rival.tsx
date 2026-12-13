import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { readTotals, recordHit } from './hit-records'

const comboWindow = 600
const comboTiers = [
  { minimum: 256, className: 'supernova' },
  { minimum: 128, className: 'surge' },
  { minimum: 64, className: 'storm' },
  { minimum: 32, className: 'blast' },
  { minimum: 16, className: 'burst' },
  { minimum: 8, className: 'heavy' },
  { minimum: 4, className: 'medium' },
] as const

const troops = [
  { id: 'knight', name: 'Knight', color: '#ad7951' },
  { id: 'witch', name: 'Witch', color: '#8e6ca6' },
  { id: 'giant', name: 'Giant', color: '#cb8852' },
  { id: 'musketeer', name: 'Musketeer', color: '#5891bb' },
  { id: 'mini-pekka', name: 'Mini P.E.K.K.A', color: '#608c99' },
] as const

export function Rival() {
  const [troop, setTroop] = useState<(typeof troops)[number]>(troops[0])
  const [reaction, setReaction] = useState({ count: 0, combo: 0 })
  const [combo, setCombo] = useState(0)
  const streak = useRef({ count: 0, lastHit: -Infinity })
  const expiry = useRef<number | undefined>(undefined)
  const [totals, setTotals] = useState(() => readTotals())
  const tier = comboTiers.find(({ minimum }) => reaction.combo >= minimum)
  const strength = tier ? ' strength-' + tier.className : ''
  const hitFromKey = useEffectEvent(hit)

  useEffect(() => {
    function refresh() { setTotals(readTotals()) }

    function handleKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return
      if (event.key !== 'Enter' && Array.from(event.key).length !== 1) return

      const focused = event.target
      if (focused instanceof HTMLElement) {
        if (focused.isContentEditable || focused.matches('textarea, select, input:not([type="radio"])')) return
        if (event.key === 'Enter' && focused.closest('a[href]')) return
        if (event.key === ' ' && focused.matches('input[type="radio"]')) return
      }

      // Cancel native button activation and scrolling so the key adds one hit.
      event.preventDefault()
      hitFromKey()
    }

    window.addEventListener('keydown', handleKey)
    window.addEventListener('storage', refresh)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    const timer = window.setInterval(refresh, 1000)
    return () => {
      window.removeEventListener('keydown', handleKey)
      window.removeEventListener('storage', refresh)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
      window.clearInterval(timer)
      window.clearTimeout(expiry.current)
    }
  }, [])

  function hit() {
    const now = performance.now()
    const next = now - streak.current.lastHit < comboWindow ? streak.current.count + 1 : 1
    streak.current = { count: next, lastHit: now }
    setCombo(next)
    setReaction((previous) => ({ count: previous.count + 1, combo: next }))
    window.clearTimeout(expiry.current)
    expiry.current = window.setTimeout(() => setCombo(0), comboWindow)
    recordHit()
    setTotals(readTotals())
  }

  function selectTroop(next: (typeof troops)[number]) {
    if (next === troop) return
    setTroop(next)
    streak.current = { count: 0, lastHit: -Infinity }
    window.clearTimeout(expiry.current)
    setCombo(0)
    setReaction({ count: 0, combo: 0 })
  }

  return (
    <section className="rival-game" aria-label="Training workbench">
      <section className="panel troop-picker" aria-labelledby="troop-picker-title">
        <h2 id="troop-picker-title">Troops</h2>
        <div className="troop-grid" role="radiogroup" aria-labelledby="troop-picker-title">
          {troops.map((entry) => (
            <label className="troop-option" key={entry.id}>
              <input
                className="sr-only"
                type="radio"
                name="troop"
                value={entry.id}
                checked={troop.id === entry.id}
                onChange={() => selectTroop(entry)}
              />
              <span className="troop-tile">
                <span className="troop-swatch" style={{ backgroundColor: entry.color }} aria-hidden="true" />
                {entry.name}
              </span>
            </label>
          ))}
        </div>
      </section>
      <button className="target workbench" type="button" onClick={hit} aria-label={'Hit ' + troop.name}>
        <span className={'arena-combo' + (combo ? strength : '')} aria-hidden="true">
          <span className="combo-label">Combo</span>
          <strong key={reaction.count} className={combo ? 'combo-pop' : undefined}>{combo ? combo + '×' : '—'}</strong>
          <span className="combo-track">
            {combo > 0 && <span key={reaction.count} className="combo-fill" style={{ animationDuration: comboWindow + 'ms' }} />}
          </span>
        </span>
        <span key={reaction.count} className={'target-art' + strength + (reaction.count ? ' impact-punchy' : '')} aria-hidden="true">
          <span className="target-head"><span>• •</span></span>
          <span className="target-body" style={{ backgroundColor: troop.color }} />
          <span className="target-post" />
        </span>
      </button>
      <span className="sr-only" role="status">
        {combo && tier ? 'Combo reached ' + tier.minimum + ' hits' : ''}
      </span>
      <section className="panel stats-panel" aria-labelledby="stats-title">
        <h2 id="stats-title">Stats</h2>
        <dl className="stats">
          <div><dt>Today</dt><dd>{totals.today.toLocaleString()}</dd></div>
          <div><dt>This week</dt><dd>{totals.week.toLocaleString()}</dd></div>
          <div><dt>Lifetime</dt><dd>{totals.lifetime.toLocaleString()}</dd></div>
        </dl>
      </section>
    </section>
  )
}
