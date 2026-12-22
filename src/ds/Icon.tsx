import type { SVGProps } from 'react'

// Line icons from the Spedia screens, drawn on a 24 × 24 grid.
const PATHS = {
  back: <path d="M9 5l7 7-7 7" />,
  down: <path d="M5 9l7 6.5L19 9" />,
  up: <path d="M5 15.5L12 9l7 6.5" />,
  forward: <path d="M15 5l-7 7 7 7" />,
  play: <path d="M8.5 5.5v13l10-6.5z" fill="currentColor" />,
  flag: <path d="M6 21V4M6 4.5h11.5l-2.5 4 2.5 4H6" />,
  video: (<><rect x="3" y="5" width="13" height="14" rx="4" /><path d="M16 11l3.3-2.5c.7-.5 1.7 0 1.7.8v5.4c0 .8-1 1.3-1.7.8L16 13M7.5 12h4" /></>),
  question: (<><circle cx="12" cy="12" r="9" /><path d="M9.6 9.8a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1.1.8-1.1 1.6M12 16.6h.01" /></>),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5.3l3.3 2" /></>),
  face: <path d="M3 8V6a3 3 0 0 1 3-3h2M16 3h2a3 3 0 0 1 3 3v2M21 16v2a3 3 0 0 1-3 3h-2M8 21H6a3 3 0 0 1-3-3v-2M8.5 9v1.5M15.5 9v1.5M12 9v3.5h-1M8.8 15.5c1.8 1.6 4.6 1.6 6.4 0" />,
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
