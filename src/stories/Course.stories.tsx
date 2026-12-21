import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { BuyBar, CourseBar, CourseHero, CourseProgress, ExtraCard, FreeLesson, LessonRow, Tag, UnitList, UnitTest } from '../ds'
import { units } from '../screens/course-data'
import { Note, Stack } from './_helpers'

const meta = {
  title: 'Course/Unit list',
  component: UnitList,
  args: { units: units(true), open: null, onToggle: () => {} },
  argTypes: { units: { control: false }, open: { control: 'inline-radio', options: [null, 0, 1] } },
  parameters: { docs: { description: { component: 'The units of a course in one card. The course opens with every unit closed; a tap on a unit opens its lessons and closes the one that was open. An open unit sits on a darker panel, so it is easy to tell from the rest.' } } },
} satisfies Meta<typeof UnitList>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}

export const Accordion: S = {
  parameters: { docs: { description: { story: 'Tap a unit. Waves & sound has no lessons on the canvas yet, so it does not open.' } } },
  render: function Accordion() {
    const [a, setA] = useState<number | null>(null)
    const [b, setB] = useState<number | null>(0)
    return (
      <Stack>
        <Note used="Before purchase · lesson 1 is free, the rest are locked"><UnitList units={units(false)} open={a} onToggle={(i) => setA(a === i ? null : i)} /></Note>
        <Note used="After purchase · six lessons done, lesson 7 next"><UnitList units={units(true)} open={b} onToggle={(i) => setB(b === i ? null : i)} /></Note>
      </Stack>
    )
  },
}

export const Lessons: S = {
  render: () => (
    <div className="rounded-[14px] bg-[#182028]">
      {([
        ['done', 'Done · after purchase'], ['current', 'Next to watch · Continue'], ['next', 'Not started'], ['free', 'Free before purchase'], ['locked', 'Locked before purchase'],
      ] as const).map(([state, used]) => (
        <Note key={state} used={used}><LessonRow lesson={{ title: "Newton's Laws", meta: 'Lesson 7 · 12:05', state }} /></Note>
      ))}
      <Note used="Unit test, open"><UnitTest locked={false} /></Note>
      <Note used="Unit test, locked"><UnitTest locked /></Note>
    </div>
  ),
}

export const Parts: S = {
  render: () => (
    <Stack>
      <Note used="Top bar · back and semester"><div className="-mx-[20px] w-[390px]"><CourseBar semester="First semester" /></div></Note>
      <Note used="Course name"><CourseHero image="img/physics.webp" title="Physics Basics" meta="Grade 11 · 20 lessons · 6 hours" /></Note>
      <Note used="Before purchase"><FreeLesson title="First lesson is free" lesson="Intro to Motion · 8:20" /></Note>
      <Note used="After purchase"><CourseProgress done={6} total={20} next="Next: Newton's Laws, lesson 7" /></Note>
      <Note used="Extras of every course"><div className="flex flex-col gap-[12px]"><ExtraCard title="Quick summary" meta="6 videos · 52 min" icon="video" tone="green" /><ExtraCard title="Short quizzes" meta="4 videos · 35 min" icon="question" tone="amber" /></div></Note>
      <Note used="Tags"><div className="flex gap-[8px]"><Tag>Free</Tag><Tag>Continue</Tag></div></Note>
      <Note used="Bottom bar before purchase"><BuyBar price="19 KWD" what="Physics, full semester" action="Get Physics" /></Note>
    </Stack>
  ),
}
