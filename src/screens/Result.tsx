import { Button, Icon, MotionSettings, QuizBar, ResultSummary, Screen } from '../ds'
import type { ScreenProps } from './types'

const GOOD = { value: 4, title: 'Great work', sub: 'One question to go over', time: '5 min 54 s', points: '+40 pts', again: [["Newton's Laws", 'Lesson 7 · third law, from 8:10']] }
const LOW = { value: 2, title: "You're getting there", sub: 'Go over three questions and try again', time: '6 min 12 s', points: '+20 pts', again: [["Newton's Laws", 'Lesson 7 · 12:05'], ['Forces', 'Lesson 5 · 18:45']] }

// Lessons opened from the result. They get a check, so the student sees what is left.
const watched = new Set<string>()

// Result of the quiz and the lessons worth watching again. Back from a lesson leads here,
// so the student can go through all of them. On return the ring is full at once.
export function Result({ go, low, returning }: ScreenProps & { low: boolean }) {
  const { again, ...r } = low ? LOW : GOOD
  const footer = (
    <div className="-mt-[2px] flex flex-col gap-[10px] pb-[0px]">
      <Button onClick={() => go('Review')}>Review answers</Button>
      <Button variant="secondary" onClick={() => { watched.clear(); go('QSkip') }}>Try again</Button>
    </div>
  )
  return (
    <Screen bar header={<QuizBar title="Newton's Laws quiz" onClose={() => go('Player')} />} footer={footer}>
      <div className="mt-[19px]">{returning ? <MotionSettings reduced><ResultSummary total={5} {...r} /></MotionSettings> : <ResultSummary total={5} {...r} />}</div>
      <h2 className="m-0 mt-[19px] t-heading"><bdi>Worth watching again</bdi></h2>
      <div className="mt-[9px] rounded-card border border-line bg-surface">
        {again.map(([title, meta], i) => (
          <button key={title} onClick={() => { watched.add(title); go('+Player') }} className={`relative flex w-full items-center gap-[14px] ps-[15px] pe-[18px] text-right ${i ? 'h-[68px] after:absolute after:inset-x-[15px] after:top-0 after:h-px after:bg-line' : again.length > 1 ? 'h-[67px]' : 'h-[66px]'}`}>
            <span className="grid size-[40px] flex-none place-items-center rounded-segment bg-raised text-teal">{returning && watched.has(title) ? <Icon name="check" size={19} stroke={2.6} /> : <Icon name="play" size={19} stroke={1.6} />}</span>
            <span className="flex flex-1 flex-col gap-[4.5px]"><bdi className="t-lead font-semibold">{title}</bdi><bdi className="text-[12.4px] leading-[16px] text-muted">{meta}</bdi></span>
            <Icon name="forward" size={14} color="var(--color-muted)" />
          </button>
        ))}
      </div>
    </Screen>
  )
}
