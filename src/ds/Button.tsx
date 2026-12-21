import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }

// Main action of a step. Disabled until the step is complete.
export function Button({ variant = 'primary', className = '', children, ...rest }: Props) {
  const look = variant === 'primary'
    ? 'bg-teal text-on-teal disabled:bg-teal-off disabled:text-faint'
    : 'bg-surface text-ink border border-line'
  return (
    <button className={`flex h-[52px] w-full items-center justify-center rounded-button t-item ${look} ${className}`} {...rest}>
      <bdi>{children}</bdi>
    </button>
  )
}

// Text button, as in "Log in" and "Browse as guest".
export function LinkButton({ className = '', children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`text-teal font-semibold ${className}`} {...rest}><bdi>{children}</bdi></button>
}
