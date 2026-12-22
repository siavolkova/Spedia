import { motion } from 'motion/react'
import { usePress } from './motion'

// A subject on the home screen.
export function SubjectTile({ image, title, onOpen }: { image: string; title: string; onOpen?: () => void }) {
  return (
    <motion.button {...usePress()} onClick={onOpen} className="flex h-[169px] w-full flex-col items-center rounded-card border border-tile-line bg-tile pt-[25px]">
      <img src={image} alt="" className="h-[86px] w-[96px] object-contain drop-shadow-[0_5px_5px_rgba(0,0,0,0.4)]" />
      <bdi className="mt-[10px] t-heading">{title}</bdi>
    </motion.button>
  )
}
