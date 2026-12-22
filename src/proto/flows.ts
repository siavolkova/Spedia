// Scenarios shown in the side menu, and how the prototype picks screens that depend on what the student bought.

export type State = 'guest' | 'new' | 'waiting' | 'paid'
export type Scenario = { id: string; title: string; screens: [string, string][] }

export const SCENARIOS: Scenario[] = [
  {
    id: 'signup', title: 'Sign-up and onboarding', screens: [
      ['NewPhone', 'Sign up by phone'], ['NewUsername', 'Or by username'], ['Login', 'Log in'], ['NewCode', 'SMS code'],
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
      ['Player', 'Lesson'], ['PlayerNotes', 'Lesson: notes'], ['PlayerQuestions', 'Lesson: questions'], ['Ask', 'Ask a Teacher'], ['AskNew', 'Question with a photo'], ['AskSent', 'Question sent'],
    ],
  },
  {
    id: 'quiz', title: 'Quiz', screens: [
      ['QStart', 'Before the start'], ['QSkip', 'Question'], ['Q', 'Answer selected'], ['QWrong', 'Wrong answer'],
      ['QRight', 'Correct answer'], ['Exit', 'Leaving the quiz'], ['Score', 'Result'], ['ScoreLow', 'Result, many mistakes'],
      ['Review', 'Review: mistakes'], ['ReviewCorrect', 'Review: correct'], ['ReviewAll', 'Review: all questions'],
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
  NewGuest: 'guest', NewPhone: 'guest', NewUsername: 'guest', Login: 'guest', LoginUsername: 'guest', NewCode: 'guest', NewStage: 'guest', NewGrade: 'guest',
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
    '@account': s === 'guest' ? 'NewPhone' : 'Account', // a guest has no account yet
  }
  return { screen: named[to] || to, state: s }
}

// Steps inside a screen that have no line of their own in the menu.
const PART_OF: Record<string, string> = { QLast: 'QRight', QLastPicked: 'QRight', LoginUsername: 'Login' }
export const menuName = (screen: string) => PART_OF[screen] || screen

export function scenarioOf(screen: string) {
  return SCENARIOS.find((s) => s.screens.some(([k]) => k === menuName(screen)))
}

// Screens behind the tab bar, and sheets drawn together with the screen under them. Both fade in place.
const ROOTS = ['NewGuest', 'NewHome', 'BuyHome', 'NewHomeOne', 'NewHomeAll', 'BuyWait', 'BuyOpen', 'AchStart', 'Achievements', 'LiveFree', 'LiveFreeEmpty', 'Account']
const SHEETS = ['QStart', 'BuyShare', 'Exit']
export const isSheet = (screen: string) => SHEETS.includes(screen)

const KEEPS_TAB = /^(Player|PlayerNotes|PlayerQuestions|SubjectClosed|Quizzes|Notes|SubjectPaidClosed|Papers|Solutions)$/

// The next stack of screens and which way it moves: 1 forward, -1 back, 0 in place.
// A screen that is already in the stack is a step back to it.
export function step(stack: string[], from: string, to: string, same: (a: string, b: string) => boolean): { screen: string; history: string[]; direction: 1 | -1 | 0 } {
  if (same(from, to)) return { screen: to, history: to === 'Exit' ? [...stack, from] : stack, direction: 0 }
  const at = stack.findLastIndex((s) => same(s, to))
  const back = at >= 0
  // a course and a lesson open again on the tab they were left on
  const screen = back && KEEPS_TAB.test(stack[at]) ? stack[at] : to
  const history = back ? stack.slice(0, at) : [...stack, from]
  if (isSheet(from) || isSheet(to)) return { screen, history, direction: isSheet(from) && !back ? 1 : 0 }
  if (to === 'NewPhone') return { screen, history: [], direction: -1 }
  if (ROOTS.includes(to)) return { screen, history: [], direction: ROOTS.includes(from) ? 0 : back ? -1 : 1 }
  return { screen, history, direction: back ? -1 : 1 }
}
