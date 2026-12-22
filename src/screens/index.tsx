import { createElement, type ComponentType, type ReactElement } from 'react'
import type { ScreenProps } from './types'
import { Account, Code, Grade, Login, SignUp, Stage, Track } from './Onboarding'
import { Course, type CourseTab } from './Course'
import { Question, type QuestionStage } from './Quiz'
import { Result } from './Result'
import { Lesson } from './Lesson'
import { Review } from './Review'

// id: names with the same id are states of one screen. Going from one to another keeps the screen
// in place and only its parts move; between different ids the whole screen changes.
export type Built = { id: string | ((from?: string) => string); render: (p: ScreenProps) => ReactElement }
const screen = <P extends object>(id: string, C: ComponentType<ScreenProps & P>, props: P): Built => ({ id, render: (p) => createElement(C, { ...props, ...p }) })
const course = (paid: boolean, tab: CourseTab, open: number | null = null) => screen(paid ? 'course-paid' : 'course-free', Course, { paid, tab, open })

const QUESTIONS: Record<string, [3 | 5, QuestionStage]> = {
  QSkip: [3, 'open'], Q: [3, 'picked'], QWrong: [3, 'checked'],
  QLast: [5, 'open'], QLastPicked: [5, 'picked'], QRight: [5, 'checked'],
}
const questions = Object.fromEntries(Object.entries(QUESTIONS).map(([k, [n, stage]]) => [k, screen(`question-${n}`, Question, { n, stage })]))
// "Leave the quiz?" opens over the question it was called from.
const under = (from?: string) => QUESTIONS[from ?? ''] ?? QUESTIONS.Q
const exit: Built = { id: (from) => `question-${under(from)[0]}`, render: (p) => { const [n, stage] = under(p.from); return createElement(Question, { ...p, n, stage, leaving: true }) } }

// Screens built from the design system components. The rest still comes from src/generated.
export const SCREENS: Record<string, Built> = {
  NewPhone: screen('NewPhone', SignUp, { mode: 'phone' as const }),
  NewUsername: screen('NewUsername', SignUp, { mode: 'username' as const }),
  Login: screen('Login', Login, { mode: 'phone' as const }),
  LoginUsername: screen('LoginUsername', Login, { mode: 'username' as const }),
  NewCode: screen('NewCode', Code, {}),
  NewStage: screen('NewStage', Stage, {}),
  NewGrade: screen('NewGrade', Grade, {}),
  NewTrack: screen('NewTrack', Track, {}),
  NewAccount: screen('NewAccount', Account, {}),
  NewAccountFilled: screen('NewAccountFilled', Account, { filled: true }),
  SubjectClosed: course(false, 'lessons'),
  Subject: course(false, 'lessons', 0),
  SubjectU2: course(false, 'lessons', 1),
  Quizzes: course(false, 'practice'),
  Notes: course(false, 'materials'),
  SubjectPaidClosed: course(true, 'lessons'),
  SubjectPaid: course(true, 'lessons', 0),
  Papers: course(true, 'practice'),
  Solutions: course(true, 'materials'),
  Player: screen('Player', Lesson, { tab: 'overview' as const }),
  PlayerNotes: screen('Player', Lesson, { tab: 'notes' as const }),
  PlayerQuestions: screen('Player', Lesson, { tab: 'questions' as const }),
  ...questions,
  Exit: exit,
  Score: screen('Score', Result, { low: false }),
  ScoreLow: screen('ScoreLow', Result, { low: true }),
  Review: screen('Review', Review, { tab: 'wrong' as const }),
  ReviewCorrect: screen('Review', Review, { tab: 'correct' as const }),
  ReviewAll: screen('Review', Review, { tab: 'all' as const }),
}
