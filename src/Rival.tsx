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
import barbarianBarrel from './art/troops/barbarian-barrel.png'
import barbarianBarrelHit from './art/troops/barbarian-barrel-hit.png'
import barbarianBarrelHero from './art/troops/barbarian-barrel-hero.png'
import barbarianBarrelHeroHit from './art/troops/barbarian-barrel-hero-hit.png'
import barbarianHut from './art/troops/barbarian-hut.png'
import barbarianHutHit from './art/troops/barbarian-hut-hit.png'
import barbarians from './art/troops/barbarians.png'
import barbariansHit from './art/troops/barbarians-hit.png'
import barbariansEvolution from './art/troops/barbarians-evolution.png'
import barbariansEvolutionHit from './art/troops/barbarians-evolution-hit.png'
import bats from './art/troops/bats.png'
import batsHit from './art/troops/bats-hit.png'
import batsEvolution from './art/troops/bats-evolution.png'
import batsEvolutionHit from './art/troops/bats-evolution-hit.png'
import battleHealer from './art/troops/battle-healer.png'
import battleHealerHit from './art/troops/battle-healer-hit.png'
import battleRam from './art/troops/battle-ram.png'
import battleRamHit from './art/troops/battle-ram-hit.png'
import battleRamEvolution from './art/troops/battle-ram-evolution.png'
import battleRamEvolutionHit from './art/troops/battle-ram-evolution-hit.png'
import bombTower from './art/troops/bomb-tower.png'
import bombTowerHit from './art/troops/bomb-tower-hit.png'
import bomber from './art/troops/bomber.png'
import bomberHit from './art/troops/bomber-hit.png'
import bomberEvolution from './art/troops/bomber-evolution.png'
import bomberEvolutionHit from './art/troops/bomber-evolution-hit.png'
import bowler from './art/troops/bowler.png'
import bowlerHit from './art/troops/bowler-hit.png'
import bowlerHero from './art/troops/bowler-hero.png'
import bowlerHeroHit from './art/troops/bowler-hero-hit.png'
import cannon from './art/troops/cannon.png'
import cannonHit from './art/troops/cannon-hit.png'
import cannonEvolution from './art/troops/cannon-evolution.png'
import cannonEvolutionHit from './art/troops/cannon-evolution-hit.png'
import cannonCart from './art/troops/cannon-cart.png'
import cannonCartHit from './art/troops/cannon-cart-hit.png'
import darkPrince from './art/troops/dark-prince.png'
import darkPrinceHit from './art/troops/dark-prince-hit.png'
import darkPrinceHero from './art/troops/dark-prince-hero.png'
import darkPrinceHeroHit from './art/troops/dark-prince-hero-hit.png'
import dartGoblin from './art/troops/dart-goblin.png'
import dartGoblinHit from './art/troops/dart-goblin-hit.png'
import dartGoblinEvolution from './art/troops/dart-goblin-evolution.png'
import dartGoblinEvolutionHit from './art/troops/dart-goblin-evolution-hit.png'
import electroDragon from './art/troops/electro-dragon.png'
import electroDragonHit from './art/troops/electro-dragon-hit.png'
import electroDragonEvolution from './art/troops/electro-dragon-evolution.png'
import electroDragonEvolutionHit from './art/troops/electro-dragon-evolution-hit.png'
import electroGiant from './art/troops/electro-giant.png'
import electroGiantHit from './art/troops/electro-giant-hit.png'
import electroGiantEvolution from './art/troops/electro-giant-evolution.png'
import electroGiantEvolutionHit from './art/troops/electro-giant-evolution-hit.png'
import electroSpirit from './art/troops/electro-spirit.png'
import electroSpiritHit from './art/troops/electro-spirit-hit.png'
import electroWizard from './art/troops/electro-wizard.png'
import electroWizardHit from './art/troops/electro-wizard-hit.png'
import electroWizardHero from './art/troops/electro-wizard-hero.png'
import electroWizardHeroHit from './art/troops/electro-wizard-hero-hit.png'
import eliteBarbarians from './art/troops/elite-barbarians.png'
import eliteBarbariansHit from './art/troops/elite-barbarians-hit.png'
import eliteBarbariansEvolution from './art/troops/elite-barbarians-evolution.png'
import eliteBarbariansEvolutionHit from './art/troops/elite-barbarians-evolution-hit.png'
import elixirGolem from './art/troops/elixir-golem.png'
import elixirGolemHit from './art/troops/elixir-golem-hit.png'
import executioner from './art/troops/executioner.png'
import executionerHit from './art/troops/executioner-hit.png'
import executionerEvolution from './art/troops/executioner-evolution.png'
import executionerEvolutionHit from './art/troops/executioner-evolution-hit.png'
import fireSpirit from './art/troops/fire-spirit.png'
import fireSpiritHit from './art/troops/fire-spirit-hit.png'
import firecracker from './art/troops/firecracker.png'
import firecrackerHit from './art/troops/firecracker-hit.png'
import firecrackerEvolution from './art/troops/firecracker-evolution.png'
import firecrackerEvolutionHit from './art/troops/firecracker-evolution-hit.png'
import fisherman from './art/troops/fisherman.png'
import fishermanHit from './art/troops/fisherman-hit.png'
import flyingMachine from './art/troops/flying-machine.png'
import flyingMachineHit from './art/troops/flying-machine-hit.png'
import furnace from './art/troops/furnace.png'
import furnaceHit from './art/troops/furnace-hit.png'
import furnaceEvolution from './art/troops/furnace-evolution.png'
import furnaceEvolutionHit from './art/troops/furnace-evolution-hit.png'
import giant from './art/troops/giant.png'
import giantHit from './art/troops/giant-hit.png'
import giantEvolution from './art/troops/giant-evolution.png'
import giantEvolutionHit from './art/troops/giant-evolution-hit.png'
import giantHero from './art/troops/giant-hero.png'
import giantHeroHit from './art/troops/giant-hero-hit.png'
import giantSkeleton from './art/troops/giant-skeleton.png'
import giantSkeletonHit from './art/troops/giant-skeleton-hit.png'
import goblinBarrel from './art/troops/goblin-barrel.png'
import goblinBarrelHit from './art/troops/goblin-barrel-hit.png'
import goblinBarrelEvolution from './art/troops/goblin-barrel-evolution.png'
import goblinBarrelEvolutionHit from './art/troops/goblin-barrel-evolution-hit.png'
import goblinCage from './art/troops/goblin-cage.png'
import goblinCageHit from './art/troops/goblin-cage-hit.png'
import goblinCageEvolution from './art/troops/goblin-cage-evolution.png'
import goblinCageEvolutionHit from './art/troops/goblin-cage-evolution-hit.png'
import goblinGiant from './art/troops/goblin-giant.png'
import goblinGiantHit from './art/troops/goblin-giant-hit.png'
import goblinGiantEvolution from './art/troops/goblin-giant-evolution.png'
import goblinGiantEvolutionHit from './art/troops/goblin-giant-evolution-hit.png'
import { readTotals, recordHit } from './hit-records'
import { TroopSort } from './TroopSort'
import type { TroopOrder } from './TroopSort'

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
  elixir: number
  art: Record<'base', Sprite> & Partial<Record<Variant, Sprite>>
}

