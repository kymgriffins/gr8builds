'use client'

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { fadeUp, staggerContainer } from "@/lib/motion"

const plans = [
  {
    name: "Studio",
    price: "Free",
    copy: "Run a couple of projects with escrow and contracts included."
  },
  {
    name: "Operations",
    price: "$49",
    copy: "Unlimited workspaces, trading mentorship tools, and automation.",
    highlight: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    copy: "Bring your own compliance stack, SSO, and dedicated support."
  }
]

export function PricingTeaser() {
  return (
    <section className="bg-black py-28 text-white">
      <div className="mx-auto max-w-5xl px-4 text-center">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.4em] text-white/50">
            Pricing
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-4 text-4xl font-semibold">
            Choose calm billing
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            No tiers to decipher. Just the level of involvement you want from us.
          </motion.p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {plans.map(plan => (
            <motion.div
              key={plan.name}
              className={`rounded-[32px] border border-white/15 p-8 text-left ${plan.highlight ? 'bg-white text-black' : 'bg-white/5'}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">{plan.name}</p>
              <p className={`mt-4 text-4xl font-semibold ${plan.highlight ? 'text-black' : 'text-white'}`}>{plan.price}</p>
              <p className={`mt-4 text-sm ${plan.highlight ? 'text-gray-700' : 'text-white/70'}`}>{plan.copy}</p>
              <Button size="lg" className={`mt-8 w-full rounded-full ${plan.highlight ? 'bg-black text-white hover:bg-black/80' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                {plan.price === "Custom" ? "Talk to us" : "Start now"}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
