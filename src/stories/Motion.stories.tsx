import type { Meta, StoryObj } from '@storybook/react-vite'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  AnswerNote, AnswerOption, Appear, Button, CourseProgress, EASE, MotionSettings, Notice, OptionCard, ResultSummary, ScreenSwitch, Segmented,
  Sheet, SheetBody, SPRING, StepHeader, SubjectTile, TIME, Title, UnitList, useMotionTokens, type AnswerState, type Direction, type Ease, type Time,
} from '../ds'
import { units } from '../screens/course-data'

// Every story takes the times it uses as controls, named as in TIME (src/ds/motion.tsx).
type Args = Partial<Record<Time, number>> & { ease?: Ease; slow?: number; reduced?: boolean; stiffness?: number; damping?: number }

const ms = (max: number) => ({ control: { type: 'range' as const, min: 0, max, step: 10 }, table: { category: 'Time, ms' } })
const times = (...names: Time[]) => Object.fromEntries(names.map((n) => [n, ms(Math.max(600, TIME[n] * 2))]))
const from = (...names: Time[]) => Object.fromEntries(names.map((n) => [n, TIME[n]])) as Args

const meta = {
  title: 'Motion/Animations',
  tags: ['!autodocs'],
  args: { slow: 1, reduced: false },
  argTypes: {
    ease: { control: 'inline-radio', options: ['out', 'inOut', 'linear'], table: { category: 'Curve' } },
    slow: { name: 'speed', control: { type: 'inline-radio', labels: { 1: 'normal', 2: '×0.5', 4: '×0.25' } }, options: [1, 2, 4], table: { category: 'Preview' } },
    reduced: { name: 'reduced motion', control: 'boolean', table: { category: 'Preview' } },
  },
} satisfies Meta<Args>
export default meta
type S = StoryObj<Args>

// Gives the controls to the components and plays the story again on a change or a tap on Replay.
function Stage({ args, children }: { args: Args; children: ReactNode }) {
  const [run, setRun] = useState(0)
  const { ease, slow, reduced, stiffness = SPRING.stiffness, damping = SPRING.damping, ...time } = args
  return (
    <MotionSettings time={time} ease={ease} slow={slow} reduced={reduced || undefined} spring={{ stiffness, damping }}>
      <div key={run + JSON.stringify(args)}>{children}</div>
      <button dir="ltr" onClick={() => setRun(run + 1)} className="mt-[20px] h-[36px] rounded-full border border-line bg-surface px-[16px] text-[13px] font-semibold text-ink">Replay</button>
    </MotionSettings>
  )
}
const story = (text: string, names: Time[], ease: Ease | undefined, View: () => ReactNode, extra: Partial<S> = {}): S => ({
  args: { ...from(...names), ...(ease && { ease }), ...extra.args },
  argTypes: { ...times(...names), ...(!ease && { ease: { table: { disable: true } } }), ...extra.argTypes },
  parameters: { docs: { description: { story: text } } },
  render: (args) => (
    <div>
      <p dir="ltr" className="m-0 mb-[20px] text-left text-[12px] leading-[18px] text-muted">{text}</p>
      <Stage args={args}><View /></Stage>
    </div>
  ),
})

