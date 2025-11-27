"use client"

import { motion } from "framer-motion"
import { fadeUp } from "@/lib/motion"

// Placeholder trust logos and stats
const trustItems = [
  "Construction Teams", "Healthcare Agencies", "Digital Agencies", "Global Contractors", "Engineering Firms", "Tech Startups"
]

const stats = [
  { number: "300+", label: "Trusted Contractors & Agencies" },
  { number: "12+", label: "Countries Served" },
  { number: "43%", label: "Project Delay Reduction" },
  { number: "87%", label: "Payment Dispute Resolution" }
]

export function TrustStrip() {
  return (
    <section className="py-24 border-y border-white/12 bg-[#050505]">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Trust logos */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex items-center gap-8 overflow-hidden"
          >
            <span className="text-white/60 font-medium text-sm whitespace-nowrap">
              Trusted by:
            </span>
            <div className="flex items-center gap-6 overflow-hidden">
              {trustItems.map((company, i) => (
                <motion.div
                  key={company}
                  variants={fadeUp}
                  transition={{ delay: i * 0.1 }}
                  className="text-white font-semibold text-lg flex-shrink-0"
                >
                  {company}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-8"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="text-center"
              >
                <div className="text-2xl lg:text-3xl font-display font-bold text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-white/60">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
