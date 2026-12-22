import type { FC } from 'react'
import generated from '../generated/index.js'

type Drawn = { meta: { height: number }; Body: FC; Head?: FC; Video?: FC }
const DRAWN: Record<string, Drawn> = generated

// A horizontal band of a screen drawn on the canvas, from one line to another, inside a screen built from components.
export function Crop({ name, from, to, part = 'Body' }: { name: string; from: number; to?: number; part?: 'Body' | 'Head' | 'Video' }) {
  const d = DRAWN[name]
  const Part = d[part]!
  return (
    <div dir="ltr" className="relative -mx-[20px] overflow-hidden" style={{ height: (to ?? d.meta.height - 92) - from }}>
      <div className="absolute left-0 w-[390px]" style={{ top: -from, height: d.meta.height }}><Part /></div>
    </div>
  )
}
