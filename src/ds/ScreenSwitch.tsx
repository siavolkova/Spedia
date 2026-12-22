import { AnimatePresence, motion } from 'motion/react'
import { createContext, useRef, type ReactNode } from 'react'
import { StatusBar } from './StatusBar'
import { useMotionTokens } from './motion'

// The onboarding step shown last, so the next screen knows which progress segment has changed.
export const LastStep = createContext<{ current: number } | null>(null)

// Changes one screen for another. In a right-to-left app "forward" is to the left,
// so the next screen comes from the left (1) and the previous one from the right (-1).
// 0 fades the new screen in over the old one: tabs of the app and sheets.
export type Direction = 1 | -1 | 0

export function ScreenSwitch({ id, direction, still = true, notice, children }: { id: string; direction: Direction; still?: boolean; notice?: ReactNode; children: ReactNode }) {
  const m = useMotionTokens()
  const lastStep = useRef(0)
  const shift = m.reduced ? 0 : 24
  const variants = {
    enter: (d: number) => ({ opacity: 0, x: -d * shift, zIndex: 1 }),
    here: { opacity: 1, x: 0, zIndex: 1, transition: m.reduced ? { duration: m.s(m.time.fade) } : m.out(m.time.screen) },
    leave: (d: number) => ({
      opacity: d === 0 ? 0.999 : 0, x: d * shift, zIndex: 0, pointerEvents: 'none' as const,
      transition: { ...(m.reduced ? { duration: m.s(m.time.fade) } : m.out(d === 0 ? m.time.screen : m.time.screenOut)), zIndex: { duration: 0 } },
    }),
  }
  return (
    <LastStep.Provider value={lastStep}>
    <div className="relative h-full overflow-hidden bg-bg">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div key={id} custom={direction} variants={variants} initial="enter" animate="here" exit="leave" className="absolute inset-0">{children}</motion.div>
      </AnimatePresence>
      {notice && <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">{notice}</div>}
      {/* the status bar belongs to the phone: it stays still while screens change under it */}
      {still && <div className="pointer-events-none absolute inset-x-0 top-0 z-[3] bg-bg"><StatusBar /></div>}
    </div>
    </LastStep.Provider>
  )
}
