import type { Meta, StoryObj } from '@storybook/react-vite'
import { Divider, Progress, StatusBar, StepHeader, Title } from '../ds'
import { Note, Stack } from './_helpers'

const meta = {
  title: 'Navigation/Step header',
  component: StepHeader,
  args: { step: 2, of: 4 },
  argTypes: { step: { control: { type: 'range', min: 1, max: 4 } } },
  parameters: { docs: { description: { component: 'Header of an onboarding step: back on the right, the count on the left, progress filling from the right.' } } },
  decorators: [(Story) => <div className="-mx-[20px] w-[390px]"><Story /></div>],
} satisfies Meta<typeof StepHeader>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}
export const Parts: S = {
  render: () => (
    <Stack>
      <Note used="Progress · steps 1 to 4"><Progress step={3} of={4} /></Note>
      <Note used="Title of a step"><Title sub="So we can show the right subjects">Choose your stage</Title></Note>
      <Note used="Divider · Sign up"><Divider label="or" /></Note>
      <Note used="Status bar on every screen"><div dir="ltr" className="w-[390px] bg-bg"><StatusBar /></div></Note>
    </Stack>
  ),
}
