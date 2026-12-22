import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { Icon } from './Icon'
import { usePress } from './motion'

// Round mark of a single choice.
export function Radio({ on }: { on: boolean }) {
  return on
    ? <span className="grid size-[24px] flex-none place-items-center rounded-full bg-teal"><Icon name="check" size={16} stroke={3.2} color="var(--color-on-teal)" /></span>
    : <span className="size-[24px] flex-none rounded-full border-2 border-radio" />
}

type CardProps = { title: string; hint?: string; on: boolean; onSelect: () => void }

// One answer of a step: stage, grade or track.
export function OptionCard({ title, hint, on, onSelect }: CardProps) {
  return (
    <motion.button {...usePress()} role="radio" aria-checked={on} onClick={onSelect}
      className={`flex w-full items-center gap-[12px] rounded-card border ps-[19px] pe-[21px] text-right ${hint ? 'h-[76px]' : 'h-[60px]'}
        ${on ? 'border-teal bg-teal-deep shadow-[inset_0_0_0_1px_var(--color-teal)]' : 'border-line bg-surface'}`}>
      <span className="flex flex-1 flex-col gap-[4.5px]">
        <bdi className="t-item text-ink">{title}</bdi>
        {hint && <bdi className={`t-caption ${on ? 'text-soft' : 'text-muted'}`}>{hint}</bdi>}
      </span>
      <Radio on={on} />
    </motion.button>
  )
}

type CheckProps = { on: boolean; onChange: (v: boolean) => void; children: ReactNode }

// Consent and other yes or no choices.
export function Checkbox({ on, onChange, children }: CheckProps) {
  return (
    <label className="flex cursor-pointer items-center gap-[10px]">
      <input type="checkbox" className="sr-only" checked={on} onChange={(e) => onChange(e.target.checked)} />
      {on
        ? <span className="grid size-[22px] flex-none place-items-center rounded-[7px] bg-teal"><Icon name="check" size={14} stroke={3.2} color="var(--color-on-teal)" /></span>
        : <span className="size-[22px] flex-none rounded-[7px] border-2 border-radio" />}
      <bdi className="text-[11.8px] leading-[15px] text-ink">{children}</bdi>
    </label>
  )
}
