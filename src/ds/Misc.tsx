import { Icon } from './Icon'

// Line with a word in the middle.
export function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-[14px]">
      <span className="h-[1.2px] flex-1 bg-line" />
      <bdi className="text-[13.2px] leading-[17px] text-muted">{label}</bdi>
      <span className="h-[1.2px] flex-1 bg-line" />
    </div>
  )
}

// Round photo placeholder with a teal plus.
export function AvatarPicker({ label, onPick }: { label: string; onPick?: () => void }) {
  return (
    <button onClick={onPick} className="mx-auto flex flex-col items-center gap-[9px]">
      <span className="relative grid size-[84px] place-items-center rounded-full bg-raised">
        <Icon name="camera" size={27} stroke={1.5} color="#9FB0B0" />
        <span className="absolute bottom-0 right-[-1px] grid size-[28px] place-items-center rounded-full bg-teal">
          <Icon name="plus" size={14} stroke={2.8} color="var(--color-on-teal)" />
        </span>
      </span>
      <bdi className="t-caption text-teal">{label}</bdi>
    </button>
  )
}

// One-time code: one box per digit, the box to fill next has a teal border.
export function CodeInput({ value, length = 4 }: { value: string; length?: number }) {
  return (
    <div className="flex gap-[12px]" dir="ltr" style={{ justifyContent: 'flex-end' }}>
      {Array.from({ length }, (_, i) => (
        <span key={i} className={`grid size-[66px] place-items-center rounded-field bg-surface text-[20px] leading-[26px] font-bold
          ${i === value.length ? 'border-2 border-teal' : 'border border-line'}`}>{value[i] ?? ''}</span>
      ))}
    </div>
  )
}
