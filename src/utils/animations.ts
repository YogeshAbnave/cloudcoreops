// Animation timing constants
export const ANIMATION_TIMINGS = {
  // Entrance sequence timing
  HEADER_PULSE_START: 300,
  HEADLINE_REVEAL_START: 500,
  GLOW_ACCENT_START: 800,
  PRIMARY_CTA_START: 1200,
  SECONDARY_CTA_START: 1400,
  INTELLIGENCE_VIZ_START: 1600,
  SHIMMER_SWEEP_START: 2000,
  NEURAL_CONNECTIONS_START: 2200,
  METRICS_REVEAL_START: 2800,

  // Animation durations
  HEADLINE_DURATION: 1200,
  CTA_DURATION: 600,
  VIZ_DURATION: 1500,
  SHIMMER_DURATION: 2500,
  NEURAL_DURATION: 2000,
  LIFT_DURATION: 800,

  // Hover response timing
  HOVER_RESPONSE: 300,
  GLOW_PULSE_CYCLE: 3000,
  NEURAL_GLOW_CYCLE: 4000,
} as const;

// Easing curves for AI-themed animations
export const EASING_CURVES = {
  AI_PRECISION: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  INTELLIGENCE_BOUNCE: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  NEURAL_FLOW: 'cubic-bezier(0.23, 1, 0.32, 1)',
  SMOOTH_OUT: 'cubic-bezier(0.25, 1, 0.5, 1)',
} as const;

// Animation class generators
export function getStaggeredDelay(index: number, baseDelay: number = 0, increment: number = 150): string {
  return `${baseDelay + (index * increment)}ms`;
}

export function createAnimationStyle(
  animationName: string,
  duration: number,
  delay: number = 0,
  easing: string = EASING_CURVES.AI_PRECISION,
  fillMode: string = 'both'
): React.CSSProperties {
  return {
    animation: `${animationName} ${duration}ms ${easing} ${delay}ms ${fillMode}`,
  };
}

// Performance optimization utilities
export function enableHardwareAcceleration(element: HTMLElement) {
  element.style.willChange = 'transform, opacity';
  element.style.transform = 'translateZ(0)';
}

export function disableHardwareAcceleration(element: HTMLElement) {
  element.style.willChange = 'auto';
  element.style.transform = '';
}