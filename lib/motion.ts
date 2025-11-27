import { useEffect, useState } from "react"
import type { Variants } from "framer-motion"

const easeStandard = [0.2, 0.9, 0.3, 1] as const
const easeSharp = [0.3, 0.7, 0, 1] as const
const easeGentle = [0.22, 0.8, 0.3, 1] as const

const reduceQuery = '(prefers-reduced-motion: reduce)'

export const variants: Record<string, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeStandard } },
    exit: { opacity: 0, y: 8, transition: { duration: 0.24, ease: easeSharp } }
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.96 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: easeGentle } },
    exit: { opacity: 0, scale: 0.98, transition: { duration: 0.24, ease: easeSharp } }
  },
  tiltFloat: {
    animate: {
      y: [0, -12, 0],
      rotateX: [0, 6, 0],
      rotateY: [0, -6, 0],
      transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' }
    }
  },
  marquee: {
    animate: {
      x: ['0%', '-50%'],
      transition: { duration: 18, repeat: Infinity, ease: 'linear' }
    }
  },
  hoverLift: {
    hover: { y: -6, scale: 1.03, transition: { duration: 0.2, ease: easeGentle } }
  }
}

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05
    }
  }
}

export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia(reduceQuery).matches
}

export const usePrefersReducedMotion = () => {
  const [prefersReduced, setPrefersReduced] = useState(prefersReducedMotion())

  useEffect(() => {
    const mql = window.matchMedia(reduceQuery)
    const handler = () => setPrefersReduced(mql.matches)
    mql.addEventListener('change', handler)
    return () => mql.removeEventListener('change', handler)
  }, [])

  return prefersReduced
}

export const motionSafe = <T extends Variants>(variant: T, reduce: boolean): T => {
  if (!reduce) return variant
  const clone = { ...variant }
  Object.keys(clone).forEach(key => {
    const value = clone[key as keyof T]
    if (typeof value === 'object' && value !== null && 'transition' in (value as Record<string, unknown>)) {
      ;(clone[key as keyof T] as any).transition = { duration: 0 }
    }
  })
  return clone
}

export const getMotionVariant = (name: keyof typeof variants, reduce = false) => motionSafe(variants[name], reduce)

export const fadeUp = variants.fadeUp
export const scaleIn = variants.scaleIn
export const tiltFloat = variants.tiltFloat
export const hoverLift = variants.hoverLift
