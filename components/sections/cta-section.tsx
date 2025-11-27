"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { CTASectionProps } from "@/lib/types"
import { prefersReducedMotion, getMotionVariant, ctaPulse } from "@/lib/motion"

export function CTASection({
  headline,
  subheadline,
  primaryCTA,
  secondaryCTA
}: CTASectionProps) {
  const reduceMotion = prefersReducedMotion()
  const fadeVariant = getMotionVariant('fadeUp', reduceMotion ? 0 : undefined)

  return (
    <section
      className="py-24 bg-gradient-to-r from-accent to-accent-purple"
      style={{ paddingTop: 'var(--spacing-16)', paddingBottom: 'var(--spacing-16)' }}
    >
      <div className="container">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeVariant}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h2
            className="text-3xl lg:text-4xl font-display font-bold text-white mb-6"
            variants={fadeVariant}
          >
            {headline}
          </motion.h2>

          <motion.p
            className="text-white/90 text-lg mb-8 max-w-2xl mx-auto"
            variants={fadeVariant}
          >
            {subheadline}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
            variants={fadeVariant}
          >
            <Button
              size="lg"
              className="bg-white text-accent hover:bg-white/90 hover:scale-105 transition-transform px-12 py-4 text-lg rounded-2xl font-semibold"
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
                className="border-white text-white hover:bg-white hover:text-accent px-12 py-4 text-lg rounded-2xl font-semibold"
                asChild
              >
                <a href={secondaryCTA.href} aria-label={`Secondary call to action: ${secondaryCTA.label}`}>
                  {secondaryCTA.label}
                </a>
              </Button>
            )}
          </motion.div>

          {/* Trust microcopy */}
          <motion.p
            className="text-white/80 text-sm"
            variants={fadeVariant}
          >
            ⚡ Setup takes 4 minutes • 🔒 Full protection included
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
