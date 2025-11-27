"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { Button } from "@/components/ui/button"
import { Check, ArrowRight } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for small projects and getting started",
    features: [
      "Up to 3 projects",
      "Basic contract templates",
      "Community support",
      "Evidence storage (100MB)"
    ]
  },
  {
    name: "Professional",
    price: "$29",
    period: "/month",
    description: "For growing teams and medium-sized projects",
    popular: true,
    features: [
      "Unlimited projects",
      "Advanced contract templates",
      "Priority support",
      "Evidence storage (10GB)",
      "Advanced analytics",
      "Team collaboration"
    ]
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored solutions for large organizations",
    features: [
      "Everything in Professional",
      "Custom integrations",
      "Dedicated support",
      "Unlimited storage",
      "Advanced security",
      "SLA guarantee"
    ]
  }
]

export function PricingTeaser() {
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
            Pricing
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-h2 font-display font-bold text-primary mb-6"
          >
            Simple, Transparent Pricing
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-xl text-text-light max-w-2xl mx-auto"
          >
            Start free and scale as you grow. No hidden fees, no surprise charges.
            Pay only for what you use with our flexible plans.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: i * 0.1 }
                }
              }}
              className={`relative bg-surface rounded-2xl p-8 border transition-all ${
                plan.popular
                  ? 'border-accent shadow-lg scale-105'
                  : 'border-border hover:border-accent/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-white px-4 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-display font-bold text-primary mb-2">
                  {plan.name}
                </h3>
                <div className="text-4xl font-display font-bold text-accent mb-1">
                  {plan.price}
                  {plan.period && <span className="text-lg text-text-light">{plan.period}</span>}
                </div>
                <p className="text-text-muted text-sm">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-text-light text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                size="lg"
                className={`w-full ${plan.popular ? 'bg-gradient-to-r from-accent to-accent-purple' : ''}`}
              >
                {plan.price === "Free" ? "Get Started" : plan.price === "Custom" ? "Contact Sales" : `Start ${plan.name}`}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-text-muted mb-4">
            All plans include escrow security, smart contracts, and Nilipe integration
          </p>
          <div className="flex items-center justify-center gap-8 text-sm text-text-muted">
            <span>✓ 30-day money-back guarantee</span>
            <span>✓ Cancel anytime</span>
            <span>✓ No setup fees</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
