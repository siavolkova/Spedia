import type { ReactNode } from 'react'
import { StatusBar } from './StatusBar'

type Props = { header?: ReactNode; footer?: ReactNode; bar?: boolean; children: ReactNode; className?: string }

// A phone screen: status bar, an optional header, content that scrolls, and a footer pinned to the bottom.
// bar: the footer sits on a bar with a line above it (course page), not on the screen itself (onboarding).
export function Screen({ header, footer, bar = false, children, className = '' }: Props) {
  return (
    <div dir="rtl" className="relative flex h-full flex-col bg-bg font-sans text-ink">
      <StatusBar />
      {header}
      <div className={`no-scrollbar min-h-0 flex-1 overflow-y-auto px-[20px] ${className}`}>{children}</div>
      {footer && (
        <div className={`flex-none px-[20px] ${bar ? 'border-t border-line pb-[22px] pt-[17px]' : 'pb-[28px] pt-[12px]'}`}>{footer}</div>
      )}
    </div>
  )
}
