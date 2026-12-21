type Props<T extends string> = { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; 'aria-label'?: string }

// Two or three options in a sunken track. The first option sits on the right (Arabic layout).
export function Segmented<T extends string>({ options, value, onChange, ...rest }: Props<T>) {
  return (
    <div role="radiogroup" className="flex h-[48px] gap-0 rounded-field bg-sunk p-[4px]" {...rest}>
      {options.map((o) => {
        const on = o.value === value
        return (
          <button key={o.value} role="radio" aria-checked={on} onClick={() => onChange(o.value)}
            className={`flex-1 rounded-segment t-label ${on ? 'bg-raised font-semibold text-ink' : 'text-muted'}`}>
            <bdi>{o.label}</bdi>
          </button>
        )
      })}
    </div>
  )
}
