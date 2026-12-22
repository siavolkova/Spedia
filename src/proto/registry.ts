import type { FC } from 'react'
import generated from '../generated/index.js'
import { SCREENS, type Built } from '../screens'

export type Generated = { meta: { height: number; header: number; background: string }; Body: FC; Top: FC; Bottom: FC }

// A screen is either built from components (src/screens) or, until it is rebuilt, generated from the canvas.
export type Entry = { kind: 'react'; screen: Built } | { kind: 'generated'; screen: Generated }

export function entry(name: string): Entry | undefined {
  if (SCREENS[name]) return { kind: 'react', screen: SCREENS[name] }
  const g = (generated as Record<string, Generated>)[name]
  return g && { kind: 'generated', screen: g }
}

export const exists = (name: string) => entry(name) !== undefined

// States of one screen share an id (see src/screens).
export const idOf = (name: string, from?: string) => {
  const id = SCREENS[name]?.id ?? name
  return typeof id === 'function' ? id(from) : id
}
