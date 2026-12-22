import { useState, type FC } from 'react'
import { Appear, BuyBar, Button, CourseBar, CourseHero, CourseProgress, ExtraCard, FreeLesson, Segmented, Screen, UnitList } from '../ds'
import generated from '../generated/index.js'
import { units } from './course-data'
import type { ScreenProps } from './types'

export type CourseTab = 'lessons' | 'practice' | 'materials'
type Props = ScreenProps & { paid: boolean; tab: CourseTab; open?: number | null }

// What is under the Practice and Materials tabs still comes from the canvas.
const DRAWN: Record<string, { meta: { height: number }; Body: FC }> = generated
function Drawn({ name, top }: { name: string; top: number }) {
  const { meta, Body } = DRAWN[name]
  return (
    <div dir="ltr" className="relative -mx-[20px] overflow-hidden" style={{ height: meta.height - 92 - top }}>
      <div className="absolute left-0 w-[390px]" style={{ top: -top, height: meta.height }}><Body /></div>
    </div>
  )
}

// Course page. The header and the tabs stay in place, the content under them changes.
// Units start closed; a tap opens one.
export function Course({ go, paid, tab, open: start = null }: Props) {
  const [open, setOpen] = useState<number | null>(start)
  const [asked, setAsked] = useState(start)
  if (asked !== start) { setAsked(start); setOpen(start) } // opened from the menu
  const list = units(paid)
  const footer = paid
    ? <Button onClick={() => go('Player')}>Continue lesson 7</Button>
    : <BuyBar price="19 KWD" what="Physics, full semester" action="Get Physics" onBuy={() => go('BuyPlan')} />
  return (
    <Screen bar header={<CourseBar semester="First semester" onBack={() => go('@home')} />} footer={footer} className={tab === 'lessons' ? 'pb-[20px]' : ''}>
      <div className="mt-[15px]"><CourseHero image="img/physics.webp" title="Physics Basics" meta="Grade 11 · 20 lessons · 6 hours" /></div>
      <div className="mt-[16px]">
        {paid
          ? <CourseProgress done={6} total={20} next="Next: Newton's Laws, lesson 7" />
          : <FreeLesson title="First lesson is free" lesson="Intro to Motion · 8:20" onWatch={() => go('PlayerEnd')} />}
      </div>
      <div className="mt-[16px]">
        <Segmented aria-label="Course" value={tab} onChange={(v) => v !== tab && go(v === 'lessons' ? '@course' : `@${v}`)}
          options={[{ value: 'lessons', label: 'Lessons' }, { value: 'practice', label: 'Practice' }, { value: 'materials', label: 'Materials' }]} />
      </div>
      <Appear key={tab} y={0} ms={180}>
        {tab === 'lessons' ? (
          <>
            <div className="mt-[16px]">
              <UnitList units={list} open={open} onToggle={(i) => setOpen(open === i ? null : i)}
                onLesson={(l) => go(l.state === 'free' ? 'PlayerEnd' : 'Player')} onTest={() => go('QStart')} />
            </div>
            <div className="mt-[12px] flex flex-col gap-[12px]">
              <ExtraCard title="Quick summary" meta="6 videos · 52 min" icon="video" tone="green" />
              <ExtraCard title="Short quizzes" meta="4 videos · 35 min" icon="question" tone="amber" />
            </div>
          </>
        ) : <Drawn name={tab === 'practice' ? (paid ? 'Papers' : 'Quizzes') : paid ? 'Solutions' : 'Notes'} top={paid ? 368 : 348} />}
      </Appear>
    </Screen>
  )
}
