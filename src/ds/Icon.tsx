import type { SVGProps } from 'react'

// Line icons from the Spedia screens, drawn on a 24 × 24 grid.
const PATHS = {
  back: <path d="M9 5l7 7-7 7" />,
  down: <path d="M5 9l7 6.5L19 9" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  user: (<><circle cx="12" cy="7.5" r="4" /><path d="M7 14.5h10a3 3 0 0 1 0 6H7a3 3 0 0 1 0-6z" /></>),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="3.5" /><path d="M6.5 9l5.5 4 5.5-4" /></>),
  lock: (<><rect x="4" y="10" width="16" height="11" rx="3" /><path d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10M12 14.5v2" /></>),
  eye: (<><path d="M2.5 12C5 7.5 8.3 5.5 12 5.5s7 2 9.5 6.5c-2.5 4.5-5.8 6.5-9.5 6.5S5 16.5 2.5 12z" /><circle cx="12" cy="12" r="3" /></>),
  camera: (<><path d="M8 6l1.2-1.8A2 2 0 0 1 10.9 3.3h2.2a2 2 0 0 1 1.7.9L16 6h2a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z" /><circle cx="12" cy="13" r="3.6" /></>),
}
export type IconName = keyof typeof PATHS
export const ICONS = Object.keys(PATHS) as IconName[]

type Props = { name: IconName; size?: number; stroke?: number } & Omit<SVGProps<SVGSVGElement>, 'name' | 'stroke'>

export function Icon({ name, size = 24, stroke = 2, color = 'currentColor', ...rest }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={stroke}
      strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block', flex: 'none' }} {...rest}>
      {PATHS[name]}
    </svg>
  )
}
