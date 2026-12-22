import { useEffect, useState, type MouseEvent } from 'react'
import { Notice, ScreenSwitch, type Direction } from '../ds'
import { isSheet } from './flows'
import { entry, idOf, type Generated } from './registry'

const W = 390
const H = 844

// Fits the 390 × 844 screen into the window: framed on a desktop, edge to edge on a phone.
function useScale() {
  const get = () => {
    const small = innerWidth < 768
    if (small) return { small, scale: innerWidth / W, height: innerHeight / (innerWidth / W) }
    return { small, scale: Math.min(1, (innerHeight - 112) / (H + 24)), height: H }
  }
  const [s, setS] = useState(get)
  useEffect(() => {
    const on = () => setS(get())
    addEventListener('resize', on)
    return () => removeEventListener('resize', on)
  }, [])
  return s
}

// A screen drawn on the canvas. rise: subject tiles come in one after another.
function Drawn({ screen, height, rise }: { screen: Generated; height: number; rise: boolean }) {
  const { meta, Body, Top, Bottom } = screen
  const [tiles] = useState(rise)
  return (
    <div className={'drawn' + (tiles ? ' rise' : '')} style={{ background: meta.background }}>
      <div className="scroll">
        <div className="canvas" style={{ height: Math.max(meta.height, height) }}><Body /></div>
      </div>
      <div className="top-layer" style={meta.height > height ? { background: meta.background, height: meta.header } : undefined}><Top /></div>
      <div className="bottom" style={{ height: meta.height }}><Bottom /></div>
    </div>
  )
}

type Props = { name: string; from?: string; direction: Direction; onGo: (target: string) => void }

export default function Phone({ name, from, direction, onGo }: Props) {
  const { small, scale, height } = useScale()
  const [hint, setHint] = useState(false)
  const e = entry(name)!

  const click = (ev: MouseEvent) => {
    const target = ev.target as HTMLElement
    const el = target.closest<HTMLElement>('[data-go]')
    if (el) {
      ev.preventDefault()
      onGo(el.dataset.go!)
    } else if (!target.closest('button, a, input, label')) {
      setHint(true)
      setTimeout(() => setHint(false), 700)
    }
  }

  const frame = { width: W, height, transform: `scale(${scale})` }
  return (
    <div className={'phone' + (small ? ' bare' : '')} style={{ width: W * scale, height: height * scale }}>
      <div className={'screen' + (hint ? ' hint' : '')} style={frame} onClick={click}>
        <ScreenSwitch id={idOf(name, from)} direction={direction} still={!isSheet(name) && !(from && isSheet(from))}
          notice={name === 'BuyOpen' && <Notice title="Payment received" text="All 6 subjects are open" />}>
          {e.kind === 'react' ? e.screen.render({ go: onGo, from }) : <Drawn screen={e.screen} height={height} rise={direction !== -1} />}
        </ScreenSwitch>
      </div>
    </div>
  )
}
