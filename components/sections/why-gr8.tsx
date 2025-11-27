"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Shield, TrendingUp, Users } from "lucide-react"

const differentiators = [
  {
    icon: Shield,
    title: "Built-in Escrow Protection",
    description: "Unlike other platforms, every Gr8 project includes automated escrow and smart contracts - no add-ons, no extra fees."
  },
  {
    icon: Zap,
    title: "Blockchain-Backed Security",
    description: "Your contracts are immutable and legally enforceable, with every payment cryptographically verified."
  },
  {
    icon: TrendingUp,
    title: "87% Fewer Payment Disputes",
    description: "Clear milestones, automated QA checks, and transparent processes eliminate the most common causes of project conflict."
  },
  {
    icon: Users,
    title: "One Platform, Multiple Industries",
    description: "From construction sites to software agencies to hospitals - Gr8 adapts to your industry's specific needs and regulations."
  }
]

export function WhyGr8() {
  return (
    <section className="py-32 bg-gradient-to-br from-accent/5 via-accent-purple/5 to-info/5">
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
            Why Choose Gr8?
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-h2 font-display font-bold text-primary mb-6"
          >
            The Only Platform with Built-in Financial Protection
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-xl text-text-light max-w-3xl mx-auto"
          >
            Other project management tools focus on collaboration. Gr8 focuses on
            what matters most: guaranteed payments, enforceable contracts, and
            risk-free project delivery.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          {differentiators.map((item, i) => (
            <motion.div
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: i * 0.1 }
                }
              }}
              className="bg-surface rounded-2xl p-8 border border-border"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent/10 mb-6">
                <item.icon className="w-7 h-7 text-accent" />
              </div>

              <h3 className="text-xl font-display font-bold text-primary mb-4">
                {item.title}
              </h3>

              <p className="text-text-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-surface rounded-2xl p-12 border border-border max-w-4xl mx-auto">
            <h3 className="text-2xl font-display font-bold text-primary mb-4">
              Ready to Start Your Protected Project?
            </h3>
            <p className="text-text-light mb-8 text-lg">
              Join thousands of professionals who've eliminated payment risk from their projects.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-accent to-accent-purple text-white hover:scale-105 transition-transform px-12 py-4 text-lg rounded-2xl"
            >
              Start Your First Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
