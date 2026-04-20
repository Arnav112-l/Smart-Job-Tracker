import { useEffect } from 'react'
import { useMotionValue, animate } from 'framer-motion'

export function useAnimatedCounter(target, duration = 1.5) {
  const count = useMotionValue(0)

  useEffect(() => {
    const controls = animate(count, target, {
      duration,
      ease: 'easeOut'
    })

    return controls.stop
  }, [count, target, duration])

  return count
}
