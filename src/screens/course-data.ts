import type { Lesson, LessonState, Unit } from '../ds'

// Physics Basics, grade 11, as drawn on the canvas.
const UNIT1: [string, string][] = [
  ['Intro to Motion', '8:20'], ['Speed & acceleration', '12:05'], ['Free fall', '14:20'], ['Vectors', '12:30'],
  ['Forces', '18:45'], ['Friction', '10:15'], ["Newton's Laws", '12:05'], ["Applying Newton's Laws", '9:15'],
]
const UNIT2: [string, string][] = [
  ['Work', '19:10'], ['Power', '17:30'], ['Kinetic energy', '21:40'], ['Potential energy', '20:25'],
  ['Conservation of energy', '24:15'], ['Momentum', '20:10'], ['Collisions', '20:50'],
]

const lessons = (list: [string, string][], from: number, state: (i: number) => LessonState): Lesson[] =>
  list.map(([title, time], i) => ({ title, meta: `Lesson ${from + i} · ${time}`, state: state(from + i) }))

// Before purchase only lesson 1 is open. After purchase lessons 1 to 6 are done and lesson 7 is next.
export function units(paid: boolean): Unit[] {
  const state = (n: number): LessonState => (paid ? (n < 7 ? 'done' : n === 7 ? 'current' : 'next') : n === 1 ? 'free' : 'locked')
  return [
    { title: 'Motion & forces', meta: '8 lessons · 1 h 38 min', lessons: lessons(UNIT1, 1, state), testLocked: !paid },
    { title: 'Work & energy', meta: '7 lessons · 2 h 24 min', lessons: lessons(UNIT2, 9, state), testLocked: !paid },
    { title: 'Waves & sound', meta: '5 lessons · 1 h 58 min' },
  ]
}
