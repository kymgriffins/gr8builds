"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileText, Users, CreditCard, CheckCircle } from "lucide-react"

const onboardingSteps = [
  {
    step: "1",
    title: "Project Setup",
    description: "Tell us about your project type and we'll create a customized template with the right contract and milestones.",
    icon: FileText,
    time: "2 minutes"
  },
  {
    step: "2",
    title: "Invite Team",
    description: "Add your team members, subcontractors, or clients. We'll handle permissions and notifications automatically.",
    icon: Users,
    time: "1 minute"
  },
  {
    step: "3",
    title: "Fund Escrow",
    description: "Secure payment is transferred to our escrow account, protected by blockchain until milestones are met.",
    icon: CreditCard,
    time: "3 minutes"
  },
  {
    step: "4",
    title: "Start Working",
    description: "Begin your project with full legal protection. Track progress, submit deliverables, and get paid automatically.",
    icon: CheckCircle,
    time: "Instant"
  }
]

export function Onboarding() {
  return (
    <section className="py-32 bg-surface-light">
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
            Quick Start Guide
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-h2 font-display font-bold text-primary mb-6"
          >
            Start Your First Project in 4 Minutes
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-xl text-text-light max-w-2xl mx-auto"
          >
            No complex setup. No steep learning curve. Just secure, protected project management
            that works from day one.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mb-16"
        >
          {onboardingSteps.map((step, i) => (
            <motion.div
              key={step.step}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: i * 0.1 }
                }
              }}
              className="text-center"
            >
              <div className="bg-accent text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-6 mx-auto">
                {step.step}
              </div>

              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 mb-6">
                <step.icon className="w-8 h-8 text-accent" />
              </div>

              <div className="text-sm text-accent font-semibold mb-3">
                {step.time}
              </div>

              <h3 className="text-xl font-display font-bold text-primary mb-4">
                {step.title}
              </h3>

              <p className="text-text-light leading-relaxed">
                {step.description}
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
          <Button
            size="lg"
            className="bg-gradient-to-r from-accent to-accent-purple text-white hover:scale-105 transition-transform px-12 py-4 text-lg rounded-2xl"
          >
            Start Your Free Project Setup
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="text-text-muted text-sm mt-4">
            No credit card required • Full access to all features
          </p>
        </motion.div>
      </div>
    </section>
  )
}
