import { useCallback, useEffect, useState } from 'react'
import { SCENARIOS, resolve, scenarioOf, stateOf, type State } from './flows'
import { exists } from './registry'
import Phone from './Phone'

const START = 'NewPhone'
const fromHash = () => {
  const name = decodeURIComponent(location.hash.slice(1))
  return exists(name) ? name : START
}

type Nav = { screen: string; state: State; history: string[] }

export default function App() {
  const [nav, setNav] = useState<Nav>(() => {
    const screen = fromHash()
    return { screen, state: stateOf(screen), history: [] }
  })
  const [menu, setMenu] = useState(false)

  const show = (screen: string) => {
    if (location.hash.slice(1) !== screen) history.replaceState(null, '', '#' + screen)
  }

  const go = useCallback((target: string) => {
    setNav((n) => {
      if (target === '@back') {
        const prev = n.history.at(-1)
        if (!prev) return n
        show(prev)
        return { ...n, screen: prev, history: n.history.slice(0, -1) }
      }
      const { screen, state } = resolve(target, n.state)
      if (!exists(screen)) return n
      show(screen)
      return { screen, state, history: [...n.history, n.screen] }
    })
  }, [])

  const jump = (screen: string) => {
    show(screen)
    setNav({ screen, state: stateOf(screen), history: [] })
    setMenu(false)
  }

  useEffect(() => {
    const on = () => {
      const s = fromHash()
      setNav((n) => (s === n.screen ? n : { screen: s, state: stateOf(s), history: [] }))
    }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

  const current = scenarioOf(nav.screen)

  return (
    <div className="app">
      <aside className={'side' + (menu ? ' open' : '')}>
        <div className="brand">
          <div className="name">Spedia</div>
          <div className="sub">Interactive prototype · redesign</div>
        </div>
        <p className="hint">Tap buttons, tabs and cards on the screen. A tap on an empty spot shows what can be tapped.</p>
        <nav>
          {SCENARIOS.map((s) => (
            <section key={s.id} className={current?.id === s.id ? 'cur' : ''}>
              <button className="sc" onClick={() => jump(s.screens[0][0])}>{s.title}</button>
              {current?.id === s.id && (
                <ol>
                  {s.screens.map(([k, label]) => (
                    <li key={k}>
                      <button className={k === nav.screen ? 'on' : ''} onClick={() => jump(k)}>{label}</button>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </nav>
        <div className="foot">
          <button className="restart" onClick={() => jump(START)}>Start over</button>
          <a className="restart" href="storybook/">Design system</a>
          <a className="restart" href="https://volkova.website/spedia.html">Read the case</a>
        </div>
      </aside>
      <main className="stage">
        <button className="menu-btn" aria-label="Scenarios" onClick={() => setMenu((m) => !m)}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
        <Phone name={nav.screen} onGo={go} />
      </main>
      {menu && <div className="scrim" onClick={() => setMenu(false)} />}
    </div>
  )
}
