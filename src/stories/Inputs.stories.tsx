import type { Meta, StoryObj } from '@storybook/react-vite'
import { AvatarPicker, CodeInput, Icon, PhoneField, TextField } from '../ds'
import { Note, Stack } from './_helpers'

const meta = {
  title: 'Inputs/Text field',
  component: TextField,
  args: { label: 'Name', icon: 'user', placeholder: 'Enter your name' },
  argTypes: { icon: { control: 'select', options: [undefined, 'user', 'mail', 'lock'] }, end: { control: false } },
  parameters: { docs: { description: { component: 'Label above, a teal icon at the start, text aligned to the start (right). Phone numbers and codes read left to right, in Arabic too.' } } },
} satisfies Meta<typeof TextField>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}
export const Fields: S = {
  render: () => (
    <Stack>
      <Note used="Empty · Create your account"><TextField label="Email" icon="mail" placeholder="Enter email" /></Note>
      <Note used="Filled · Create your account"><TextField label="Name" icon="user" defaultValue="Sara" /></Note>
      <Note used="Password with show button · Sign up by username"><TextField label="Password" icon="lock" type="password" placeholder="At least 8 characters" end={<Icon name="eye" size={20} stroke={1.7} color="var(--color-muted)" />} /></Note>
      <Note used="Phone number with country code · Sign up"><PhoneField label="Mobile number" placeholder="Enter mobile number" /></Note>
    </Stack>
  ),
}
export const Code: S = {
  render: () => (
    <Stack>
      <Note used="Two digits typed, the third box is next · SMS code"><CodeInput value="52" /></Note>
      <Note used="Empty"><CodeInput value="" /></Note>
    </Stack>
  ),
}
export const Photo: S = { render: () => <Note used="Optional photo · Create your account"><AvatarPicker label="Add photo (optional)" /></Note> }
