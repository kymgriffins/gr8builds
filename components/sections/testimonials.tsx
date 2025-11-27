'use client'

import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "@/lib/motion"

const testimonials = [
  {
    quote: "We replaced six different tools and a battalion of spreadsheets. The experience feels more like a luxury product than enterprise software.",
    author: "Sarah Chen · DevCraft"
  },
  {
    quote: "Escrow funding, punch lists, mentor reviews—everything lives in one narrative. Payouts just arrive when the work does.",
    author: "James Thompson · BuildRight"
  },
  {
    quote: "Our traders teach, document, and settle inside the same calm interface. Compliance sleeps better, so we do too.",
    author: "Dr. Maria Rodriguez · City General"
  }
]

export function Testimonials() {
  return (
    <section className="bg-[#050505] py-28 text-white">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.4em] text-white/60">
            Voices
          </motion.p>
          <motion.h2 variants={fadeUp} className="mt-4 text-4xl font-semibold">
            People feel the difference
          </motion.h2>
        </motion.div>

        <div className="mt-16 space-y-12">
          {testimonials.map((testimonial, index) => (
            <motion.blockquote
              key={testimonial.author}
              className="rounded-[32px] border border-white/12 bg-white/5 p-10 text-left text-lg text-white/90"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              “{testimonial.quote}”
              <footer className="mt-6 text-sm font-semibold text-white/60">{testimonial.author}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
