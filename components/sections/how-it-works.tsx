"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { ArrowRight, FileText, Shield, CreditCard } from "lucide-react"

const steps = [
  {
    id: 1,
    title: "Create Project",
    description: "Define your project scope, team, and milestones with our guided wizard.",
    benefit: "Plan with zero errors using our guided builder.",
    icon: FileText,
    color: "accent",
    details: ["Project scope builder", "Team invitations", "Milestone planning", "Budget allocation"]
  },
  {
    id: 2,
    title: "Secure Contract",
    description: "Generate legal contracts backed by blockchain technology and Nilipe escrow.",
    benefit: "Your work is legally protected before you start.",
    icon: Shield,
    color: "accent-purple",
    details: ["Auto-generated contracts", "Digital signatures", "Escrow funding", "Compliance tracking"]
  },
  {
    id: 3,
    title: "Automated Payments",
    description: "Milestone completion triggers secure payments. No disputes, no delays, just progress.",
    benefit: "Get paid instantly when you deliver.",
    icon: CreditCard,
    color: "info",
    details: ["Milestone payouts", "Fraud prevention", "Instant settlements", "Financial reporting"]
  }
]

export function HowItWorks() {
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
            How It Works
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-h2 font-display font-bold text-primary mb-6"
          >
            Three Steps to Project Success
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-xl text-text-light max-w-2xl mx-auto"
          >
            From contract to completion, we make sure your projects are secure,
            transparent, and delivered on time.
          </motion.p>
        </motion.div>

        {/* Desktop horizontal flow */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connection line */}
            <div className="absolute top-24 left-0 right-0 h-px bg-border flex items-center justify-center">
              <ArrowRight className="w-6 h-6 text-accent bg-surface px-1" />
            </div>

            <div className="grid grid-cols-3 gap-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, delay: i * 0.2 }
                  }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Step number */}
                  <div className="flex items-center justify-center w-12 h-12 bg-accent text-white rounded-full mb-8 mx-auto font-bold text-lg">
                    {step.id}
                  </div>

                  <div className="text-center">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-${step.color === 'accent' ? 'accent' : 'info'}/10 mb-6`}>
                      <step.icon className={`w-8 h-8 text-${step.color === 'accent' ? 'accent' : 'info'}`} />
                    </div>

                    <h3 className="text-2xl font-display font-bold text-primary mb-4">
                      {step.title}
                    </h3>

                    <p className="text-text-light mb-4 leading-relaxed">
                      {step.description}
                    </p>

                    <div className="text-accent font-semibold mb-6 text-lg">
                      {step.benefit}
                    </div>

                    <ul className="space-y-2">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="text-sm text-text-muted flex items-center justify-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-accent" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile vertical stack */}
        <div className="lg:hidden space-y-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{
                opacity: 1,
                x: 0,
                transition: { duration: 0.6, delay: i * 0.2 }
              }}
              viewport={{ once: true }}
              className="flex items-start gap-6"
            >
              {/* Step number */}
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-12 h-12 bg-accent text-white rounded-full font-bold text-lg">
                  {step.id}
                </div>
              </div>

              <div className="flex-1">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-${step.color === 'accent' ? 'accent' : 'info'}/10 mb-4`}>
                  <step.icon className={`w-6 h-6 text-${step.color === 'accent' ? 'accent' : 'info'}`} />
                </div>

                <h3 className="text-xl font-display font-bold text-primary mb-3">
                  {step.title}
                </h3>

                <p className="text-text-light mb-3 leading-relaxed">
                  {step.description}
                </p>

                <div className="text-accent font-semibold mb-4 text-base">
                  {step.benefit}
                </div>

                <ul className="space-y-1">
                  {step.details.map((feature, idx) => (
                    <li key={idx} className="text-sm text-text-muted flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Arrow indicator */}
              {i < steps.length - 1 && (
                <div className="flex-shrink-0 mt-12">
                  <ArrowRight className="w-6 h-6 text-accent" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-2xl font-semibold hover:bg-accent/90 transition-colors cursor-pointer">
            Start Your First Project
            <ArrowRight className="w-5 h-5" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
