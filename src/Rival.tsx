import { useEffect, useEffectEvent, useRef, useState } from 'react'
import archerQueen from './art/troops/archer-queen-v4.png'
import archerQueenHit from './art/troops/archer-queen-hit.png'
import archerQueenEvolution from './art/troops/archer-queen-evolution-v4.png'
import archerQueenEvolutionHit from './art/troops/archer-queen-evolution-hit.png'
import archers from './art/troops/archers.png'
import archersHit from './art/troops/archers-hit.png'
import archersEvolution from './art/troops/archers-evolution.png'
import archersEvolutionHit from './art/troops/archers-evolution-hit.png'
import babyDragon from './art/troops/baby-dragon.png'
import babyDragonHit from './art/troops/baby-dragon-hit.png'
import babyDragonEvolution from './art/troops/baby-dragon-evolution.png'
import babyDragonEvolutionHit from './art/troops/baby-dragon-evolution-hit.png'
import balloon from './art/troops/balloon.png'
import balloonHit from './art/troops/balloon-hit.png'
import balloonHero from './art/troops/balloon-hero.png'
import balloonHeroHit from './art/troops/balloon-hero-hit.png'
import bandit from './art/troops/bandit.png'
import banditHit from './art/troops/bandit-hit.png'
import barbarians from './art/troops/barbarians.png'
import barbariansHit from './art/troops/barbarians-hit.png'
import barbariansEvolution from './art/troops/barbarians-evolution.png'
import barbariansEvolutionHit from './art/troops/barbarians-evolution-hit.png'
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

const variantLabels = { base: 'Base', evolution: 'Evolution', hero: 'Hero' } as const
type Variant = keyof typeof variantLabels
const variants = Object.keys(variantLabels) as Variant[]
type Sprite = { idle: string; hit?: string }

type Troop = {
  id: string
  name: string
  color: string
  art?: Partial<Record<Variant, Sprite>>
}

const troops: Troop[] = [
  { id: 'knight', name: 'Knight', color: '#ad7951' },
  { id: 'witch', name: 'Witch', color: '#8e6ca6' },
  { id: 'giant', name: 'Giant', color: '#cb8852' },
  { id: 'musketeer', name: 'Musketeer', color: '#5891bb' },
  { id: 'mini-pekka', name: 'Mini P.E.K.K.A', color: '#608c99' },
  {
    id: 'archers',
    name: 'Archers',
    color: '#ce5287',
    art: {
      base: { idle: archers, hit: archersHit },
      evolution: { idle: archersEvolution, hit: archersEvolutionHit },
    },
  },
  {
    id: 'archer-queen',
    name: 'Archer Queen',
    color: '#74569a',
    art: {
      base: { idle: archerQueen, hit: archerQueenHit },
      evolution: { idle: archerQueenEvolution, hit: archerQueenEvolutionHit },
    },
  },
  {
    id: 'baby-dragon',
    name: 'Baby Dragon',
    color: '#68a449',
    art: {
      base: { idle: babyDragon, hit: babyDragonHit },
      evolution: { idle: babyDragonEvolution, hit: babyDragonEvolutionHit },
    },
  },
  {
    id: 'balloon',
    name: 'Balloon',
    color: '#bf5252',
    art: {
      base: { idle: balloon, hit: balloonHit },
      hero: { idle: balloonHero, hit: balloonHeroHit },
    },
  },
  {
    id: 'bandit',
    name: 'Bandit',
    color: '#43654c',
    art: { base: { idle: bandit, hit: banditHit } },
  },
  {
    id: 'barbarians',
    name: 'Barbarians',
    color: '#d8a441',
    art: {
      base: { idle: barbarians, hit: barbariansHit },
      evolution: { idle: barbariansEvolution, hit: barbariansEvolutionHit },
    },
  },
]

