import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, LinkButton } from '../ds'
import { Note, Stack } from './_helpers'

const meta = {
  title: 'Buttons/Button',
  component: Button,
  args: { children: 'Continue', variant: 'primary', disabled: false },
  argTypes: { variant: { control: 'inline-radio', options: ['primary', 'secondary'] } },
  parameters: { docs: { description: { component: 'The main action of a screen sits at the bottom, full width. Text on teal is dark. It stays disabled until the step is complete.' } } },
} satisfies Meta<typeof Button>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}
export const States: S = {
  render: () => (
    <Stack>
      <Note used="Default · Continue, Confirm, Sign up"><Button>Continue</Button></Note>
      <Note used="Disabled · Let's go before the name and consent"><Button disabled>Let's go</Button></Note>
      <Note used="Text button · Log in, Browse as guest, Wrong number?"><div className="flex gap-[24px] t-label"><LinkButton>Log in</LinkButton><LinkButton>Browse as guest</LinkButton></div></Note>
    </Stack>
  ),
}
