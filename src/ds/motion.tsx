import { animate, useMotionValue, useMotionValueEvent, useReducedMotion, motion } from 'motion/react'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

// Motion tokens. Every animation of the app takes its curve and time from here.
export const EASE = {
  out: [0.22, 1, 0.36, 1] as const,     // something appears or fills
  inOut: [0.65, 0, 0.35, 1] as const,   // something moves from one place to another
}
export const TIME = { fade: 120, press: 100, release: 180, card: 280, screen: 260, screenOut: 160, step: 320, bar: 700, ring: 900 }

type Settings = { slow: number; reduced?: boolean }
const Ctx = createContext<Settings>({ slow: 1 })

// slow: 2 plays everything twice as slowly. reduced: overrides the system setting. Both are for demos and stories.
export function MotionSettings({ slow, reduced, children }: Settings & { children: ReactNode }) {
  return <Ctx.Provider value={{ slow, reduced }}>{children}</Ctx.Provider>
}

export function useMotionTokens() {
  const system = useReducedMotion()
  const { slow, reduced } = useContext(Ctx)
  const s = (ms: number) => (ms * slow) / 1000
  return {
    reduced: reduced ?? !!system,
    s,
    out: (ms: number, delay = 0) => ({ duration: s(ms), delay: s(delay), ease: EASE.out }),
    inOut: (ms: number, delay = 0) => ({ duration: s(ms), delay: s(delay), ease: EASE.inOut }),
    spring: { type: 'spring' as const, stiffness: 420 / (slow * slow), damping: 34 / slow },
  }
}

// A number that runs from 0 to `to`. With reduced motion it is `to` from the start.
export function useCount(to: number, ms: number, delay = 0) {
  const m = useMotionTokens()
  const value = useMotionValue(m.reduced ? to : 0)
  const [now, setNow] = useState(value.get())
  useMotionValueEvent(value, 'change', setNow)
  useEffect(() => {
    if (m.reduced) { value.set(to); setNow(to); return }
    const run = animate(value, to, m.out(ms, delay))
    return () => run.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, m.reduced])
  return now
}

// Content that rises into place. index: position in a list; after the sixth item the delay stops growing.
export function Appear({ index = 0, step = 40, y = 12, ms = TIME.card, delay = 0, className, children }: { index?: number; step?: number; y?: number; ms?: number; delay?: number; className?: string; children: ReactNode }) {
  const m = useMotionTokens()
  return (
    <motion.div className={className} initial={{ opacity: 0, y: m.reduced ? 0 : y }} animate={{ opacity: 1, y: 0 }}
      transition={m.reduced ? { duration: m.s(TIME.fade) } : m.out(ms, delay + Math.min(index, 5) * step)}>
      {children}
    </motion.div>
  )
}

// A card gives a little under the finger.
export function usePress() {
  const m = useMotionTokens()
  return m.reduced ? {} : { whileTap: { scale: 0.98, transition: m.out(TIME.press) }, transition: m.out(TIME.release) }
}

// Check mark or cross that draws itself.
export function DrawnMark({ kind, size, stroke, color, ms = 220, delay = 0 }: { kind: 'check' | 'cross'; size: number; stroke: number; color: string; ms?: number; delay?: number }) {
  const m = useMotionTokens()
  const lines = kind === 'check' ? ['M5 12.5l4.5 4.5L19 7.5'] : ['M6 6l12 12', 'M18 6L6 18']
  const each = ms / lines.length
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block', flex: 'none' }}>
      {lines.map((d, i) => (
        <motion.path key={d} d={d} initial={m.reduced ? { opacity: 0 } : { pathLength: 0, opacity: 0 }} animate={m.reduced ? { opacity: 1 } : { pathLength: 1, opacity: 1 }}
          transition={m.reduced ? { duration: m.s(TIME.fade) } : { pathLength: m.out(each, delay + i * each), opacity: { duration: 0.001, delay: m.s(delay + i * each) } }} />
      ))}
    </svg>
  )
}
