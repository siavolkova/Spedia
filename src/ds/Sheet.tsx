import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { StatusBar } from './StatusBar'
import { useMotionTokens } from './motion'

// A sheet over the current screen: the screen dims, the sheet comes from the bottom and goes back down.
// The screen under it does not scroll: make it inert while the sheet is open. Put the sheet inside AnimatePresence. A tap outside closes it.
export function Sheet({ label, onClose, children }: { label: string; onClose?: () => void; children: ReactNode }) {
  const m = useMotionTokens()
  const away = m.reduced ? { opacity: 0 } : { y: '100%' }
  return (
    <motion.div className="absolute inset-0 z-[4] touch-none overflow-hidden font-sans text-ink" exit={{ pointerEvents: 'none' }}>
      <motion.div className="absolute inset-0 bg-[rgba(10,14,18,0.72)]" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={m.out(m.reduced ? m.time.fade : m.time.row)} />
      <div className="pointer-events-none absolute inset-x-0 top-0"><StatusBar /></div>
      <motion.div dir="rtl" role="dialog" aria-label={label} className="absolute inset-x-0 bottom-0" initial={away} animate={m.reduced ? { opacity: 1 } : { y: 0 }} exit={away} transition={m.out(m.reduced ? m.time.fade : m.time.sheet)}>
        {children}
      </motion.div>
    </motion.div>
  )
}

// The usual body of a sheet: a grabber, a title and a line under it.
export function SheetBody({ title, gap = 16, className = '', children }: { title: string; gap?: number; className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-t-[24px] bg-surface px-[20px] pt-[10px] ${className}`}>
      <span className="mx-auto block h-[4px] w-[40px] rounded-[2px] bg-[#4F6470]" />
      <bdi style={{ marginTop: gap }} className="block text-[21px] leading-[27px] font-bold">{title}</bdi>
      {children}
    </div>
  )
}
