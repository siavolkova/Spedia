import { AnimatePresence, motion } from 'motion/react'
import { createContext, useRef, type ReactNode } from 'react'
import { StatusBar } from './StatusBar'
import { TIME, useMotionTokens } from './motion'

// The onboarding step shown last, so the next screen knows which progress segment has changed.
export const LastStep = createContext<{ current: number } | null>(null)

// Changes one screen for another. In a right-to-left app "forward" is to the left,
// so the next screen comes from the left and the previous one from the right.
export function ScreenSwitch({ id, direction, children }: { id: string; direction: 1 | -1; children: ReactNode }) {
  const m = useMotionTokens()
  const lastStep = useRef(0)
  const shift = m.reduced ? 0 : 24
  const variants = {
    enter: (d: number) => ({ opacity: 0, x: -d * shift }),
    here: { opacity: 1, x: 0, transition: m.reduced ? { duration: m.s(TIME.fade) } : m.out(TIME.screen) },
    leave: (d: number) => ({ opacity: 0, x: d * shift, transition: m.reduced ? { duration: m.s(TIME.fade) } : m.out(TIME.screenOut) }),
  }
  return (
    <LastStep.Provider value={lastStep}>
    <div className="relative h-full overflow-hidden bg-bg">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div key={id} custom={direction} variants={variants} initial="enter" animate="here" exit="leave" className="absolute inset-0">{children}</motion.div>
      </AnimatePresence>
      {/* the status bar belongs to the phone: it stays still while screens change under it */}
      <div className="pointer-events-none absolute inset-x-0 top-0 bg-bg"><StatusBar /></div>
    </div>
    </LastStep.Provider>
  )
}
