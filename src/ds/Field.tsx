import type { InputHTMLAttributes, ReactNode } from 'react'
import { useId } from 'react'
import { Icon, type IconName } from './Icon'

// Label above a control.
export function Label({ htmlFor, children }: { htmlFor?: string; children: ReactNode }) {
  return <label htmlFor={htmlFor} className="block t-caption text-muted"><bdi>{children}</bdi></label>
}

const box = 'flex h-[56px] items-center rounded-field border border-line bg-surface'

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; icon?: IconName; end?: ReactNode }

// Text field with a label and an optional teal icon at the start.
export function TextField({ label, icon, end, className = '', ...rest }: FieldProps) {
  const id = useId()
  return (
    <div className={`flex flex-col gap-[7px] ${className}`}>
      <Label htmlFor={id}>{label}</Label>
      <div className={`${box} gap-[11px] ps-[15px] pe-[16px]`}>
        {icon && <Icon name={icon} size={22} stroke={1.7} color="var(--color-teal)" />}
        <input id={id} className="h-full flex-1 t-body text-ink" {...rest} />
        {end}
      </div>
    </div>
  )
}

// Phone number: country code and number. Digits read left to right in Arabic too.
export function PhoneField({ label, code = '+965', ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string; code?: string }) {
  const id = useId()
  return (
    <div className="flex flex-col gap-[7px]">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex gap-[8px]" dir="ltr">
        <button className={`${box} w-[92px] flex-none justify-center gap-[12px] t-body text-ink`} aria-label="Country code">
          {code}<Icon name="down" size={13} />
        </button>
        <div className={`${box} flex-1 px-[18px]`}>
          <input id={id} type="tel" dir="rtl" className="h-full w-full text-right t-body text-ink" {...rest} />
        </div>
      </div>
    </div>
  )
}
