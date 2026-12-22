import type { Preview } from '@storybook/react-vite'
import { themes } from 'storybook/theming'
import '../src/styles.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    backgrounds: { options: { bg: { name: 'Spedia', value: '#1E252E' } } },
    layout: 'centered',
    controls: { expanded: true },
    docs: { theme: themes.dark, canvas: { sourceState: 'hidden' } },
    options: { storySort: { order: ['Overview', 'Foundations', 'Buttons', 'Inputs', 'Selection', 'Navigation', 'Course', 'Motion', ['Tokens', '*']] } },
  },
  initialGlobals: { backgrounds: { value: 'bg' } },
  // Components are laid out right to left, as in the Arabic app
  decorators: [(Story, ctx) => (
    <div dir="rtl" className="font-sans text-ink" style={{ width: ctx.parameters.wide ? 760 : 350 }}><Story /></div>
  )],
}
export default preview
