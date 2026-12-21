import type { Meta, StoryObj } from '@storybook/react-vite'
import { Icon, ICONS } from '../ds'

const COLORS = [
  ['bg', 'Background', '#1E252E', 'Screens'], ['surface', 'Surface', '#26313B', 'Cards, fields'], ['raised', 'Raised', '#303D48', 'Selected segment, avatar, icon tiles'],
  ['sunk', 'Sunk', '#1B232B', 'Track of a segmented control'], ['line', 'Line', '#3A4956', 'Borders, dividers, empty progress'], ['teal', 'Teal', '#18BDBD', 'Main action, selection, links'],
  ['teal-deep', 'Teal deep', '#13383A', 'Selected card'], ['teal-off', 'Teal off', '#264246', 'Disabled main button'], ['ink', 'Ink', '#FFFFFF', 'Text'],
  ['muted', 'Muted', '#9DADB0', 'Secondary text, placeholders'], ['soft', 'Soft', '#B9C6C8', 'Secondary text on teal deep'], ['radio', 'Radio', '#52686A', 'Empty radio and checkbox'],
  ['coral', 'Coral', '#FF6B4A', 'Live now'], ['green', 'Green', '#35C67F', 'Right answer, done'], ['red', 'Red', '#FF7A6B', 'Wrong answer'], ['amber', 'Amber', '#F2C46B', 'Short quizzes, streak'],
]
const TYPE = [
  ['Title', 't-title', '22 / 29 · 700', 'Choose your stage'], ['Heading', 't-heading', '17 / 22 · 700', 'Subjects'], ['Item', 't-item', '16 / 21 · 700', 'High school'],
  ['Body', 't-body', '15 / 20', 'Enter mobile number'], ['Lead', 't-lead', '14.8 / 19', 'So we can show the right subjects'], ['Label', 't-label', '14.5 / 19', 'Mobile number'],
  ['Caption', 't-caption', '13.5 / 18', 'Grades 10 to 12'], ['Small', 't-small', '12 / 16', 'Lesson 1 · 8:20'], ['Fine', 't-fine', '11.5 / 15', 'By continuing you agree to the Terms'],
]
const RADII = [['Card', 'rounded-card', '18', 'Answer cards, course units'], ['Field', 'rounded-field', '16', 'Fields, segmented track, code cells'], ['Button', 'rounded-button', '14', 'Main buttons'], ['Segment', 'rounded-segment', '12', 'Selected segment']]

function Colors() {
  return (
    <div dir="ltr" className="grid grid-cols-4 gap-[12px]">
      {COLORS.map(([t, n, h, u]) => (
        <div key={t} className="overflow-hidden rounded-[14px] border border-line bg-surface">
          <div className="h-[48px]" style={{ background: h }} />
          <div className="p-[10px] text-[12px]"><div className="font-semibold">{n}</div><div className="text-muted">{h} · {t}</div><div className="mt-[4px] text-muted">{u}</div></div>
        </div>
      ))}
    </div>
  )
}
function Type() {
  return (
    <div className="flex flex-col gap-[14px]">
      {TYPE.map(([n, c, m, t]) => (
        <div key={n} className="flex items-baseline gap-[16px]">
          <span className={`flex-1 ${c}`}><bdi>{t}</bdi></span>
          <span dir="ltr" className="w-[150px] text-left text-[11px] text-muted">{n}<br />{m}</span>
        </div>
      ))}
      <p dir="ltr" className="text-left text-[12px] text-muted">Alexandria for everything, the typeface the app uses for Arabic and Latin.</p>
    </div>
  )
}
function Radii() {
  return (
    <div dir="ltr" className="grid grid-cols-4 gap-[12px]">
      {RADII.map(([n, c, px, u]) => <div key={n} className="text-[12px]"><div className={`h-[64px] border border-teal/60 bg-surface ${c}`} /><div className="mt-[8px] font-semibold">{n} · {px}</div><div className="text-muted">{u}</div></div>)}
    </div>
  )
}
function Icons() {
  return (
    <div dir="ltr" className="grid grid-cols-6 gap-[12px]">
      {ICONS.map((n) => <div key={n} className="flex flex-col items-center gap-[8px] rounded-[14px] bg-surface p-[14px] text-[11px] text-muted"><Icon name={n} size={24} color="#fff" />{n}</div>)}
    </div>
  )
}

const meta = { title: 'Foundations/Tokens', component: Colors, parameters: { wide: true, docs: { description: { component: 'Colours, type, radii and icons measured from the Spedia screens.' } } } } satisfies Meta<typeof Colors>
export default meta
type S = StoryObj<typeof meta>
export const Palette: S = {}
export const Typography: S = { render: () => <Type /> }
export const Radius: S = { render: () => <Radii /> }
export const Icons_: S = { name: 'Icons', render: () => <Icons /> }
