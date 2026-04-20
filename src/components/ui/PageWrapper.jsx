import { motion } from 'framer-motion'
import { easings, durations } from '../../animations/tokens'

export function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: durations.normal, ease: easings.smooth }}
    >
      {children}
    </motion.div>
  )
}
