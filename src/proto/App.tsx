import { useCallback, useEffect, useState } from 'react'
import { SCENARIOS, menuName, resolve, scenarioOf, stateOf, step, type State } from './flows'
import { exists, idOf, sheetOf } from './registry'
import Phone from './Phone'

const START = 'NewPhone'
const fromHash = () => {
  const name = decodeURIComponent(location.hash.slice(1))
  return exists(name) ? name : START
}

type Nav = { screen: string; state: State; history: string[]; direction: 1 | -1 | 0 }

export default function App() {
  const [nav, setNav] = useState<Nav>(() => {
    const screen = fromHash()
    return { screen, state: stateOf(screen), history: [], direction: 0 }
  })
  const [menu, setMenu] = useState(false)

  const show = (screen: string) => {
    if (location.hash.slice(1) !== screen) history.replaceState(null, '', '#' + screen)
  }

  const go = useCallback((to: string) => {
    setNav((n) => {
      const fresh = to.startsWith('+') // opens on top, even if the same screen is already in the stack
      let target = fresh ? to.slice(1) : to
      if (target === '@up') target = /^Score/.test(n.history.at(-1) ?? '') ? '@back' : '@course'
      if (target === '@back') {
        const prev = n.history.at(-1)
        const under = sheetOf(n.screen)?.under
        if (!prev && !under) return n
        const screen = prev ?? under!
        show(screen)
        return { ...n, screen, history: n.history.slice(0, -1), direction: under ? 0 : -1 }
      }
      const { screen, state } = resolve(target, n.state)
      if (!exists(screen)) return n
      if (screen === n.screen) return { ...n, state }
      if (sheetOf(screen)) { // opens over the current screen
        show(screen)
        return { screen, state, history: [...n.history, n.screen], direction: 0 }
      }
      if (fresh) {
        show(screen)
        return { screen, state, history: [...n.history, n.screen], direction: 1 }
      }
      // from a sheet we leave the screen under it
      const sheet = sheetOf(n.screen)
      const [stack, from] = sheet ? [n.history.slice(0, -1), n.history.at(-1) ?? sheet.under] : [n.history, n.screen]
      const next = step(stack, from, screen, (a, b) => idOf(a) === idOf(b))
      show(next.screen)
      return { ...next, state }
    })
  }, [])

  const jump = (screen: string) => {
    show(screen)
    setNav({ screen, state: stateOf(screen), history: [], direction: 0 })
    setMenu(false)
  }

  useEffect(() => {
    const on = () => {
      const s = fromHash()
      setNav((n) => (s === n.screen ? n : { screen: s, state: stateOf(s), history: [], direction: 0 }))
    }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])

  const current = scenarioOf(nav.screen)

  return (
    <div className="app">
      <header className="top">
        <a className="home" href="https://volkova.website/">Anastasia Volkova</a>
        <nav>
          <a className="pill" href="https://github.com/siavolkova/Spedia" target="_blank" rel="noopener">GitHub</a>
          <a className="pill" href="storybook/" target="_blank" rel="noopener">Storybook</a>
          <a className="pill pri" href="https://volkova.website/spedia.html">Case study</a>
        </nav>
      </header>
      <div className="layout">
        <aside className={'guide' + (menu ? ' open' : '')}>
          <div className="brand"><img src="img/logo.webp" alt="Spedia" /></div>
          <h1>A learning app.<br /><span>Clear next steps.</span></h1>
          <p className="lead">Interactive prototype of a learning app for school students in Kuwait. Walk the student’s path from sign-up to the first quiz.</p>
          <ol className="steps">
            {SCENARIOS.map((s, i) => {
              const on = current?.id === s.id
              return (
                <li key={s.id} className={on ? 'on' : ''}>
                  <button className="sc" onClick={() => jump(s.screens[0][0])}><span className="n">{i + 1}</span>{s.title}</button>
                  {on && (
                    <ul>
                      {s.screens.map(([k, label]) => (
                        <li key={k}><button className={k === menuName(nav.screen) ? 'cur' : ''} onClick={() => jump(k)}>{label}</button></li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ol>
          <button className="restart" onClick={() => jump(START)}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
            Start over
          </button>
          <p className="note">Demo data only. Nothing you enter leaves the browser.</p>
        </aside>
        <main className="stage">
          <button className="menu-btn" aria-label="Scenarios" onClick={() => setMenu((m) => !m)}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
          <Phone name={nav.screen} history={nav.history} direction={nav.direction} onGo={go} />
        </main>
      </div>
      {menu && <div className="scrim" onClick={() => setMenu(false)} />}
    </div>
  )
}