const troops: Troop[] = [
  {
    id: 'archers',
    name: 'Archers',
    color: '#ce5287',
    elixir: 3,
    art: {
      base: { idle: archers, hit: archersHit },
      evolution: { idle: archersEvolution, hit: archersEvolutionHit },
    },
  },
  {
    id: 'archer-queen',
    name: 'Archer Queen',
    color: '#74569a',
    elixir: 5,
    art: {
      base: { idle: archerQueen, hit: archerQueenHit },
      evolution: { idle: archerQueenEvolution, hit: archerQueenEvolutionHit },
    },
  },
  {
    id: 'baby-dragon',
    name: 'Baby Dragon',
    color: '#68a449',
    elixir: 4,
    art: {
      base: { idle: babyDragon, hit: babyDragonHit },
      evolution: { idle: babyDragonEvolution, hit: babyDragonEvolutionHit },
    },
  },
  {
    id: 'balloon',
    name: 'Balloon',
    color: '#bf5252',
    elixir: 5,
    art: {
      base: { idle: balloon, hit: balloonHit },
      hero: { idle: balloonHero, hit: balloonHeroHit },
    },
  },
  {
    id: 'bandit',
    name: 'Bandit',
    color: '#43654c',
    elixir: 3,
    art: { base: { idle: bandit, hit: banditHit } },
  },
  {
    id: 'barbarian-barrel',
    name: 'Barbarian Barrel',
    color: '#98653c',
    elixir: 2,
    art: {
      base: { idle: barbarianBarrel, hit: barbarianBarrelHit },
      hero: { idle: barbarianBarrelHero, hit: barbarianBarrelHeroHit },
    },
  },
  {
    id: 'barbarian-hut',
    name: 'Barbarian Hut',
    color: '#517db3',
    elixir: 6,
    art: { base: { idle: barbarianHut, hit: barbarianHutHit } },
  },
  {
    id: 'barbarians',
    name: 'Barbarians',
    color: '#d8a441',
    elixir: 5,
    art: {
      base: { idle: barbarians, hit: barbariansHit },
      evolution: { idle: barbariansEvolution, hit: barbariansEvolutionHit },
    },
  },
  {
    id: 'bats',
    name: 'Bats',
    color: '#725c9c',
    elixir: 2,
    art: {
      base: { idle: bats, hit: batsHit },
      evolution: { idle: batsEvolution, hit: batsEvolutionHit },
    },
  },
  {
    id: 'battle-healer',
    name: 'Battle Healer',
    color: '#d8a64e',
    elixir: 4,
    art: { base: { idle: battleHealer, hit: battleHealerHit } },
  },
  {
    id: 'battle-ram',
    name: 'Battle Ram',
    color: '#926343',
    elixir: 4,
    art: {
      base: { idle: battleRam, hit: battleRamHit },
      evolution: { idle: battleRamEvolution, hit: battleRamEvolutionHit },
    },
  },
  {
    id: 'bomb-tower',
    name: 'Bomb Tower',
    color: '#4b7db5',
    elixir: 4,
    art: { base: { idle: bombTower, hit: bombTowerHit } },
  },
  {
    id: 'bomber',
    name: 'Bomber',
    color: '#5264a7',
    elixir: 2,
    art: {
      base: { idle: bomber, hit: bomberHit },
      evolution: { idle: bomberEvolution, hit: bomberEvolutionHit },
    },
  },
  {
    id: 'bowler',
    name: 'Bowler',
    color: '#6c59b4',
    elixir: 5,
    art: {
      base: { idle: bowler, hit: bowlerHit },
      hero: { idle: bowlerHero, hit: bowlerHeroHit },
    },
  },
  {
    id: 'cannon',
    name: 'Cannon',
    color: '#586895',
    elixir: 3,
    art: {
      base: { idle: cannon, hit: cannonHit },
      evolution: { idle: cannonEvolution, hit: cannonEvolutionHit },
    },
  },
  {
    id: 'cannon-cart',
    name: 'Cannon Cart',
    color: '#9a683e',
    elixir: 5,
    art: { base: { idle: cannonCart, hit: cannonCartHit } },
  },
  {
    id: 'dark-prince',
    name: 'Dark Prince',
    color: '#505d7a',
    elixir: 4,
    art: {
      base: { idle: darkPrince, hit: darkPrinceHit },
      hero: { idle: darkPrinceHero, hit: darkPrinceHeroHit },
    },
  },
  {
    id: 'dart-goblin',
    name: 'Dart Goblin',
    color: '#64943c',
    elixir: 3,
    art: {
      base: { idle: dartGoblin, hit: dartGoblinHit },
      evolution: { idle: dartGoblinEvolution, hit: dartGoblinEvolutionHit },
    },
  },
  {
    id: 'electro-dragon',
    name: 'Electro Dragon',
    color: '#357ecb',
    elixir: 5,
    art: {
      base: { idle: electroDragon, hit: electroDragonHit },
      evolution: { idle: electroDragonEvolution, hit: electroDragonEvolutionHit },
    },
  },
  {
    id: 'electro-giant',
    name: 'Electro Giant',
    color: '#5067a2',
    elixir: 7,
    art: {
      base: { idle: electroGiant, hit: electroGiantHit },
      evolution: { idle: electroGiantEvolution, hit: electroGiantEvolutionHit },
    },
  },
  {
    id: 'electro-spirit',
    name: 'Electro Spirit',
    color: '#7353cf',
    elixir: 1,
    art: { base: { idle: electroSpirit, hit: electroSpiritHit } },
  },
  {
    id: 'electro-wizard',
    name: 'Electro Wizard',
    color: '#377abe',
    elixir: 4,
    art: {
      base: { idle: electroWizard, hit: electroWizardHit },
      hero: { idle: electroWizardHero, hit: electroWizardHeroHit },
    },
  },
  {
    id: 'elite-barbarians',
    name: 'Elite Barbarians',
    color: '#a97741',
    elixir: 6,
    art: {
      base: { idle: eliteBarbarians, hit: eliteBarbariansHit },
      evolution: { idle: eliteBarbariansEvolution, hit: eliteBarbariansEvolutionHit },
    },
  },
  {
    id: 'elixir-golem',
    name: 'Elixir Golem',
    color: '#a13bd0',
    elixir: 3,
    art: { base: { idle: elixirGolem, hit: elixirGolemHit } },
  },
  {
    id: 'executioner',
    name: 'Executioner',
    color: '#635692',
    elixir: 5,
    art: {
      base: { idle: executioner, hit: executionerHit },
      evolution: { idle: executionerEvolution, hit: executionerEvolutionHit },
    },
  },
  {
    id: 'fire-spirit',
    name: 'Fire Spirit',
    color: '#de6e31',
    elixir: 1,
    art: { base: { idle: fireSpirit, hit: fireSpiritHit } },
  },
  {
    id: 'firecracker',
    name: 'Firecracker',
    color: '#ba478f',
    elixir: 3,
    art: {
      base: { idle: firecracker, hit: firecrackerHit },
      evolution: { idle: firecrackerEvolution, hit: firecrackerEvolutionHit },
    },
  },
  {
    id: 'fisherman',
    name: 'Fisherman',
    color: '#367da8',
    elixir: 3,
    art: { base: { idle: fisherman, hit: fishermanHit } },
  },
  {
    id: 'flying-machine',
    name: 'Flying Machine',
    color: '#986b46',
    elixir: 4,
    art: { base: { idle: flyingMachine, hit: flyingMachineHit } },
  },
  {
    id: 'furnace',
    name: 'Furnace',
    color: '#a45d43',
    elixir: 4,
    art: {
      base: { idle: furnace, hit: furnaceHit },
      evolution: { idle: furnaceEvolution, hit: furnaceEvolutionHit },
    },
  },
  {
    id: 'giant',
    name: 'Giant',
    color: '#a76941',
    elixir: 5,
    art: {
      base: { idle: giant, hit: giantHit },
      evolution: { idle: giantEvolution, hit: giantEvolutionHit },
      hero: { idle: giantHero, hit: giantHeroHit },
    },
  },
  {
    id: 'giant-skeleton',
    name: 'Giant Skeleton',
    color: '#68788c',
    elixir: 6,
    art: { base: { idle: giantSkeleton, hit: giantSkeletonHit } },
  },
  {
    id: 'goblin-barrel',
    name: 'Goblin Barrel',
    color: '#98613b',
    elixir: 3,
    art: {
      base: { idle: goblinBarrel, hit: goblinBarrelHit },
      evolution: { idle: goblinBarrelEvolution, hit: goblinBarrelEvolutionHit },
    },
  },
  {
    id: 'goblin-cage',
    name: 'Goblin Cage',
    color: '#788253',
    elixir: 4,
    art: {
      base: { idle: goblinCage, hit: goblinCageHit },
      evolution: { idle: goblinCageEvolution, hit: goblinCageEvolutionHit },
    },
  },
  {
    id: 'goblin-giant',
    name: 'Goblin Giant',
    color: '#428b78',
    elixir: 6,
    art: {
      base: { idle: goblinGiant, hit: goblinGiantHit },
      evolution: { idle: goblinGiantEvolution, hit: goblinGiantEvolutionHit },
    },
  },
]

