import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const W = 390
const H = 844

// Fits the 390 × 844 screen into the window: framed on a desktop, edge to edge on a phone.
function useScale() {
  const get = () => {
    const small = innerWidth < 720
    if (small) return { small, scale: innerWidth / W, height: innerHeight / (innerWidth / W) }
    return { small, scale: Math.min(1, (innerHeight - 64) / (H + 24)), height: H }
  }
  const [s, setS] = useState(get)
  useEffect(() => {
    const on = () => setS(get())
    addEventListener('resize', on)
    return () => removeEventListener('resize', on)
  }, [])
  return s
}

export default function Phone({ name, screen, onGo }) {
  const { small, scale, height } = useScale()
  const scroller = useRef(null)
  const [hint, setHint] = useState(false)
  const { Body, Top, Bottom, meta } = screen
  const tall = meta.height > height

  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0
  }, [name])

  const click = (e) => {
    const el = e.target.closest('[data-go]')
    if (el) {
      e.preventDefault()
      onGo(el.dataset.go)
    } else {
      setHint(true)
      setTimeout(() => setHint(false), 700)
    }
  }

  return (
    <div className={'phone' + (small ? ' bare' : '')} style={{ width: W * scale, height: height * scale }}>
      <div
        className={'screen' + (hint ? ' hint' : '')}
        style={{ width: W, height, transform: `scale(${scale})`, background: meta.background }}
        onClick={click}
      >
        <div className="scroll" ref={scroller} key={name}>
          <div className="canvas" style={{ height: Math.max(meta.height, height) }}>
            <Body />
          </div>
        </div>
        <div className="top" style={tall ? { background: meta.background, height: meta.header } : null}>
          <Top />
        </div>
        <div className="bottom" style={{ height: meta.height }}>
          <Bottom />
        </div>
      </div>
    </div>
  )
}
