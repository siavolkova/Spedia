import type { ReactElement } from 'react'
import { Button, SheetBody } from '../ds'
import { Crop } from './Crop'
import type { ScreenProps } from './types'

function StartQuiz({ go }: ScreenProps) {
  return (
    <SheetBody title="Newton's Laws quiz" gap={14.5} className="h-[382px]">
      <p className="m-0 mt-[7.5px] text-[14.2px] leading-[18px] text-muted"><bdi>Check what you remember from lesson 7</bdi></p>
      <div className="mt-[23px] flex gap-[10px]">
        {[['5', 'questions'], ['10 min', 'to answer'], ['50 pts', 'to earn']].map(([v, l]) => (
          <div key={l} className="flex h-[74px] flex-1 flex-col items-center rounded-field bg-sunk pt-[14.5px]">
            <bdi className="text-[18px] leading-[23px] font-bold text-teal">{v}</bdi>
            <bdi className="mt-[5.5px] text-[12.5px] leading-[16px] text-muted">{l}</bdi>
          </div>
        ))}
      </div>
      <Button className="mt-[22px]" onClick={() => go('QSkip')}>Start quiz</Button>
      <button onClick={() => go('@back')} className="mx-auto mt-[12px] block p-[12px] t-body font-semibold text-teal"><bdi>Not now</bdi></button>
    </SheetBody>
  )
}

function LeaveQuiz({ go }: ScreenProps) {
  return (
    <SheetBody title="Leave the quiz?" gap={16.5} className="h-[292px]">
      <p className="m-0 mt-[8px] text-[14.5px] leading-[22px] text-soft"><bdi className="block">Your 2 answers will not be saved,</bdi><bdi className="block">next time you start from question 1.</bdi></p>
      <Button className="mt-[17px]" onClick={() => go('@back')}>Keep going</Button>
      <button onClick={() => go('Player')} className="mx-auto mt-[12px] block p-[12px] t-body font-semibold text-red"><bdi>Leave</bdi></button>
    </SheetBody>
  )
}

// Sheets open over the screen they were called from. under: the screen below when opened from the menu.
export const SHEETS: Record<string, { label: string; under: string; render: (p: ScreenProps) => ReactElement }> = {
  QStart: { label: "Newton's Laws quiz", under: 'Player', render: (p) => <StartQuiz {...p} /> },
  Exit: { label: 'Leave the quiz?', under: 'Q', render: (p) => <LeaveQuiz {...p} /> },
  BuyShare: { label: 'Share the payment link', under: 'BuyCart', render: () => <div className="px-[20px]"><Crop name="BuyShare" from={442} to={844} /></div> },
}
