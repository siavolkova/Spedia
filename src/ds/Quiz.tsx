import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Icon } from './Icon'
import { Appear, DrawnMark, useCount, useMotionTokens } from './motion'

// Top of a quiz: time left on the right, close on the left.
export function QuizBar({ title, time, onClose }: { title: string; time?: string; onClose?: () => void }) {
  return (
    <div className="relative h-[63px] flex-none border-b border-line">
      <bdi className="absolute inset-x-0 top-[19.5px] !text-center t-item">{title}</bdi>
      {time && (
        <span className="absolute right-[20px] top-[13px] flex h-[34px] w-[80px] items-center gap-[5.5px] rounded-full bg-[#3A3426] ps-[9.5px] t-caption font-semibold text-amber">
          <Icon name="clock" size={17} /><bdi>{time}</bdi>
        </span>
      )}
      <button onClick={onClose} aria-label="Close" className="absolute left-[15px] top-[9px] p-[12px]"><Icon name="close" size={18} /></button>
    </div>
  )
}

const R = 62

// Result of a quiz: the ring fills and the number counts along with it. Green from 60%, amber below.
export function ResultRing({ value, total }: { value: number; total: number }) {
  const m = useMotionTokens()
  const now = useCount(value, m.time.ring, 150)
  const len = 2 * Math.PI * R
  const part = now / total
  return (
    <div className="relative size-[140px]" role="img" aria-label={`${value} of ${total} correct`}>
      <svg viewBox="0 0 140 140" width="140" height="140" className="block" aria-hidden="true">
        <circle cx="70" cy="70" r={R} fill="none" stroke="var(--color-line)" strokeWidth="10" />
        {/* starts at the top and runs right to left */}
        <circle cx="70" cy="70" r={R} fill="none" stroke={value / total >= 0.6 ? 'var(--color-green)' : 'var(--color-amber)'} strokeWidth="10" strokeLinecap="round"
          strokeDasharray={`${len * part} ${len}`} opacity={part > 0.002 ? 1 : 0} transform="translate(140 0) scale(-1 1) rotate(-90 70 70)" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center pt-[45px]" aria-hidden="true">
        <bdi className="text-[25px] leading-[32px] font-bold tabular-nums">{Math.round(now)} of {total}</bdi>
        <bdi className="mt-[2px] t-caption text-muted">correct</bdi>
      </div>
    </div>
  )
}

function Stat({ value, label, teal }: { value: string; label: string; teal?: boolean }) {
  return (
    <div className="flex h-[66px] flex-1 flex-col items-center rounded-field border border-line bg-surface pt-[12.5px]">
      <bdi className={`text-[16.5px] leading-[21px] font-bold ${teal ? 'text-teal' : ''}`}>{value}</bdi>
      <bdi className="mt-[4.5px] text-[12.5px] leading-[16px] text-muted">{label}</bdi>
    </div>
  )
}

type SummaryProps = { value: number; total: number; title: string; sub: string; time: string; points: string }

// Top of the result screen: the ring first, then the words and the numbers one after another.
export function ResultSummary({ value, total, title, sub, time, points }: SummaryProps) {
  const m = useMotionTokens()
  const at = 150 + m.time.ring - 250
  return (
    <div className="flex flex-col items-center">
      <ResultRing value={value} total={total} />
      <Appear time="text" delay={at} y={8} className="mt-[16.5px]"><bdi className="block !text-center text-[21px] leading-[27px] font-bold">{title}</bdi></Appear>
      <Appear time="text" delay={at + 60} y={8} className="mt-[6px]"><bdi className="block !text-center t-label text-muted">{sub}</bdi></Appear>
      <div className="mt-[15.5px] flex w-full gap-[10px]">
        <Appear time="text" delay={at + 120} y={8} className="flex flex-1"><Stat value={time} label="Time" /></Appear>
        <Appear time="text" delay={at + 180} y={8} className="flex flex-1"><Stat value={points} label="Earned" teal /></Appear>
      </div>
    </div>
  )
}

export type AnswerState = 'idle' | 'selected' | 'right' | 'wrong'
const LOOK: Record<AnswerState, { bg: string; line: string; badge: string; w: number }> = {
  idle: { bg: 'var(--color-surface)', line: 'var(--color-line)', badge: 'var(--color-raised)', w: 1 },
  selected: { bg: 'var(--color-teal-deep)', line: 'var(--color-teal)', badge: 'var(--color-teal)', w: 2 },
  right: { bg: 'var(--color-green-deep)', line: 'var(--color-green)', badge: 'var(--color-green)', w: 2 },
  wrong: { bg: 'var(--color-red-deep)', line: 'var(--color-red)', badge: 'var(--color-red)', w: 2 },
}

// One answer. Right: fills and the check draws. Wrong: a short shake and a cross.
// delay holds the right answer back until the shake of the wrong one is over.
export function AnswerOption({ letter, text, state: next, delay = 0, onSelect, disabled }: { letter: string; text: string; state: AnswerState; delay?: number; onSelect?: () => void; disabled?: boolean }) {
  const m = useMotionTokens()
  const [state, setState] = useState(next)
  useEffect(() => {
    const t = setTimeout(() => setState(next), m.s(delay) * 1000)
    return () => clearTimeout(t)
  }, [next]) // eslint-disable-line react-hooks/exhaustive-deps
  const k = LOOK[state]
  const on = state !== 'idle'
  const css = { transitionProperty: 'background-color, box-shadow, color', transitionDuration: `${m.s(m.time.answer)}s`, transitionTimingFunction: 'ease-out' }
  return (
    <motion.button role="radio" aria-checked={on} disabled={disabled} onClick={onSelect}
      animate={{ x: state === 'wrong' && !m.reduced ? [0, -4, 4, -3, 2, 0] : 0 }} transition={{ duration: m.s(m.time.shake), ease: 'easeInOut' }}
      className="flex h-[60px] w-full items-center gap-[14px] rounded-field ps-[15px] pe-[12.5px] text-right disabled:cursor-default"
      style={{ ...css, background: k.bg, boxShadow: `inset 0 0 0 ${k.w}px ${k.line}` }}>
      <span className="grid size-[32px] flex-none place-items-center rounded-full t-label font-semibold" style={{ ...css, background: k.badge, color: on ? 'var(--color-on-teal)' : 'var(--color-ink)' }}>{letter}</span>
      <bdi className={`flex-1 text-[15.5px] leading-[20px] ${on ? 'font-bold' : ''}`}>{text}</bdi>
      {state === 'right' && <DrawnMark kind="check" size={19} stroke={2.6} color="var(--color-green)" delay={80} />}
      {state === 'wrong' && <DrawnMark kind="cross" size={19} stroke={2.6} color="var(--color-red)" delay={60} />}
    </motion.button>
  )
}

// Why the answer is right. Rises from below after the marks.
export function AnswerNote({ right, title, children, delay = 0 }: { right: boolean; title: string; children: ReactNode; delay?: number }) {
  return (
    <Appear y={20} time="note" delay={delay}>
      <div role="status" className={`rounded-card px-[16px] pt-[13.5px] pb-[20px] ${right ? 'bg-green-deep text-[#D3E4DC]' : 'bg-red-deep text-[#E6DADB]'}`}>
        <bdi className={`block t-item ${right ? 'text-green' : 'text-red'}`}>{title}</bdi>
        <bdi className="mt-[7px] block text-[14px] leading-[21px]">{children}</bdi>
      </div>
    </Appear>
  )
}
