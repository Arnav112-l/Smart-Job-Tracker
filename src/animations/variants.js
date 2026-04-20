import { springs, easings, durations } from './tokens'

export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { type: 'spring', ...springs.gentle }
}

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08
    }
  }
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
  transition: { type: 'spring', ...springs.bouncy }
}

export const slideInFromRight = {
  initial: { x: 100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -100, opacity: 0 },
  transition: { type: 'spring', ...springs.gentle }
}

export const slideInFromLeft = {
  initial: { x: -100, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: 100, opacity: 0 },
  transition: { type: 'spring', ...springs.gentle }
}

export const bounceIn = {
  initial: { scale: 0 },
  animate: { scale: 1 },
  exit: { scale: 0 },
  transition: { type: 'spring', ...springs.bouncy }
}

export const shakeX = {
  animate: {
    x: [0, -10, 10, -10, 10, 0],
    transition: { type: 'spring', ...springs.stiff, duration: 0.4 }
  }
}
