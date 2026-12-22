import { Appear, Button, Segmented, Screen } from '../ds'
import { Crop } from './Crop'
import type { ScreenProps } from './types'

export type LessonTab = 'overview' | 'notes' | 'questions'
const NAME: Record<LessonTab, string> = { overview: 'Player', notes: 'PlayerNotes', questions: 'PlayerQuestions' }

// A lesson: the title stays at the top, under it the video, three tabs and what belongs to them.
// Notes are the files of the unit from Materials, Questions is the talk with the teacher from Ask a Teacher.
export function Lesson({ go, tab }: ScreenProps & { tab: LessonTab }) {
  return (
    <Screen bar header={<div className="flex-none px-[20px]"><Crop name="Player" part="Head" from={54} to={120} /></div>} footer={<Button>Next lesson</Button>}>
      <Crop name="Player" part="Video" from={120} to={340} />
      <div className="mt-[16px]">
        <Segmented aria-label="Lesson" value={tab} onChange={(v) => v !== tab && go(NAME[v])}
          options={[{ value: 'overview', label: 'Overview' }, { value: 'notes', label: 'Notes' }, { value: 'questions', label: 'Questions' }]} />
      </div>
      <Appear key={tab} y={0} time="tab">
        {tab === 'overview' && <Crop name="Player" from={404} />}
        {tab === 'notes' && <div className="pt-[16px] pb-[20px]"><Crop name="Solutions" from={416} to={688} /></div>}
        {tab === 'questions' && (
          <div className="flex flex-col gap-[12px] pt-[16px] pb-[20px]">
            <Crop name="Ask" from={136} to={484} />
            <Crop name="Player" from={508} to={580} />
          </div>
        )}
      </Appear>
    </Screen>
  )
}
