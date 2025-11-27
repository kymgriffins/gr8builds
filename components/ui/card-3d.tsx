'use client'

import { useRef } from "react"
import { motion } from "framer-motion"
import { prefersReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface Card3DProps {
  children: React.ReactNode
  className?: string
  glow?: string
}

export function Card3D({ children, className, glow = 'rgba(139,92,246,0.35)' }: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const reduceMotion = prefersReducedMotion()

  const handlePointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !cardRef.current) return
    const bounds = cardRef.current.getBoundingClientRect()
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    const rotateX = ((y / bounds.height) - 0.5) * -10
    const rotateY = ((x / bounds.width) - 0.5) * 10
    cardRef.current.style.setProperty('--tilt-x', `${rotateX}deg`)
    cardRef.current.style.setProperty('--tilt-y', `${rotateY}deg`)
  }

  const handleLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.setProperty('--tilt-x', '0deg')
    cardRef.current.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <motion.div
      ref={cardRef}
      className={cn(
        "group relative rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_25px_70px_rgba(15,23,42,0.4)] backdrop-blur-2xl transition-transform",
        className
      )}
      style={{
        transform: reduceMotion ? undefined : 'perspective(1200px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))',
        boxShadow: `0 15px 45px ${glow}`
      }}
      onMouseMove={handlePointerMove}
      onMouseLeave={handleLeave}
    >
      <div className="absolute inset-px rounded-[31px] bg-gradient-to-br from-white/10 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}

