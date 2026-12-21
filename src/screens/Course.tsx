import { useState } from 'react'
import { BuyBar, Button, CourseBar, CourseHero, CourseProgress, ExtraCard, FreeLesson, Segmented, Screen, UnitList } from '../ds'
import { units } from './course-data'
import type { ScreenProps } from './types'

type Props = ScreenProps & { paid: boolean; open?: number | null }

// Course page, Lessons tab. Units start closed; a tap opens one.
export function Course({ go, paid, open: start = null }: Props) {
  const [open, setOpen] = useState<number | null>(start)
  const list = units(paid)
  const tab = (v: string) => v !== 'lessons' && go(v === 'practice' ? '@practice' : '@materials')
  const footer = paid
    ? <Button onClick={() => go('Player')}>Continue lesson 7</Button>
    : <BuyBar price="19 KWD" what="Physics, full semester" action="Get Physics" onBuy={() => go('BuyPlan')} />
  return (
    <Screen bar header={<CourseBar semester="First semester" onBack={() => go('@home')} />} footer={footer} className="pb-[20px]">
      <div className="mt-[15px]"><CourseHero image="img/physics.webp" title="Physics Basics" meta="Grade 11 · 20 lessons · 6 hours" /></div>
      <div className="mt-[16px]">
        {paid
          ? <CourseProgress done={6} total={20} next="Next: Newton's Laws, lesson 7" />
          : <FreeLesson title="First lesson is free" lesson="Intro to Motion · 8:20" onWatch={() => go('PlayerEnd')} />}
      </div>
      <div className="mt-[16px]">
        <Segmented aria-label="Course" value="lessons" onChange={tab}
          options={[{ value: 'lessons', label: 'Lessons' }, { value: 'practice', label: 'Practice' }, { value: 'materials', label: 'Materials' }]} />
      </div>
      <div className="mt-[16px]">
        <UnitList units={list} open={open} onToggle={(i) => setOpen(open === i ? null : i)}
          onLesson={(l) => go(l.state === 'free' ? 'PlayerEnd' : 'Player')} onTest={() => go('QStart')} />
      </div>
      <div className="mt-[12px] flex flex-col gap-[12px]">
        <ExtraCard title="Quick summary" meta="6 videos · 52 min" icon="video" tone="green" />
        <ExtraCard title="Short quizzes" meta="4 videos · 35 min" icon="question" tone="amber" />
      </div>
    </Screen>
  )
}
