import type { FC } from 'react'
import type { ScreenProps } from './types'
import { Account, Code, Grade, SignUp, Stage, Track } from './Onboarding'

// Screens built from the design system components. The rest still comes from src/generated.
export const SCREENS: Record<string, FC<ScreenProps>> = {
  NewPhone: (p) => <SignUp {...p} mode="phone" />,
  NewUsername: (p) => <SignUp {...p} mode="username" />,
  NewCode: Code,
  NewStage: Stage,
  NewGrade: Grade,
  NewTrack: Track,
  NewAccount: (p) => <Account {...p} />,
  NewAccountFilled: (p) => <Account {...p} filled />,
}
