'use client'

import { useEffect, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { track } from "@/lib/analytics"
import { fadeUp, staggerContainer } from "@/lib/motion"
import type { ProductHubProps } from "@/lib/types"

export function ProductHub({
  eyebrow = "The suite",
  heading = "Four apps. One calm surface.",
  copy = "Curated experiences for construction, trading, payments, and mentorship. Each one feels bespoke; all of them share the same account, ledger, and language.",
  cards,
  analyticsSectionId = "product-hub"
}: ProductHubProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.3 })

  useEffect(() => {
    if (inView) {
      track({ event: 'ui.section.view', section: analyticsSectionId })
    }
  }, [analyticsSectionId, inView])

  return (
    <section ref={sectionRef} className="bg-[#050505] py-32 text-white">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <motion.div className="text-center" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.4em] text-white/60">
            {eyebrow}
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-semibold sm:text-5xl">
            {heading}
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            {copy}
          </motion.p>
        </motion.div>

        <div className="mt-20 space-y-24">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              className="grid gap-10 md:grid-cols-2 md:items-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">{card.type}</p>
                <h3 className="mt-4 text-4xl font-semibold text-white">{card.title}</h3>
                <p className="mt-4 text-white/70">{card.summary}</p>
                <div className="mt-8 space-y-4">
                  {card.metrics.map(metric => (
                    <div key={metric.id} className="flex items-center gap-3 text-sm text-white/90">
                      <span className="text-white/40">•</span>
                      <span className="font-medium">{metric.label}</span>
                      <span className="ml-auto text-white">{metric.value}</span>
                    </div>
                  ))}
                </div>
                <button
                  className="mt-10 text-sm font-semibold text-white underline underline-offset-4 hover:text-white/80"
                  onClick={() => track({ event: 'cta.click', ctaId: card.cta.id, section: analyticsSectionId })}
                >
                  {card.cta.label}
                </button>
              </div>

              <div className={`rounded-[40px] border border-white/12 bg-white/5 p-10 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                <div className="space-y-4 text-sm text-white/70">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/60">Snapshot</p>
                  {card.miniDashboard?.timeline?.map(point => (
                    <div key={point.id} className="flex items-center justify-between border-b border-white/20 pb-3">
                      <span>{point.label}</span>
                      <span className="text-white">{point.value}</span>
                    </div>
                  ))}
                  {card.miniDashboard?.actions?.map(action => (
                    <a key={action.id} href={action.href} className="block text-white hover:opacity-70">
                      {action.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
