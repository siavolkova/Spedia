import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'
import { Icon, type IconName } from './Icon'
import { Appear, useCount, useMotionTokens } from './motion'

// Top bar of a course: back on the right, the semester on the left, a line under it.
export function CourseBar({ semester, onBack }: { semester: string; onBack?: () => void }) {
  return (
    <div className="flex h-[63px] flex-none items-start justify-between border-b border-line ps-[24px] pe-[20px] pt-[8px]">
      <button onClick={onBack} aria-label="Back" className="-m-[12px] mt-[-1px] p-[12px]"><Icon name="back" size={18} /></button>
      <button className="relative flex h-[40px] w-[150px] items-center rounded-[20px] border border-line bg-surface pe-[18px] t-caption">
        <bdi className="flex-1 text-center">{semester}</bdi><Icon name="down" size={13} className="absolute left-[12.5px]" />
      </button>
    </div>
  )
}

// Subject picture, name and size of the course.
export function CourseHero({ image, title, meta }: { image: string; title: string; meta: string }) {
  return (
    <div className="flex items-center gap-[14px]">
      <span className="grid size-[64px] flex-none place-items-center rounded-field bg-tile shadow-[inset_0_0_0_1px_var(--color-tile-line)]"><img src={image} alt="" className="size-[54px] object-contain drop-shadow-[0_2px_2px_rgba(0,0,0,0.4)]" /></span>
      <div className="flex flex-col gap-[5.5px]">
        <h1 className="m-0 text-[19px] leading-[25px] font-bold"><bdi>{title}</bdi></h1>
        <bdi className="t-caption text-muted">{meta}</bdi>
      </div>
    </div>
  )
}

// Before purchase: the free lesson and a button to watch it.
export function FreeLesson({ title, lesson, onWatch }: { title: string; lesson: string; onWatch?: () => void }) {
  return (
    <div className="flex h-[72px] items-center gap-[12px] rounded-card border border-teal bg-teal-deep ps-[15px] pe-[15px]">
      <div className="flex flex-1 flex-col gap-[5.5px]">
        <bdi className="text-[15.5px] leading-[20px] font-bold">{title}</bdi>
        <bdi className="text-[13.2px] leading-[17px] text-soft">{lesson}</bdi>
      </div>
      <button onClick={onWatch} className="flex h-[36px] w-[96px] flex-none items-center justify-center gap-[6px] rounded-segment bg-teal text-[13.5px] leading-[18px] font-semibold text-on-teal">
        <bdi>Watch</bdi><Icon name="play" size={17} color="var(--color-on-teal)" className="text-ink" />
      </button>
    </div>
  )
}

// After purchase: how much is done and what comes next.
export function CourseProgress({ done, total, next }: { done: number; total: number; next: string }) {
  const m = useMotionTokens()
  const pct = useCount(Math.round((done / total) * 100), m.time.bar, 200)
  return (
    <div className="flex h-[92px] flex-col rounded-card bg-teal-deep px-[16px] pt-[14px]">
      <div className="flex justify-between text-[15px] leading-[20px] font-semibold">
        <bdi>{done} of {total} lessons done</bdi><span className="text-teal">{Math.round(pct)}%</span>
      </div>
      <div className="mt-[8px] h-[5px] rounded-[3px] bg-[#2C5457]"><div className="h-full rounded-[3px] bg-teal" style={{ width: `${pct}%` }} /></div>
      <bdi className="mt-[12.5px] text-[13.2px] leading-[17px] text-soft">{next}</bdi>
    </div>
  )
}

export type LessonState = 'done' | 'current' | 'next' | 'free' | 'locked'
export type Lesson = { title: string; meta: string; state: LessonState }

const MARK: Record<LessonState, ReactNode> = {
  done: <span className="grid size-[32px] place-items-center rounded-full bg-teal-deep"><Icon name="check" size={17} stroke={2.6} color="var(--color-teal)" /></span>,
  current: <span className="grid size-[32px] place-items-center rounded-full bg-teal text-on-teal"><Icon name="play" size={18} stroke={1.6} /></span>,
  free: <span className="grid size-[32px] place-items-center rounded-full bg-teal text-on-teal"><Icon name="play" size={18} stroke={1.6} /></span>,
  next: <span className="grid size-[32px] place-items-center rounded-full border-[1.5px] border-[#4F6470] text-ink"><Icon name="play" size={17} stroke={1.6} /></span>,
  locked: <span className="grid size-[32px] place-items-center rounded-full bg-[#2A3640]"><Icon name="lock" size={17} stroke={1.8} color="var(--color-muted)" /></span>,
}

// Small teal tag at the end of a row: Free, Continue.
export function Tag({ children }: { children: string }) {
  return <span className="flex h-[26px] flex-none items-center rounded-[13px] bg-teal-deep px-[12px] text-[12px] leading-[16px] font-semibold text-teal"><bdi>{children}</bdi></span>
}

// One lesson in an open unit.
export function LessonRow({ lesson, onOpen }: { lesson: Lesson; onOpen?: () => void }) {
  const { title, meta, state } = lesson
  const tag = state === 'free' ? 'Free' : state === 'current' ? 'Continue' : null
  const strong = state === 'free' || state === 'current'
  return (
    <button onClick={state === 'locked' ? undefined : onOpen} disabled={state === 'locked'}
      className="flex h-[58px] w-full items-center gap-[14px] px-[15px] text-right disabled:cursor-default">
      {MARK[state]}
      <span className="flex flex-1 flex-col gap-[3.5px]">
        <bdi className={`t-lead ${strong ? 'font-semibold' : ''} ${state === 'locked' ? 'text-muted' : 'text-ink'}`}>{title}</bdi>
        <bdi className="t-small text-muted">{meta}</bdi>
      </span>
      {tag && <Tag>{tag}</Tag>}
    </button>
  )
}

