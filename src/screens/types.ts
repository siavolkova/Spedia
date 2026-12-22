// Every screen gets one way to move on: a screen name, or a target the prototype resolves (see proto/flows.ts).
// from: the screen the student came from, for what opens over it.
export type ScreenProps = { go: (target: string) => void; from?: string }
