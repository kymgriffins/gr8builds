// Gr8 SaaS Platform Motion System - 2025 Specification
// Exact variants matching gr8-component-spec motionVariantsMapping

import { Variants } from "framer-motion"

// Ease functions as per motion specification
const easeStandard = [0.2, 0.9, 0.3, 1] as const
const easeSharp = [0.3, 0.7, 0, 1] as const
const easeGentle = [0.22, 0.8, 0.3, 1] as const

export const variants: Record<string, Variants> = {
  fadeUp: {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.24, ease: easeStandard } },
    exit: { opacity: 0, y: 8, transition: { duration: 0.16 } }
  },

  scaleIn: {
    initial: { opacity: 0, scale: 0.98 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.24, ease: easeGentle } },
    exit: { opacity: 0, scale: 0.98 }
  },

  hoverLift: {
    hover: { y: -4, scale: 1.02, transition: { duration: 0.14 } }
  }
}

// Stagger variants for lists and sequences
export const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.04,
      duration: 0
    }
  }
}

// Modal animations (scaleIn with positioning)
export const modal = {
  initial: {
    opacity: 0,
    scale: 0.95,
    y: 10
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.24,
      ease: easeStandard
    }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: {
      duration: 0.2,
      ease: easeSharp
    }
  }
}

// Slide transitions for wizards and multi-step forms
export const slideTransition = {
  initial: { x: 30, opacity: 0 },
  animate: { x: 0, opacity: 1, transition: { duration: 0.24, ease: easeStandard } },
  exit: { x: -30, opacity: 0, transition: { duration: 0.16, ease: easeSharp } }
}

// Parallax layers for visual depth (respecting reduced motion)
export const parallaxLayers = {
  animate: {
    y: [-10, 10],
    transition: {
      duration: 4,
      repeat: Infinity,
      repeatType: "mirror" as const,
      ease: [0.22, 0.8, 0.3, 1] // easeGentle
    }
  }
}

// CTA pulse animation (8s period as spec)
export const ctaPulse = {
  animate: {
    scale: [1, 1.03, 1],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

// Accessibility: reduced motion check (use in components)
export const prefersReducedMotion = () => {
  if (typeof window !== 'undefined') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }
  return false
}

// Utility to get motion variant with reduced motion support
export const getMotionVariant = (variantName: string, fallbackDuration = 0) => {
  const motionVariant = variants[variantName]
  const prefersReduce = prefersReducedMotion()

  if (prefersReduce) {
    // Return instant animation for reduced motion
    return {
      ...motionVariant,
      animate: {
        ...(motionVariant.animate as any),
        transition: { ...(motionVariant.animate as any)?.transition, duration: fallbackDuration }
      }
    }
  }

  return motionVariant
}

export type MotionVariantKeys = keyof typeof variants

// Export direct variants for backward compatibility
export const fadeUp = variants.fadeUp
export const scaleIn = variants.scaleIn
export const hoverLift = variants.hoverLift
