import { motion } from 'motion/react'
import { useContext, useEffect, useState } from 'react'
import { Icon } from './Icon'
import { TIME, useMotionTokens } from './motion'
import { LastStep } from './ScreenSwitch'

type Props = { step: number; of: number; onBack?: () => void }

// Onboarding header: back on the right, "2 of 4" on the left, progress filling from the right.
export function StepHeader({ step, of, onBack }: Props) {
  return (
    <div className="flex-none pt-[12px]">
      <div className="flex h-[18px] items-center justify-between ps-[24px] pe-[40px]">
        <button onClick={onBack} aria-label="Back" className="-m-[12px] p-[12px] text-ink"><Icon name="back" size={18} /></button>
        <bdi className="t-caption text-muted">{step} of {of}</bdi>
      </div>
      <Progress step={step} of={of} className="mx-[20px] mt-[18px]" />
    </div>
  )
}

// Only the segment that changed moves: it fills from the right going forward and empties going back.
export function Progress({ step, of, className = '' }: { step: number; of: number; className?: string }) {
  const m = useMotionTokens()
  const last = useContext(LastStep)
  const [from] = useState(last?.current ?? 0)
  useEffect(() => { if (last) last.current = step }, [last, step])
  return (
    <div className={`flex gap-[8px] ${className}`} role="progressbar" aria-valuenow={step} aria-valuemax={of}>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className="h-[4px] flex-1 overflow-hidden rounded-[2px] bg-line">
          <motion.span className="block h-full rounded-[2px] bg-teal" initial={{ width: i < from ? '100%' : '0%' }} animate={{ width: i < step ? '100%' : '0%' }}
            transition={m.reduced ? { duration: 0 } : m.inOut(TIME.step)} />
        </span>
      ))}
    </div>
  )
}

// Title of a step with a line under it.
export function Title({ children, sub }: { children: string; sub?: string }) {
  return (
    <div className="flex flex-col gap-[6px]">
      <h1 className="m-0 t-title text-ink"><bdi>{children}</bdi></h1>
      {sub && <p className="m-0 t-lead text-muted"><bdi>{sub}</bdi></p>}
    </div>
  )
}
