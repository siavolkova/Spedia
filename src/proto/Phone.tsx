import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { entry } from './registry'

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

export default function Phone({ name, onGo }: { name: string; onGo: (target: string) => void }) {
  const { small, scale, height } = useScale()
  const scroller = useRef<HTMLDivElement>(null)
  const [hint, setHint] = useState(false)
  const e = entry(name)!

  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0
  }, [name])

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
      {e.kind === 'react' ? (
        <div className={'screen' + (hint ? ' hint' : '')} style={frame} onClick={click} key={name}>
          <e.Component go={onGo} />
        </div>
      ) : (
        <div className={'screen' + (hint ? ' hint' : '')} style={{ ...frame, background: e.screen.meta.background }} onClick={click}>
          <div className="scroll" ref={scroller} key={name}>
            <div className="canvas" style={{ height: Math.max(e.screen.meta.height, height) }}>
              <e.screen.Body />
            </div>
          </div>
          <div className="top-layer" style={e.screen.meta.height > height ? { background: e.screen.meta.background, height: e.screen.meta.header } : undefined}>
            <e.screen.Top />
          </div>
          <div className="bottom" style={{ height: e.screen.meta.height }}>
            <e.screen.Bottom />
          </div>
        </div>
      )}
    </div>
  )
}