export function Rival() {
  const [troop, setTroop] = useState(troops[0])
  const [variant, setVariant] = useState<Variant>('base')
  const [reaction, setReaction] = useState({ count: 0, combo: 0, showHit: false })
  const [loadedHit, setLoadedHit] = useState<string>()
  const [combo, setCombo] = useState(0)
  const streak = useRef({ count: 0, lastHit: -Infinity })
  const expiry = useRef<number | undefined>(undefined)
  const [totals, setTotals] = useState(() => readTotals())
  const tier = comboTiers.find(({ minimum }) => reaction.combo >= minimum)
  const strength = tier ? ' strength-' + tier.className : ''
  const sprite = troop.art?.[variant]
  const visibleTroops = variant === 'base' ? troops : troops.filter((entry) => entry.art?.[variant])
  const hasTarget = visibleTroops.includes(troop)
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
      if (hitFromKey()) event.preventDefault()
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
    if (!hasTarget) return false

    const now = performance.now()
    const next = now - streak.current.lastHit < comboWindow ? streak.current.count + 1 : 1
    streak.current = { count: next, lastHit: now }
    setCombo(next)
    setReaction((previous) => ({
      count: previous.count + 1,
      combo: next,
      showHit: Boolean(sprite?.hit && loadedHit === sprite.hit),
    }))
    window.clearTimeout(expiry.current)
    expiry.current = window.setTimeout(() => setCombo(0), comboWindow)
    recordHit()
    setTotals(readTotals())
    return true
  }

  function resetCombo() {
    streak.current = { count: 0, lastHit: -Infinity }
    window.clearTimeout(expiry.current)
    setCombo(0)
    setReaction({ count: 0, combo: 0, showHit: false })
  }

  function selectTroop(next: Troop) {
    setTroop(next)
    resetCombo()
  }

  return (
    <section className="rival-game" aria-label="Training workbench">
      <section className="panel troop-picker" aria-labelledby="troop-picker-title">
        <h2 id="troop-picker-title">Troops</h2>
        <div className="troop-variants" role="radiogroup" aria-label="Troop variant">
          {variants.map((key) => (
            <label className="troop-option" key={key}>
              <input
                className="sr-only"
                type="radio"
                name="troop-variant"
                checked={variant === key}
                onChange={() => {
                  setVariant(key)
                  resetCombo()
                }}
              />
              <span className="troop-tile">{variantLabels[key]}</span>
            </label>
          ))}
        </div>
        <div className="troop-grid" role="radiogroup" aria-labelledby="troop-picker-title">
          {visibleTroops.map((entry) => (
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
        {visibleTroops.length === 0 && <p className="troop-empty">No {variantLabels[variant].toLowerCase()} troops yet.</p>}
      </section>
      <button
        className="target workbench"
        type="button"
        disabled={!hasTarget}
        onClick={hit}
        aria-label={hasTarget ? 'Hit ' + troop.name : 'No troop selected'}
      >
        <span className={'arena-combo' + (combo ? strength : '')} aria-hidden="true">
          <span className="combo-label">Combo</span>
          <strong key={reaction.count} className={combo ? 'combo-pop' : undefined}>{combo ? combo + '×' : '—'}</strong>
          <span className="combo-track">
            {combo > 0 && <span key={reaction.count} className="combo-fill" style={{ animationDuration: comboWindow + 'ms' }} />}
          </span>
        </span>
        <span key={reaction.count} className={'target-art' + (sprite ? ' has-sprite' : '') + strength + (reaction.count ? ' impact-punchy' : '') + (reaction.showHit ? ' show-hit-frame' : '')} aria-hidden="true">
          {!hasTarget ? null : sprite ? (
            <>
              <img className="idle-sprite" src={sprite.idle} alt="" draggable={false} />
              {sprite.hit && (
                <img
                  className="hit-sprite"
                  src={sprite.hit}
                  alt=""
                  draggable={false}
                  onLoad={() => setLoadedHit(sprite.hit)}
                />
              )}
            </>
          ) : (
            <>
              <span className="target-head"><span>• •</span></span>
              <span className="target-body" style={{ backgroundColor: troop.color }} />
              <span className="target-post" />
            </>
          )}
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
