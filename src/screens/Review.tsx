import { Appear, Button, Icon, QuizBar, Screen, Segmented } from '../ds'
import type { ScreenProps } from './types'

export type ReviewTab = 'wrong' | 'correct' | 'all'
const NAME: Record<ReviewTab, string> = { wrong: 'Review', correct: 'ReviewCorrect', all: 'ReviewAll' }

type Item = { n: number; q: string[]; answer: string; right?: string }
const ITEMS: Item[] = [
  { n: 1, q: ["Newton's second law relates", 'force to:'], answer: 'Mass × acceleration' },
  { n: 2, q: ['An object at rest stays at rest unless', 'a force acts on it. Which law is it?'], answer: 'First law of motion' },
  { n: 3, q: ['Which law says that every action has', 'an equal and opposite reaction?'], answer: 'Second law of motion', right: 'Third law of motion' },
  { n: 4, q: ['The unit of work is:'], answer: 'Joule' },
  { n: 5, q: ['What is the unit of force?'], answer: 'Newton' },
]

function Answer({ text, label, ok }: { text: string; label: string; ok: boolean }) {
  return (
    <div className={`flex h-[40px] items-center gap-[11.5px] rounded-segment ps-[11.5px] pe-[14px] ${ok ? 'bg-green-deep' : 'bg-red-deep'}`}>
      <Icon name={ok ? 'check' : 'close'} size={17} stroke={2.6} color={ok ? 'var(--color-green)' : 'var(--color-red)'} />
      <bdi className="flex-1 t-label font-semibold">{text}</bdi>
      <bdi className="text-[12.2px] leading-[16px] text-soft">{label}</bdi>
    </div>
  )
}

function Card({ n, q, answer, right }: Item) {
  return (
    <div className="rounded-card border border-line bg-surface px-[15px] pt-[16.5px] pb-[15px]">
      <div className="flex justify-between text-[13px] leading-[17px]">
        <bdi className="text-muted">Question {n}</bdi>
        <bdi className={`font-semibold ${right ? 'text-red' : 'text-green'}`}>{right ? 'Wrong' : 'Correct'}</bdi>
      </div>
      <h2 className="m-0 mt-[10px] text-[15.5px] leading-[23px] font-bold">{q.map((l) => <bdi key={l} className="block whitespace-nowrap">{l}</bdi>)}</h2>
      <div className="mt-[11.5px] flex flex-col gap-[8px]">
        <Answer text={answer} label="Your answer" ok={!right} />
        {right && <Answer text={right} label="Correct answer" ok />}
      </div>
    </div>
  )
}

function Video() {
  return (
    <div className="relative h-[184px] rounded-card bg-[#0C3A3B]">
      <span className="absolute left-[147px] top-[50px] grid size-[56px] place-items-center rounded-full bg-white text-[#0C3A3B]"><Icon name="play" size={21} stroke={1.6} /></span>
      <bdi className="absolute right-[16px] top-[130.5px] t-lead font-semibold">Video explanation</bdi>
      <bdi className="absolute right-[16px] top-[154px] text-[12.6px] leading-[16px] text-[#B5D0D0]">Newton's third law</bdi>
      <bdi className="absolute left-[16px] top-[138px] grid h-[26px] w-[50px] place-items-center rounded-[8px] bg-[rgba(10,20,24,0.6)] text-[12.5px] leading-[16px] font-semibold">2:45</bdi>
    </div>
  )
}

// Answers after the quiz: mistakes first, then the right ones, then everything in order.
export function Review({ go, tab }: ScreenProps & { tab: ReviewTab }) {
  const items = ITEMS.filter((i) => tab === 'all' || (tab === 'wrong') === !!i.right)
  return (
    <Screen bar header={<QuizBar title="Your answers" onClose={() => go('Score')} />} footer={<Button onClick={() => go('Player')}>Next lesson</Button>} className="pb-[20px]">
      <div className="mt-[15px]">
        <Segmented aria-label="Answers" value={tab} onChange={(v) => v !== tab && go(NAME[v])}
          options={[{ value: 'wrong', label: 'Wrong · 1' }, { value: 'correct', label: 'Correct · 4' }, { value: 'all', label: 'All · 5' }]} />
      </div>
      <Appear key={tab} y={0} time="tab" className="mt-[16px] flex flex-col gap-[12px]">
        {items.flatMap((i) => [<Card key={i.n} {...i} />, i.right && <Video key="video" />])}
      </Appear>
    </Screen>
  )
}