troops.sort((left, right) => left.name.localeCompare(right.name))

function normalizeSearch(value: string) {
  return value.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').trim()
}

export function Rival() {
  const [troop, setTroop] = useState(troops[0])
  const [variant, setVariant] = useState<Variant>('base')
  const [query, setQuery] = useState('')
  const [order, setOrder] = useState<TroopOrder>('ascending')
  const [reaction, setReaction] = useState({ count: 0, combo: 0, showHit: false })
  const [loadedHit, setLoadedHit] = useState<string>()
  const [combo, setCombo] = useState(0)
  const streak = useRef({ count: 0, lastHit: -Infinity })
  const expiry = useRef<number | undefined>(undefined)
  const troopGrid = useRef<HTMLDivElement>(null)
  const [totals, setTotals] = useState(() => readTotals())
  const tier = comboTiers.find(({ minimum }) => reaction.combo >= minimum)
  const strength = tier ? ' strength-' + tier.className : ''
  const sprite = troop.art[variant]
  const availableTroops = troops.filter((entry) => entry.art[variant])
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean)
  const visibleTroops = availableTroops.filter((entry) => {
    const name = normalizeSearch(entry.name)
    return terms.every((term) => name.includes(term))
  })
  if (order === 'descending') visibleTroops.reverse()
  if (order === 'elixir') visibleTroops.sort((left, right) => left.elixir - right.elixir)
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
        if ((event.key === 'Enter' || event.key === ' ') && focused.matches('summary, button:not(.target)')) return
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
    if (!sprite) return false

    const now = performance.now()
    const next = now - streak.current.lastHit < comboWindow ? streak.current.count + 1 : 1
    streak.current = { count: next, lastHit: now }
    setCombo(next)
    setReaction((previous) => ({
      count: previous.count + 1,
      combo: next,
      showHit: Boolean(sprite.hit && loadedHit === sprite.hit),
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
                    troopGrid.current?.scrollTo(0, 0)
                  resetCombo()
                }}
              />
              <span className="troop-tile bevel">{variantLabels[key]}</span>
            </label>
          ))}
        </div>
        <div className="troop-search-row">
          <label className="sr-only" htmlFor="troop-search">Search troops</label>
          <input
            className="troop-search"
            id="troop-search"
            type="search"
            placeholder="Search"
            autoComplete="off"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              troopGrid.current?.scrollTo(0, 0)
            }}
          />
          <TroopSort value={order} onChange={(next) => {
            setOrder(next)
            troopGrid.current?.scrollTo(0, 0)
          }} />
        </div>
        <div className="troop-grid" ref={troopGrid} role="radiogroup" aria-labelledby="troop-picker-title">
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
              <span className="troop-tile bevel">
                <span className="troop-swatch" style={{ backgroundColor: entry.color }} aria-hidden="true" />
                {entry.name}
                {order === 'elixir' && <span className="troop-elixir">{entry.elixir} elixir</span>}
              </span>
            </label>
          ))}
        </div>
        {visibleTroops.length === 0 && (
          <p className="troop-empty" aria-live="polite">
            {availableTroops.length === 0
              ? 'No ' + variantLabels[variant].toLowerCase() + ' troops yet.'
              : 'No matching troops.'}
          </p>
        )}
      </section>
      <button
        className="target workbench"
        type="button"
        disabled={!sprite}
        onClick={hit}
        aria-label={sprite ? 'Hit ' + troop.name : 'No troop selected'}
      >
        <span className={'arena-combo' + (combo ? strength : '')} aria-hidden="true">
          <span className="combo-label">Combo</span>
          <strong key={reaction.count} className={combo ? 'combo-pop' : undefined}>{combo ? combo + '×' : '—'}</strong>
          <span className="combo-track">
            {combo > 0 && <span key={reaction.count} className="combo-fill" style={{ animationDuration: comboWindow + 'ms' }} />}
          </span>
        </span>
        <span key={reaction.count} className={'target-art' + strength + (reaction.count ? ' impact-punchy' : '') + (reaction.showHit ? ' show-hit-frame' : '')} aria-hidden="true">
          {sprite && (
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
