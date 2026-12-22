import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { DrawnMark, useMotionTokens } from './motion'

// Good news over the screen: slides out from under the status bar, stays for three seconds, goes back up.
export function Notice({ title, text }: { title: string; text: string }) {
  const m = useMotionTokens()
  const [on, setOn] = useState(false)
  useEffect(() => {
    const a = setTimeout(() => setOn(true), m.s(400) * 1000)
    const b = setTimeout(() => setOn(false), m.s(3700) * 1000)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const away = m.reduced ? { opacity: 0 } : { y: -84 }
  return (
    <div dir="rtl" role="status" className="pointer-events-none absolute inset-x-[12px] top-[58px] font-sans text-ink">
      <AnimatePresence>
        {on && (
          <motion.div initial={away} animate={m.reduced ? { opacity: 1 } : { y: 0 }} exit={{ ...away, transition: m.reduced ? { duration: m.s(m.time.fade) } : m.inOut(m.time.noticeOut) }}
            transition={m.reduced ? { duration: m.s(m.time.fade) } : m.out(m.time.notice)}
            className="flex h-[64px] items-center gap-[12px] rounded-card border border-green bg-green-deep ps-[14px] shadow-[0_10px_24px_rgba(0,0,0,0.45)]">
            <span className="grid size-[36px] flex-none place-items-center rounded-full bg-green"><DrawnMark kind="check" size={18} stroke={3} color="var(--color-on-teal)" delay={240} /></span>
            <span className="flex flex-col gap-[2.5px]">
              <bdi className="t-body font-semibold">{title}</bdi>
              <bdi className="text-[13.2px] leading-[17px] text-[#CFE6DA]">{text}</bdi>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
