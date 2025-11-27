"use client"

import { motion } from "framer-motion"
import { staggerContainer, parallaxLayers, prefersReducedMotion, getMotionVariant } from "@/lib/motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { HeroProps } from "@/lib/types"

export function Hero({
  eyebrow,
  headline,
  subheadline,
  primaryCTA,
  secondaryCTA,
  stats,
  visual
}: HeroProps) {
  const reduceMotion = prefersReducedMotion()
  const textStagger = getMotionVariant('fadeUp', reduceMotion ? 0 : undefined)

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-surface section-hero"
      aria-role="region"
      aria-labelledby="hero-heading"
    >
      {/* Hero Background */}
      <motion.div
        className="absolute inset-0"
        animate={reduceMotion ? undefined : {
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse" as const,
          ease: "linear"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/8 to-accent-purple/6 opacity-70" />
      </motion.div>

      {/* Content */}
      <div className="container relative z-10 content">
        <div className="grid lg:grid-cols-2 gap-6 items-center min-h-screen">
          {/* Left: Content */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-8"
          >
            {/* Eyebrow */}
            <motion.div
              variants={textStagger}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-purple/10 text-accent-purple text-sm font-medium"
            >
              <div className="w-2 h-2 rounded-full bg-accent-purple animate-pulse" />
              {eyebrow}
            </motion.div>

            {/* Headline */}
            <motion.h1
              id="hero-heading"
              variants={textStagger}
              className="text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-primary leading-tight"
            >
              {headline}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={textStagger}
              className="text-xl text-text-light max-w-xl leading-relaxed"
            >
              {subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={textStagger}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-accent to-accent-purple text-white hover:scale-105 transition-transform px-8 py-4 text-lg font-semibold rounded-2xl"
                asChild
              >
                <a href={primaryCTA.href} aria-label={`Primary call to action: ${primaryCTA.label}`}>
                  {primaryCTA.label}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>

              {secondaryCTA && (
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary/20 hover:bg-surface-accent px-8 py-4 text-lg rounded-2xl"
                  asChild
                >
                  <a href={secondaryCTA.href} aria-label={`Secondary call to action: ${secondaryCTA.label}`}>
                    {secondaryCTA.label}
                  </a>
                </Button>
              )}
            </motion.div>

            {/* Stats/Tust indicators */}
            {stats && stats.length > 0 && (
              <motion.div
                variants={textStagger}
                className="flex flex-wrap items-center gap-8 pt-8"
              >
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent-purple ring-2 ring-surface" />
                      ))}
                    </div>
                    <span className="text-sm text-text-muted">
                      <strong>{stat.value}</strong> {stat.label}
                    </span>
                  </div>
                ))}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  <span className="text-sm text-text-muted">99.9% uptime</span>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Right: Visual */}
          {visual && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: reduceMotion ? 0 : 0.2 }}
              className="relative"
            >
              {visual.type === 'image' && visual.src && (
                <div className="relative h-96 lg:h-[500px] rounded-3xl bg-gradient-to-br from-accent/20 via-accent-purple/20 to-info/20 overflow-hidden">
                  <div className="absolute inset-4 bg-surface rounded-2xl shadow-2xl p-4">
                    <img
                      src={visual.src}
                      alt={visual.alt || ""}
                      className="w-full h-full object-cover rounded-xl"
                      loading="eager"
                    />
                  </div>
                </div>
              )}

              {visual.type === 'video' && visual.src && (
                <div className="relative h-96 lg:h-[500px] rounded-3xl bg-gradient-to-br from-accent/20 via-accent-purple/20 to-info/20 overflow-hidden">
                  <div className="absolute inset-4 bg-surface rounded-2xl shadow-2xl p-4">
                    <video
                      src={visual.src}
                      aria-label={visual.alt}
                      className="w-full h-full object-cover rounded-xl"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  </div>
                </div>
              )}

              {visual.type === 'component' && (
                <div className="relative h-96 lg:h-[500px] rounded-3xl bg-gradient-to-br from-accent/20 via-accent-purple/20 to-info/20 overflow-hidden">
                  <div className="absolute inset-4 bg-surface rounded-2xl shadow-2xl p-4">
                    {/* Mock UI elements */}
                    <div className="h-full bg-gradient-to-br from-surface-light to-surface rounded-xl flex items-center justify-center">
                      <div className="text-center">
                        <div className="bg-accent/10 rounded-xl p-6 mb-4">
                          <div className="text-2xl font-bold text-accent mb-2">Smart Contract</div>
                          <div className="text-sm text-text-muted">Auto-generated & legally binding</div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-accent-purple/10 rounded-lg p-3">
                            <div className="text-sm font-semibold text-accent-purple">Milestones</div>
                            <div className="text-xs text-text-muted">Payment protected</div>
                          </div>
                          <div className="bg-info/10 rounded-lg p-3">
                            <div className="text-sm font-semibold text-info">Escrow</div>
                            <div className="text-xs text-text-muted">Funds secured</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Floating elements */}
              <motion.div
                animate={reduceMotion ? undefined : {
                  y: [0, -20, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 -right-4 bg-accent text-white px-4 py-2 rounded-2xl text-sm font-medium shadow-lg"
              >
                DeBuild
              </motion.div>

              <motion.div
                animate={reduceMotion ? undefined : {
                  y: [0, 15, 0],
                  rotate: [0, -3, 0]
                }}
                transition={{
                  duration: 8,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                  delay: reduceMotion ? 0 : 2
                }}
                className="absolute -bottom-4 -left-4 bg-accent-purple text-white px-4 py-2 rounded-2xl text-sm font-medium shadow-lg"
              >
                Nilipe
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduceMotion ? 0 : 3, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{
            duration: 2,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut"
          }}
          className="text-text-muted"
          aria-hidden="true"
        >
          <ArrowRight className="h-6 w-6 rotate-90" />
        </motion.div>
      </motion.div>
    </section>
  )
}
