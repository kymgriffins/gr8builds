'use client'

import { useEffect, useMemo, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { track } from "@/lib/analytics"
import type { HeroPaletteOption, HeroProps } from "@/lib/types"

export function Hero({
  eyebrow,
  headline,
  subheadline,
  primaryCTA,
  secondaryCTA,
  stats,
  palette
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 })
  const [activeKey, setActiveKey] = useState(palette[0]?.key)

  const activeOption: HeroPaletteOption | undefined = useMemo(
    () => palette.find(option => option.key === activeKey),
    [activeKey, palette]
  )

  useEffect(() => {
    if (isInView) {
      track({ event: 'ui.section.view', section: 'hero' })
    }
  }, [isInView])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#050505] text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.07),_transparent_55%)]" />

      <div className="relative mx-auto grid min-h-screen max-w-6xl gap-12 px-4 py-24 md:grid-cols-[1.1fr,0.9fr] md:px-8">
        <motion.div
          className="space-y-10"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.4em] text-white/60">
            {eyebrow}
          </motion.p>

          <motion.h1 id="hero-heading" variants={fadeUp} className="text-4xl font-semibold leading-tight sm:text-6xl">
            {headline}
          </motion.h1>

          <motion.p variants={fadeUp} className="max-w-3xl text-xl text-white/70">
            {subheadline}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col gap-4 sm:flex-row">
            <Button size="lg" className="h-14 rounded-full bg-white text-black hover:bg-white/90" asChild>
              <a href={primaryCTA.href} onClick={() => track({ event: 'cta.click', ctaId: primaryCTA.id, section: 'hero' })}>
                {primaryCTA.label}
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>

            {secondaryCTA && (
              <Button
                size="lg"
                variant="outline"
                className="h-14 rounded-full border-white/25 bg-transparent text-white hover:bg-white/10"
                asChild
              >
                <a href={secondaryCTA.href} onClick={() => track({ event: 'cta.click', ctaId: secondaryCTA.id, section: 'hero' })}>
                  {secondaryCTA.label}
                </a>
              </Button>
            )}
          </motion.div>

          <motion.div variants={fadeUp} className="grid gap-4 sm:grid-cols-3">
            {stats.map(stat => (
              <div key={stat.label} className="rounded-3xl border border-white/12 bg-white/5 px-6 py-5">
                <p className="text-xs uppercase tracking-[0.3em] text-white/55">{stat.label}</p>
                <p className="mt-3 text-3xl font-semibold">{stat.value}</p>
                {stat.helper && <p className="text-sm text-white/60">{stat.helper}</p>}
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="flex flex-col gap-6">
          <div className="rounded-[32px] border border-white/12 bg-black/30 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60">Ecosystem</p>
            <div className="mt-4 flex flex-col divide-y divide-white/10">
              {palette.map(option => (
                <button
                  key={option.key}
                  onClick={() => setActiveKey(option.key)}
                  className={`flex items-center justify-between py-4 text-left transition ${
                    activeKey === option.key ? 'text-white' : 'text-white/50 hover:text-white/80'
                  }`}
                  aria-pressed={activeKey === option.key}
                >
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em]">{option.label}</p>
                    <p className="text-base text-white/60">{option.description}</p>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.4em]">
                    {activeKey === option.key ? 'Live' : 'View'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {activeOption && (
            <motion.div
              key={activeOption.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-[32px] border border-white/12 bg-white text-black p-8"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{activeOption.preview.heading}</p>
              <p className="mt-4 text-2xl font-semibold text-gray-900">{activeOption.preview.summary}</p>
              <ul className="mt-6 space-y-3 text-gray-600">
                {activeOption.preview.highlights.map(highlight => (
                  <li key={highlight} className="flex items-center gap-3 text-sm">
                    <span className="h-px flex-1 bg-gray-200" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3 text-sm text-gray-900 sm:grid-cols-2">
                {activeOption.metrics.slice(0, 2).map(metric => (
                  <div key={metric.id} className="rounded-2xl border border-gray-200 px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{metric.label}</p>
                    <p className="mt-2 text-xl font-semibold">{metric.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

