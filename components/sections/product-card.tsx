"use client"

import { motion } from "framer-motion"
import { hoverLift, prefersReducedMotion } from "@/lib/motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { ProductCardProps } from "@/lib/types"

export function ProductCard({
  data,
  onPrimaryClick,
  onSecondaryClick
}: ProductCardProps) {
  const reduceMotion = prefersReducedMotion()

  const handlePrimaryClick = () => {
    if (onPrimaryClick) {
      onPrimaryClick(data)
    }
  }

  const handleSecondaryClick = () => {
    if (onSecondaryClick) {
      onSecondaryClick(data)
    }
  }

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.48 }
        },
        hover: reduceMotion ? {} : hoverLift.hover
      }}
      whileHover="hover"
      className="group relative bg-surface border border-border overflow-hidden cursor-pointer"
      style={{
        padding: 'var(--spacing-6)',
        borderRadius: 'var(--radii-radius-12)'
      }}
      role="article"
      aria-label={`${data.name} product card`}
      onClick={handlePrimaryClick}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          handlePrimaryClick()
        }
      }}
    >
      {/* Background gradient */}
      <div
        className={`absolute inset-0 ${data.gradient.startsWith('from-') ? data.gradient : `bg-gradient-to-br ${data.gradient}`} opacity-5`}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Badge */}
        {data.badge && (
          <div className="mb-6">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
              data.badge === 'Verified' || data.verified ? 'bg-success/10 text-success' :
              'bg-accent-purple/10 text-accent-purple'
            }`}>
              {data.badge}
            </span>
          </div>
        )}

        {/* Icon block */}
        <div className="mb-6">
          <div
            className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${
              data.gradient.startsWith('from-') ? data.gradient : `bg-gradient-to-br ${data.gradient}`
            } mb-6`}
          >
            {typeof data.icon === 'string' ? (
              <span className="text-white text-2xl">{data.icon}</span>
            ) : (
              <data.icon className="w-8 h-8 text-white" />
            )}
          </div>
        </div>

        {/* Title and tagline */}
        <h3 className="text-2xl font-display font-bold text-primary mb-2">
          {data.name}
        </h3>
        <p className="text-lg text-primary/80 font-medium mb-6">
          {data.tagline}
        </p>

        {/* Description */}
        <p className="text-text-light leading-relaxed mb-8 line-clamp-2">
          {data.description}
        </p>

        {/* Feature pills */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {data.features.slice(0, 2).map((feature, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-border text-sm text-text-muted font-medium"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* CTA row */}
        <div className="flex items-center justify-between">
          <Button
            size="lg"
            className="font-semibold"
            onClick={(e) => {
              e.stopPropagation()
              handlePrimaryClick()
            }}
            asChild
          >
            <Link href={data.href} className="flex items-center">
              Learn More
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <div className="text-text-muted text-sm" onClick={handleSecondaryClick}>
            Free trial
          </div>
        </div>
      </div>

      {/* Hover overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-accent/5 to-accent-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      />
    </motion.article>
  )
}
