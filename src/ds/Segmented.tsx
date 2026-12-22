import { motion } from 'motion/react'
import { useMotionTokens } from './motion'

type Props<T extends string> = { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; 'aria-label'?: string }

// Two or three options in a sunken track. The first option sits on the right (Arabic layout).
// The selected plate slides to the new option.
export function Segmented<T extends string>({ options, value, onChange, ...rest }: Props<T>) {
  const m = useMotionTokens()
  const at = options.findIndex((o) => o.value === value)
  return (
    <div role="radiogroup" className="relative flex h-[48px] gap-0 rounded-field bg-sunk p-[4px]" {...rest}>
      {at >= 0 && (
        <div className="absolute inset-[4px]" aria-hidden="true">
          <motion.div className="h-full rounded-segment bg-raised" style={{ width: `${100 / options.length}%` }} initial={false}
            animate={{ x: `${-100 * at}%` }} transition={m.reduced ? { duration: 0 } : m.spring} />
        </div>
      )}
      {options.map((o) => {
        const on = o.value === value
        return (
          <button key={o.value} role="radio" aria-checked={on} onClick={() => onChange(o.value)}
            className={`relative flex-1 rounded-segment t-label transition-colors ${on ? 'font-semibold text-ink' : 'text-muted'}`} style={{ transitionDuration: `${m.s(m.time.tab)}s` }}>
            <bdi>{o.label}</bdi>
          </button>
        )
      })}
    </div>
  )
}
