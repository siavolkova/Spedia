import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Checkbox, OptionCard, Radio, Segmented } from '../ds'
import { Note, Stack } from './_helpers'

const meta = {
  title: 'Selection/Option card',
  component: OptionCard,
  args: { title: 'High school', hint: 'Grades 10 to 12', on: true, onSelect: () => {} },
  parameters: { docs: { description: { component: 'One answer of an onboarding step. The selected card is teal deep with a teal border and a ticked radio; its hint turns lighter.' } } },
} satisfies Meta<typeof OptionCard>
export default meta
type S = StoryObj<typeof meta>

export const Playground: S = {}
export const Group: S = {
  render: function Group() {
    const [v, setV] = useState('high')
    const opts = [['primary', 'Primary', 'Grades 1 to 6'], ['middle', 'Middle school', 'Grades 7 to 9'], ['high', 'High school', 'Grades 10 to 12']]
    return (
      <Stack>
        <Note used="With a hint · Choose your stage"><div role="radiogroup" className="flex flex-col gap-[12px]">{opts.map(([k, t, h]) => <OptionCard key={k} title={t} hint={h} on={v === k} onSelect={() => setV(k)} />)}</div></Note>
        <Note used="Without a hint · Choose your grade, Choose your track"><div className="flex flex-col gap-[12px]"><OptionCard title="Science" on onSelect={() => {}} /><OptionCard title="Arts" on={false} onSelect={() => {}} /></div></Note>
      </Stack>
    )
  },
}
export const Segments: S = {
  render: function Segments() {
    const [a, setA] = useState('phone')
    const [b, setB] = useState('')
    return (
      <Stack>
        <Note used="Sign up by mobile number or username"><Segmented value={a} onChange={setA} options={[{ value: 'phone', label: 'Mobile number' }, { value: 'username', label: 'Username' }]} /></Note>
        <Note used="Nothing chosen yet · Gender"><Segmented value={b} onChange={setB} options={[{ value: 'female', label: 'Female' }, { value: 'male', label: 'Male' }]} /></Note>
      </Stack>
    )
  },
}
export const Marks: S = {
  render: function Marks() {
    const [c, setC] = useState(false)
    return (
      <Stack>
        <Note used="Radio, empty and chosen"><div className="flex gap-[16px]"><Radio on={false} /><Radio on /></div></Note>
        <Note used="Consent · Create your account"><Checkbox on={c} onChange={setC}>I agree to the Terms &amp; Conditions and Privacy Policy</Checkbox></Note>
      </Stack>
    )
  },
}
