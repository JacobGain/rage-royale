import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/archivo-black/latin-400.css'
import { Rival } from './Rival'
import { Studio } from './Studio'
import './style.css'

const modes = [
  {
    id: 'hit-a-troop',
    previousId: 'tap-a-rival',
    title: 'Hit a Troop',
    description: 'Chain quick hits with taps or keys.',
    icon: 'target',
  },
  {
    id: '3-crown-simulator',
    previousId: 'three-crown-studio',
    title: '3 Crown Simulator',
    description: 'Put a rival’s name on a fictional 3–0 victory card.',
    icon: 'crown',
  },
] as const

function currentMode() {
  const fragment = location.hash.slice(1)
  return modes.find((mode) => fragment === mode.id || fragment === mode.previousId)
}

function App() {
  const [mode, setMode] = useState(currentMode)
  const [rivalName, setRivalName] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const previousMode = useRef(mode)

  useEffect(() => {
    const navigate = () => setMode(currentMode())
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useLayoutEffect(() => {
    document.title = mode ? mode.title + ' · Rage Royale' : 'Rage Royale'
    if (previousMode.current !== mode) {
      previousMode.current = mode
      window.scrollTo(0, 0)
      heading.current?.focus({ preventScroll: true })
    }
  }, [mode])

  if (mode) {
    return (
      <main className="shell mode-screen">
        <header className="mode-header">
          <h1 ref={heading} tabIndex={-1}>{mode.title}</h1>
          <a className="home-link bevel" href="#home">
            <span className="door" aria-hidden="true" />
            Home
          </a>
        </header>
        {mode.id === 'hit-a-troop' ? <Rival /> : <Studio input={rivalName} setInput={setRivalName} />}
      </main>
    )
  }

  return (
    <main className="shell">
      <header className="masthead">
        <h1 className="wordmark" ref={heading} tabIndex={-1}>
          <span>Rage</span> <span>Royale</span>
        </h1>
      </header>
      <nav className="mode-grid" aria-label="Game modes">
        {modes.map((entry) => (
          <a className="mode-card" key={entry.id} href={'#' + entry.id}>
            <div className="mode-art" aria-hidden="true">
              <span className={'mode-emblem emblem-' + entry.icon} />
            </div>
            <div className="mode-copy">
              <h2>{entry.title}</h2>
              <p>{entry.description}</p>
              <span className="card-arrow bevel" aria-hidden="true"><i /></span>
            </div>
          </a>
        ))}
      </nav>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>,
)