// Runs steps one after another, slowed down together with the animation.
function useSteps(...steps: [number, () => void][]) {
  const m = useMotionTokens()
  const run = useRef(steps)
  useEffect(() => {
    const ids = run.current.map(([at, f]) => setTimeout(f, m.s(at) * 1000))
    return () => ids.forEach(clearTimeout)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
}

export const QuizResult: S = story('The ring fills right to left and the number counts with it. The words and the numbers follow, 60 ms apart.', ['ring', 'text'], 'out', () => (
  <ResultSummary value={4} total={5} title="Great work" sub="One question to go over" time="5 min 54 s" points="+40 pts" />
))

function Answers({ list, pick, right, title, note }: { list: string[]; pick: number; right: number; title: string; note: string }) {
  const m = useMotionTokens()
  const [stage, setStage] = useState(0)
  useSteps([400, () => setStage(1)], [1000, () => setStage(2)])
  const wrong = pick !== right
  const state = (i: number): AnswerState => (stage === 0 ? 'idle' : stage === 1 ? (i === pick ? 'selected' : 'idle') : i === right ? 'right' : i === pick ? 'wrong' : 'idle')
  return (
    <div className="flex min-h-[290px] flex-col gap-[10px]">
      {list.map((t, i) => <AnswerOption key={t} letter={'ABC'[i]} text={t} state={state(i)} delay={wrong && i === right && stage === 2 ? m.time.shake : 0} disabled />)}
      {stage === 2 && <AnswerNote right={!wrong} title={title} delay={wrong ? m.time.shake + 180 : m.time.shake}>{note}</AnswerNote>}
    </div>
  )
}
export const RightAnswer: S = story('The answer fills, the check draws, the explanation rises from below.', ['answer', 'mark', 'note'], 'out', () => (
  <Answers list={['Joule', 'Newton', 'Watt']} pick={1} right={1} title="Correct, +10 pts" note="One newton gives a mass of 1 kg an acceleration of 1 m/s²." />
))
export const WrongAnswer: S = story('A short shake first. The right answer shows only after it, so the eye goes from the mistake to the solution.', ['answer', 'mark', 'shake', 'note'], 'out', () => (
  <Answers list={['First law of motion', 'Second law of motion', 'Third law of motion']} pick={1} right={2} title="Not quite" note="When one body pushes another, it is pushed back just as hard. That is the third law." />
))

function Screens() {
  const [nav, setNav] = useState<{ at: number; dir: Direction }>({ at: 1, dir: 1 })
  const go = (d: 1 | -1) => setNav((n) => ({ at: Math.min(3, Math.max(1, n.at + d)), dir: d }))
  useSteps([600, () => go(1)])
  const page = [['Choose your stage', 'High school'], ['Choose your grade', 'Grade 11'], ['Choose your track', 'Science']][nav.at - 1]
  return (
    <div className="-mx-[20px] h-[380px] w-[390px]">
      <ScreenSwitch id={String(nav.at)} direction={nav.dir}>
        <div className="flex h-full flex-col bg-bg pt-[54px]">
          <StepHeader step={nav.at} of={4} onBack={() => go(-1)} />
          <div className="flex flex-1 flex-col gap-[20px] px-[20px] pt-[24px]">
            <Title>{page[0]}</Title>
            <OptionCard title={page[1]} on onSelect={() => {}} />
            <Button className="mt-auto mb-[20px]" onClick={() => go(1)}>Continue</Button>
          </div>
        </div>
      </ScreenSwitch>
    </div>
  )
}
export const ScreenChange: S = story('Right to left: forward comes from the left, back from the right. The status bar stays still. Tap Continue and the back chevron.', ['screen', 'screenOut'], 'out', Screens)

export const CourseProgressBar: S = story('The bar grows from the right and the percent counts with it.', ['bar'], 'out', () => <CourseProgress done={6} total={20} next="Next: Newton's Laws, lesson 7" />)

function Steps() {
  const [step, setStep] = useState(1)
  useSteps([700, () => setStep(2)], [1500, () => setStep(3)], [2300, () => setStep(4)], [3300, () => setStep(3)])
  return <div className="-mx-[20px] w-[390px]"><StepHeader step={step} of={4} /></div>
}
export const OnboardingStep: S = story('Only the segment that changed moves. Going back, it empties.', ['step'], 'inOut', Steps)

function Tabs() {
  const [tab, setTab] = useState('lessons')
  useSteps([600, () => setTab('practice')], [1400, () => setTab('materials')])
  return (
    <>
      <Segmented aria-label="Course" value={tab} onChange={setTab} options={[{ value: 'lessons', label: 'Lessons' }, { value: 'practice', label: 'Practice' }, { value: 'materials', label: 'Materials' }]} />
      <Appear key={tab} y={0} time="tab" className="mt-[16px] rounded-card border border-line bg-surface p-[16px] t-lead"><bdi>{{ lessons: 'Units and lessons', practice: 'Quizzes and past papers', materials: 'Notes and solutions' }[tab]}</bdi></Appear>
    </>
  )
}
export const TabSwitch: S = story('The plate slides on a spring, the content fades in. Tap the tabs.', ['tab'], undefined, Tabs, {
  args: { ...SPRING },
  argTypes: { stiffness: { control: { type: 'range', min: 100, max: 900, step: 10 }, table: { category: 'Spring' } }, damping: { control: { type: 'range', min: 8, max: 60, step: 1 }, table: { category: 'Spring' } } },
})

function Units() {
  const [open, setOpen] = useState<number | null>(null)
  useSteps([500, () => setOpen(0)])
  return <UnitList units={units(true)} open={open} onToggle={(i) => setOpen(open === i ? null : i)} />
}
export const UnitOpens: S = story('The height and the chevron move together, lessons come in 30 ms apart. Tap a unit.', ['open', 'row'], 'out', Units)

export const Cards: S = story('Subjects rise one after another, 40 ms apart, up to the sixth. Hold a card: it gives a little under the finger.', ['card', 'press', 'release'], 'out', () => (
  <div className="grid grid-cols-2 gap-[12px]">
    {[['physics', 'Physics'], ['chemistry', 'Chemistry'], ['math', 'Math'], ['biology', 'Biology']].map(([img, t], i) => <Appear key={img} index={i}><SubjectTile image={`img/${img}.webp`} title={t} /></Appear>)}
  </div>
))

export const PaymentNotice: S = story('Slides out from under the status bar over the screen, stays for three seconds and goes back up.', ['notice', 'noticeOut', 'mark'], undefined, () => (
  <div className="-mx-[20px] h-[200px] w-[390px]">
    <ScreenSwitch id="home" direction={0} notice={<Notice title="Payment received" text="All 6 subjects are open" />}><div className="h-full bg-bg" /></ScreenSwitch>
  </div>
))

function SheetView() {
  const [open, setOpen] = useState(false)
  useSteps([400, () => setOpen(true)])
  return (
    <div className="relative -mx-[20px] h-[460px] w-[390px] overflow-hidden bg-bg">
      <div className="px-[20px] pt-[80px]"><Button onClick={() => setOpen(true)}>Start quiz</Button></div>
      <AnimatePresence>
        {open && (
          <Sheet label="Newton's Laws quiz" onClose={() => setOpen(false)}>
            <SheetBody title="Newton's Laws quiz" className="pb-[28px]"><Button className="mt-[24px]" onClick={() => setOpen(false)}>Not now</Button></SheetBody>
          </Sheet>
        )}
      </AnimatePresence>
    </div>
  )
}
export const BottomSheet: S = story('The screen dims, the sheet comes from the bottom and goes back down. Tap outside to close it. Used before the quiz, on leaving it and for the payment link.', ['sheet', 'row'], 'out', SheetView)

// All times and curves in one place.
const USE: Record<Time, string> = {
  press: 'Card pressed', release: 'Card released', fade: 'Everything, with reduced motion', answer: 'Answer fills', mark: 'Check or cross draws', shake: 'Wrong answer', note: 'Explanation',
  tab: 'Content of a tab', row: 'Lesson in an open unit', text: 'Words of the result', card: 'Card appears', screen: 'New screen', screenOut: 'Old screen', open: 'Unit opens', step: 'Onboarding step',
  notice: 'Notice comes', noticeOut: 'Notice leaves', sheet: 'Sheet from the bottom', bar: 'Course progress', ring: 'Quiz result',
}
export const Tokens: S = {
  parameters: { wide: true, controls: { disable: true } },
  render: function Tokens() {
    const [on, setOn] = useState(false)
    return (
      <div dir="ltr" className="flex flex-col gap-[24px] text-left text-[13px]">
        <button onClick={() => setOn(!on)} className="h-[36px] w-fit rounded-full bg-teal px-[16px] font-semibold text-on-teal">Play</button>
        {(['out', 'inOut'] as const).map((e) => (
          <div key={e}>
            <div className="mb-[8px] text-muted"><b className="text-ink">{e}</b> · cubic-bezier({EASE[e].join(', ')}) · {e === 'out' ? 'something appears or fills' : 'something moves from one place to another'}</div>
            <div className="rounded-full bg-sunk p-[4px]"><motion.div className="size-[24px] rounded-full bg-teal" initial={false} animate={{ marginLeft: on ? 728 : 0 }} transition={{ duration: 0.9, ease: EASE[e] }} /></div>
          </div>
        ))}
        <div className="text-muted"><b className="text-ink">spring</b> · stiffness {SPRING.stiffness}, damping {SPRING.damping} · the plate of a segmented control</div>
        <div className="grid grid-cols-[110px_60px_1fr_200px] items-center gap-x-[16px] gap-y-[10px]">
          {(Object.keys(TIME) as Time[]).sort((a, b) => TIME[a] - TIME[b]).map((k) => [
            <b key={k}>{k}</b>, <span key={k + 1} className="text-muted">{TIME[k]} ms</span>,
            <span key={k + 2} className="h-[6px] rounded-full bg-teal" style={{ width: `${TIME[k] / 9}%` }} />, <span key={k + 3} className="text-muted">{USE[k]}</span>,
          ])}
        </div>
      </div>
    )
  },
}
