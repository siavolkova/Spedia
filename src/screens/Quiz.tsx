import { AnimatePresence, motion } from 'motion/react'
import { StatusBar, AnswerNote, AnswerOption, Appear, Button, Icon, QuizBar, Screen, useMotionTokens, type AnswerState } from '../ds'
import type { ScreenProps } from './types'

export type QuestionStage = 'open' | 'picked' | 'checked'
type Props = ScreenProps & { n: 3 | 5; stage: QuestionStage; leaving?: boolean }

const ASK = {
  3: {
    lines: ['Which law says that every action has', 'an equal and opposite reaction?'],
    answers: ['First law of motion', 'Second law of motion', 'Third law of motion', 'Law of gravitation'],
    pick: 1, right: 2, title: 'Not quite', note: ['When one body pushes another, it is pushed', 'back just as hard. That is the third law.'],
    time: { open: '7:20', picked: '7:14', checked: '7:02' }, go: { picked: 'Q', checked: 'QWrong', next: 'QLast', skip: 'QLast' }, next: 'Next question',
  },
  5: {
    lines: ['What is the unit of force?'],
    answers: ['Joule', 'Newton', 'Watt', 'Pascal'],
    pick: 1, right: 1, title: 'Correct, +10 pts', note: ['One newton gives a mass of 1 kg', 'an acceleration of 1 m/s².'],
    time: { open: '4:06', picked: '4:06', checked: '4:06' }, go: { picked: 'QLastPicked', checked: 'QRight', next: 'Score', skip: 'Score' }, next: 'See the result',
  },
} as const

// One question from the first look to the explanation. The screen stays in place, only the answers move.
// The path is fixed, as on the canvas: question 3 goes wrong, question 5 goes right.
export function Question({ go, from, n, stage, leaving = false }: Props) {
  const m = useMotionTokens()
  const q = ASK[n]
  const wrong = q.pick !== q.right
  const checked = stage === 'checked'
  const state = (i: number): AnswerState => {
    if (stage === 'open') return 'idle'
    if (stage === 'picked') return i === q.pick ? 'selected' : 'idle'
    return i === q.right ? 'right' : i === q.pick ? 'wrong' : 'idle'
  }
  const footer = checked
    ? <Button onClick={() => go(q.go.next)}>{q.next}</Button>
    : (
      <div className="flex gap-[10px]">
        <Button disabled={stage === 'open'} onClick={() => go(q.go.checked)}>Check answer</Button>
        <Button variant="secondary" className="!w-[96px] flex-none" onClick={() => go(q.go.skip)}>Skip</Button>
      </div>
    )
  return (
    <div className="relative h-full">
      <Screen bar header={<QuizBar title="Newton's Laws quiz" time={q.time[stage]} onClose={() => go('Exit')} />} footer={footer} className="pb-[20px]">
        <p className="m-0 mt-[14px] t-caption text-muted"><bdi>Question {n} of 5</bdi></p>
        <div className="mt-[9px] flex gap-[6px]" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((i) => <span key={i} className={`h-[5px] flex-1 rounded-[3px] ${i <= n ? 'bg-teal' : 'bg-line'}`} />)}
        </div>
        <h1 className="m-0 mt-[17px] rounded-card bg-sunk py-[18px] ps-[18px] t-heading">{q.lines.map((l) => <bdi key={l} className="block leading-[26px] whitespace-nowrap">{l}</bdi>)}</h1>
        <div role="radiogroup" className="mt-[12px] flex flex-col gap-[10px]">
          {q.answers.map((a, i) => (
            <AnswerOption key={a} letter={'ABCD'[i]} text={a} state={state(i)} delay={checked && wrong && i === q.right ? 240 : 0}
              disabled={stage !== 'open' || i !== q.pick} onSelect={() => go(q.go.picked)} />
          ))}
        </div>
        {checked && (
          <>
            <div className="mt-[12px]"><AnswerNote right={!wrong} title={q.title} delay={wrong ? 420 : 240}>{q.note.map((l) => <span key={l} className="block whitespace-nowrap">{l}</span>)}</AnswerNote></div>
            {wrong && (
              <Appear delay={480} className="relative mt-[12px] h-[184px] rounded-card bg-[#0C3A3B]">
                <span className="absolute left-[147px] top-[50px] grid size-[56px] place-items-center rounded-full bg-white text-[#0C3A3B]"><Icon name="play" size={21} stroke={1.6} /></span>
                <bdi className="absolute right-[16px] top-[130.5px] t-lead font-semibold">Video explanation</bdi>
                <bdi className="absolute right-[16px] top-[154px] text-[12.6px] leading-[16px] text-[#B5D0D0]">Newton's third law</bdi>
                <bdi className="absolute left-[16px] top-[138px] grid h-[26px] w-[50px] place-items-center rounded-[8px] bg-[rgba(10,20,24,0.6)] text-[12.5px] leading-[16px] font-semibold">2:45</bdi>
              </Appear>
            )}
          </>
        )}
      </Screen>
      <AnimatePresence initial={false}>
        {leaving && (
          <motion.div key="leave" dir="rtl" className="absolute inset-0 overflow-hidden font-sans text-ink" exit={{ opacity: 1 }}>
            <motion.div className="absolute inset-0 bg-[rgba(10,14,18,0.72)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={m.out(m.reduced ? m.time.fade : m.time.row)} />
            <div className="absolute inset-x-0 top-0"><StatusBar /></div>
            <motion.div role="dialog" aria-label="Leave the quiz?" className="absolute inset-x-0 bottom-0 h-[292px] rounded-t-[24px] bg-surface px-[20px]"
              initial={m.reduced ? { opacity: 0 } : { y: '100%' }} animate={m.reduced ? { opacity: 1 } : { y: 0 }} exit={m.reduced ? { opacity: 0 } : { y: '100%' }} transition={m.out(m.reduced ? m.time.fade : m.time.sheet)}>
              <span className="mx-auto mt-[10px] block h-[4px] w-[40px] rounded-[2px] bg-[#4F6470]" />
              <bdi className="mt-[16.5px] block text-[21px] leading-[27px] font-bold">Leave the quiz?</bdi>
              <p className="m-0 mt-[8px] text-[14.5px] leading-[22px] text-soft"><bdi className="block">Your 2 answers will not be saved,</bdi><bdi className="block">next time you start from question 1.</bdi></p>
              <Button className="mt-[17px]" onClick={() => go(from?.startsWith('Q') ? '@back' : 'Q')}>Keep going</Button>
              <button onClick={() => go('Player')} className="mx-auto mt-[12px] block p-[12px] t-body font-semibold text-red"><bdi>Leave</bdi></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
