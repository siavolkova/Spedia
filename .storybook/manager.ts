import { addons } from 'storybook/manager-api'
import { themes } from 'storybook/theming'

addons.setConfig({ theme: { ...themes.dark, brandTitle: 'Spedia design system', appBg: '#151B22', appContentBg: '#1E252E', barBg: '#26313B', colorSecondary: '#18BDBD' } })
