// Scenarios shown in the side menu, and how the prototype picks screens that depend on what the student bought.

export type State = 'guest' | 'new' | 'waiting' | 'paid'
export type Scenario = { id: string; title: string; screens: [string, string][] }

export const SCENARIOS: Scenario[] = [
  {
    id: 'signup', title: 'Sign-up and onboarding', screens: [
      ['NewPhone', 'Sign up by phone'], ['NewUsername', 'Or by username'], ['NewCode', 'SMS code'],
      ['NewStage', 'School stage'], ['NewGrade', 'Grade'], ['NewTrack', 'Track'],
      ['NewAccount', 'Account'], ['NewAccountFilled', 'Account, filled in'],
    ],
  },
  {
    id: 'buy', title: 'Purchase through a parent', screens: [
      ['NewHome', 'Home after onboarding'], ['BuyPlan', 'What the bundle includes'], ['BuyCart', 'Who will pay'],
      ['BuyShare', 'Sharing the link'], ['BuyWait', 'Waiting for payment'], ['ParentMsg', 'Parent: message'],
      ['ParentPage', 'Parent: payment page'], ['ParentDone', 'Parent: paid'], ['BuyOpen', 'Everything is open'],
    ],
  },
  {
    id: 'home', title: 'Home', screens: [
      ['NewGuest', 'Guest'], ['NewHome', 'Nothing purchased'], ['NewHomeOne', 'Physics purchased'], ['NewHomeAll', 'Bundle purchased'],
    ],
  },
  {
    id: 'course', title: 'Course page', screens: [
      ['SubjectClosed', 'Lessons, before purchase'], ['Subject', 'Unit open'], ['Quizzes', 'Practice, before purchase'], ['Notes', 'Materials, before purchase'],
      ['PlayerEnd', 'End of the free lesson'], ['SubjectPaidClosed', 'Course purchased'], ['SubjectPaid', 'Unit open'], ['Papers', 'Practice'], ['Solutions', 'Materials'],
      ['Player', 'Lesson'], ['Ask', 'Ask a Teacher'], ['AskNew', 'Question with a photo'], ['AskSent', 'Question sent'],
    ],
  },
  {
    id: 'quiz', title: 'Quiz', screens: [
      ['QStart', 'Before the start'], ['QSkip', 'Question'], ['Q', 'Answer selected'], ['QWrong', 'Wrong answer'],
      ['QRight', 'Correct answer'], ['Exit', 'Leaving the quiz'], ['Score', 'Result'], ['ScoreLow', 'Result, many mistakes'],
      ['Review', 'Review: mistakes'], ['ReviewAll', 'Review: all questions'],
    ],
  },
  {
    id: 'tabs', title: 'Achievements, Live, Account', screens: [
      ['AchStart', 'Achievements, newcomer'], ['Achievements', 'Achievements'], ['LiveFree', 'Live now'],
      ['LiveFreeEmpty', 'Nothing is live'], ['LiveStream', 'Watching'], ['LiveRequest', 'Private session'],
      ['LivePrivate', 'My sessions'], ['Account', 'Account'],
    ],
  },
]

// What the student has bought when a screen is opened from the menu.
const STATE: Record<string, State> = {
  NewGuest: 'guest', NewPhone: 'guest', NewUsername: 'guest', NewCode: 'guest', NewStage: 'guest', NewGrade: 'guest',
  NewTrack: 'guest', NewAccount: 'guest', NewAccountFilled: 'guest',
  NewHome: 'new', BuyHome: 'new', BuyPlan: 'new', BuyCart: 'new', BuyShare: 'new', Subject: 'new', SubjectClosed: 'new', SubjectU2: 'new',
  Quizzes: 'new', Notes: 'new', PlayerEnd: 'new',
  BuyWait: 'waiting', ParentMsg: 'waiting', ParentPage: 'waiting', ParentDone: 'waiting',
}
export const stateOf = (screen: string): State => STATE[screen] || 'paid'

const HOME: Record<State, string> = { guest: 'NewGuest', new: 'NewHome', waiting: 'BuyWait', paid: 'NewHomeAll' }

// Turns a target from the screens into a screen name and the purchase state after it.
export function resolve(target: string, state: State): { screen: string; state: State } {
  const [to, next] = target.split('|')
  const s = (next as State) || state
  const paid = s === 'paid'
  const named: Record<string, string> = {
    '@home': HOME[s],
    '@course': paid ? 'SubjectPaidClosed' : 'SubjectClosed',
    '@practice': paid ? 'Papers' : 'Quizzes',
    '@materials': paid ? 'Solutions' : 'Notes',
    '@ach': paid ? 'Achievements' : 'AchStart',
    '@live': 'LiveFree',
    '@account': 'Account',
  }
  return { screen: named[to] || to, state: s }
}

export function scenarioOf(screen: string) {
  return SCENARIOS.find((s) => s.screens.some(([k]) => k === screen))
}
