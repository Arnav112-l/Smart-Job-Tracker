// Animation tokens - centralized animation parameters

export const springs = {
  gentle: { stiffness: 200, damping: 20 },
  bouncy: { stiffness: 400, damping: 15 },
  stiff: { stiffness: 600, damping: 30 },
  wobbly: { stiffness: 180, damping: 12 }
}

export const easings = {
  smooth: [0.4, 0.0, 0.2, 1],
  snappy: [0.4, 0.0, 0.6, 1],
  elastic: [0.68, -0.55, 0.265, 1.55]
}

export const durations = {
  fast: 0.15,
  normal: 0.3,
  slow: 0.6
}
