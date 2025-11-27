"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "@/lib/motion"

const steps = [
  {
    id: "01",
    title: "Frame the work",
    copy: "Capture intent, scope, budget, and owners in one breath. The interface feels like writing a note—structured, never rigid."
  },
  {
    id: "02",
    title: "Bind it to trust",
    copy: "Generate the contract, fund escrow, and invite mentors or ops leads. Everything signs and syncs automatically."
  },
  {
    id: "03",
    title: "Ship, review, release",
    copy: "Evidence, approvals, and payouts flow through a single timeline. When the job is done, funds release instantly."
  }
]

export function HowItWorks() {
  return (
    <section className="bg-[#050505] py-32 text-white">
      <div className="mx-auto max-w-4xl px-4 md:px-0">
        <motion.div className="text-center" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.4em] text-white/50">
            Process
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-4 text-4xl font-semibold sm:text-5xl">
            A quiet, three-beat workflow
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
            No dashboards to fight. Just a linear story from idea to payout.
          </motion.p>
        </motion.div>

        <div className="mt-16 space-y-10">
          {steps.map(step => (
            <motion.div
              key={step.id}
              className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm uppercase tracking-[0.5em] text-white/40">{step.id}</p>
              <h3 className="mt-4 text-3xl font-semibold">{step.title}</h3>
              <p className="mt-4 text-white/70">{step.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
