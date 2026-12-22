import { mergeConfig } from 'vite'
import base from './vite.config'

// Review page of the animations: npx vite build -c vite.motion.config.ts
export default mergeConfig(base, { build: { outDir: 'dist-motion', rolldownOptions: { input: 'motion.html' } } })
