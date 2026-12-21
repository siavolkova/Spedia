// Every screen gets one way to move on: a screen name, or a target the prototype resolves (see proto/flows.ts).
export type ScreenProps = { go: (target: string) => void }
