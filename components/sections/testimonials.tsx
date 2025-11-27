"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Finally, a platform that protects freelancers. No more unpaid work nightmares. Gr8 turned our development agency around completely.",
    author: "Sarah Chen",
    role: "CTO, DevCraft Agency",
    industry: "Software Development"
  },
  {
    quote: "Construction projects used to be payment hell. Now with automated escrow and blockchain contracts, we get paid on time, every time.",
    author: "James Thompson",
    role: "Project Manager, BuildRight Construction",
    industry: "Construction"
  },
  {
    quote: "The healthcare compliance features saved us countless hours. MedBuild handles all the regulatory requirements while we focus on patient care.",
    author: "Dr. Maria Rodriguez",
    role: "Facility Director, City General Hospital",
    industry: "Healthcare"
  }
]

export function Testimonials() {
  return (
    <section className="py-32 bg-surface">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-24"
        >
          <motion.p
            variants={fadeUp}
            className="text-accent text-sm font-mono uppercase tracking-wider mb-4"
          >
            Customer Success Stories
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-h2 font-display font-bold text-primary mb-6"
          >
            Trusted by Teams Worldwide
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-xl text-text-light max-w-2xl mx-auto"
          >
            See how Gr8 has transformed project management for businesses
            across construction, software, and healthcare industries.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: i * 0.1 }
                }
              }}
              className="bg-surface-light rounded-2xl p-8 border border-border relative"
            >
              <Quote className="w-8 h-8 text-accent/20 absolute top-6 right-6" />

              <blockquote className="text-text-light mb-6 leading-relaxed">
                "{testimonial.quote}"
              </blockquote>

              <div className="border-t border-border pt-4">
                <div className="font-semibold text-primary">
                  {testimonial.author}
                </div>
                <div className="text-sm text-text-muted">
                  {testimonial.role}
                </div>
                <div className="text-xs text-accent mt-1">
                  {testimonial.industry}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