// Last row of a unit: the test over the whole unit.
export function UnitTest({ locked, onOpen }: { locked: boolean; onOpen?: () => void }) {
  return (
    <button onClick={locked ? undefined : onOpen} disabled={locked} className="flex h-[68px] w-full items-center gap-[14px] ps-[15px] pe-[16px] text-right disabled:cursor-default">
      <span className="grid size-[40px] flex-none place-items-center rounded-segment bg-raised"><Icon name="flag" size={20} stroke={1.8} color={locked ? 'var(--color-muted)' : 'var(--color-teal)'} /></span>
      <span className="flex flex-1 flex-col gap-[4.5px]">
        <bdi className={`t-lead font-semibold ${locked ? 'text-soft' : 'text-ink'}`}>Unit test</bdi>
        <bdi className="text-[12.2px] leading-[16px] text-muted">Full unit review</bdi>
      </span>
      {locked ? <Icon name="lock" size={18} stroke={1.8} color="var(--color-muted)" /> : <Icon name="forward" size={14} color="var(--color-muted)" />}
    </button>
  )
}

export type Unit = { title: string; meta: string; lessons?: Lesson[]; testLocked?: boolean }

function UnitHeader({ n, unit, open, onToggle, line }: { n: number; unit: Unit; open: boolean; onToggle: () => void; line: boolean }) {
  const m = useMotionTokens()
  return (
    <button onClick={onToggle} aria-expanded={open} className={`flex h-[76px] w-full items-center gap-[14px] ps-[15px] pe-[17px] text-right ${line ? 'border-t border-line' : ''}`}>
      <span className="grid size-[40px] flex-none place-items-center rounded-segment bg-raised t-item text-teal">{n}</span>
      <span className="flex flex-1 flex-col gap-[4px]">
        <bdi className="text-[15.8px] leading-[21px] font-bold">{unit.title}</bdi>
        <bdi className="text-[12.8px] leading-[17px] text-muted">{unit.meta}</bdi>
      </span>
      <motion.span initial={false} animate={{ rotate: open ? 180 : 0 }} transition={m.reduced ? { duration: 0 } : m.out(m.time.open)}><Icon name="down" size={16} /></motion.span>
    </button>
  )
}

type UnitsProps = { units: Unit[]; open: number | null; onToggle: (i: number) => void; onLesson?: (l: Lesson) => void; onTest?: () => void }

// The units of a course in one card. A tap on a unit opens its lessons; one unit is open at a time.
export function UnitList({ units, open, onToggle, onLesson, onTest }: UnitsProps) {
  const m = useMotionTokens()
  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface">
      {units.map((u, i) => {
        const isOpen = open === i && !!u.lessons
        return (
          <div key={u.title}>
            <UnitHeader n={i + 1} unit={u} open={isOpen} onToggle={() => onToggle(i)} line={i > 0 && open !== i - 1} />
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div className="overflow-hidden" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={m.reduced ? { duration: 0 } : m.out(m.time.open)}>
                  <div className="rounded-[14px] bg-[#182028]">
                    {u.lessons!.map((l, n) => (
                      <Appear key={l.title} index={n} step={30} y={8} time="row" delay={60} className="relative after:absolute after:inset-x-[15px] after:bottom-0 after:h-px after:bg-line">
                        <LessonRow lesson={l} onOpen={() => onLesson?.(l)} />
                      </Appear>
                    ))}
                    <Appear index={u.lessons!.length} step={30} y={8} time="row" delay={60}><UnitTest locked={!!u.testLocked} onOpen={onTest} /></Appear>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

type ExtraProps = { title: string; meta: string; icon: IconName; tone: 'green' | 'amber' }
const TONE = {
  green: { bg: 'linear-gradient(270deg, #2A6648, #28333B 85%)', line: '#3B7556', icon: '#8FE0B4' },
  amber: { bg: 'linear-gradient(270deg, #6A5C2C, #28333B 85%)', line: '#7A6C3C', icon: '#F2D479' },
}

// Quick summary and short quizzes: the two extras of every course, told apart by colour.
export function ExtraCard({ title, meta, icon, tone }: ExtraProps) {
  const t = TONE[tone]
  return (
    <button className="flex h-[76px] w-full items-center gap-[14px] rounded-card border ps-[15px] pe-[17px] text-right" style={{ background: t.bg, borderColor: t.line }}>
      <span className="grid size-[40px] flex-none place-items-center rounded-segment bg-[rgba(20,28,34,0.45)]"><Icon name={icon} size={22} stroke={1.8} color={t.icon} /></span>
      <span className="flex flex-1 flex-col gap-[4px]">
        <bdi className="text-[15.8px] leading-[21px] font-bold">{title}</bdi>
        <bdi className="text-[12.8px] leading-[17px] text-[#C9D3D6]">{meta}</bdi>
      </span>
      <Icon name="down" size={16} />
    </button>
  )
}

// Price and the button to buy, at the bottom of a course before purchase.
export function BuyBar({ price, what, action, onBuy }: { price: string; what: string; action: string; onBuy?: () => void }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col gap-[4px] pt-[2px]">
        <bdi className="text-[20px] leading-[26px] font-bold">{price}</bdi>
        <bdi className="text-[12.5px] leading-[16px] text-muted">{what}</bdi>
      </div>
      <button onClick={onBuy} className="h-[52px] w-[170px] rounded-button bg-teal t-item text-on-teal"><bdi>{action}</bdi></button>
    </div>
  )
}
