// Every screen gets one way to move on: a screen name, or a target the prototype resolves (see proto/flows.ts).
// from: the screen the student came from. returning: the student has come back to this screen.
export type ScreenProps = { go: (target: string) => void; from?: string; returning?: boolean }
