import { AnimatePresence } from 'motion/react'
import { useEffect, useState, type MouseEvent } from 'react'
import { Notice, ScreenSwitch, Sheet, type Direction } from '../ds'
import { entry, idOf, sheetOf, type Generated } from './registry'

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

type Props = { name: string; history: string[]; direction: Direction; onGo: (target: string) => void }

export default function Phone({ name, history, direction, onGo }: Props) {
  const { small, scale, height } = useScale()
  const [hint, setHint] = useState(false)
  const sheet = sheetOf(name)
  const base = sheet ? history.at(-1) ?? sheet.under : name // the screen under a sheet stays as it was
  const from = history.at(sheet ? -2 : -1)
  const e = entry(base)!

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
        <div className="h-full" inert={!!sheet}>
        <ScreenSwitch id={idOf(base)} direction={direction}
          notice={base === 'BuyOpen' && <Notice title="Payment received" text="All 6 subjects are open" />}>
          {e.kind === 'react' ? e.screen.render({ go: onGo, from, returning: direction === -1 }) : <Drawn screen={e.screen} height={height} rise={direction !== -1} />}
        </ScreenSwitch>
        </div>
        <AnimatePresence initial={false}>
          {sheet && <Sheet key={name} label={sheet.label} onClose={() => onGo('@back')}>{sheet.render({ go: onGo })}</Sheet>}
        </AnimatePresence>
      </div>
    </div>
  )
}
