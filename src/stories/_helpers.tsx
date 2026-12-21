import type { ReactNode } from 'react'

// A caption under an example saying which screens use it
export function Note({ used, children }: { used: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-[8px]">
      {children}
      <div dir="ltr" className="text-left text-[11px] text-muted">{used}</div>
    </div>
  )
}
export const Stack = ({ children }: { children: ReactNode }) => <div className="flex flex-col gap-[24px]">{children}</div>
