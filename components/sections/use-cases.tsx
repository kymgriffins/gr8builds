/* eslint-disable react/no-unescaped-entities */
"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { Building2, Code, Stethoscope, Building } from "lucide-react"

const useCases = [
  {
    icon: Building2,
    title: "Construction & Infrastructure",
    tagline: "DeBuild — Construction Projects without Payment Disputes",
    problem: "Unpaid work and delayed payments plague construction projects",
    solution: "Scope projects, lock contracts, automate QA, and release payments only when milestones pass verification.",
    color: "accent",
    features: ["BOQ Management", "Compliance Tracking", "Subcontractor Payments"],
    outcome: "Reduce project delays by 43%"
  },
  {
    icon: Code,
    title: "Software Development",
    tagline: "DevBuild — Software Projects without Payment Disputes",
    problem: "Freelancers risk unpaid work while clients fear project delays",
    solution: "Agile development with integrated contracts, milestone tracking, and automated payments for freelancers and agencies.",
    color: "info",
    features: ["Sprint Planning", "Code Reviews", "Automated Testing"],
    outcome: "Cut payment disputes by 87%"
  },
  {
    icon: Stethoscope,
    title: "Healthcare Construction",
    tagline: "MedBuild — Healthcare Facilities Delivered Safely",
    problem: "Regulatory compliance and patient safety complicate healthcare projects",
    solution: "Specialized project management for hospitals with regulatory compliance and patient safety protocols built-in.",
    color: "warning",
    features: ["HIPAA Compliance", "Patient Safety", "Medical Standards"],
    outcome: "100% compliance tracking"
  },
  {
    icon: Building,
    title: "Commercial & Hospitality",
    tagline: "BizBuild — Commercial Projects Completed on Time",
    problem: "Vendor coordination and timeline planning challenge commercial renovations",
    solution: "Hotel renovations, retail fit-outs with interior design coordination and occupancy planning perfection.",
    color: "accent-purple",
    features: ["Interior Design", "Timeline Planning", "Vendor Coordination"],
    outcome: "On-time delivery guarantee"
  }
]

export function UseCases() {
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
          <motion.h2
            variants={fadeUp}
            className="text-h2 font-display font-bold text-primary mb-6"
          >
            Success Stories Across Industries
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-xl text-text-light max-w-2xl mx-auto"
          >
            Whether you're building the next skyscraper, developing breakthrough software,
            or renovating a hospital, we have the tools to ensure your project succeeds.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 gap-8"
        >
          {useCases.map((useCase, i) => (
            <motion.div
              key={useCase.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: i * 0.1 }
                }
              }}
              className="bg-surface-light rounded-2xl p-8 border border-border hover:border-accent/20 transition-colors"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-${useCase.color}/10 mb-6`}>
                <useCase.icon className={`w-7 h-7 text-${useCase.color}`} />
              </div>

              <div className="font-bold text-lg text-primary mb-2">
                {useCase.tagline}
              </div>

              <div className="text-red-600 font-semibold mb-3 text-sm">
                Problem: {useCase.problem}
              </div>

              <p className="text-accent font-semibold mb-4 text-base">
                {useCase.solution}
              </p>

              <ul className="space-y-2 mb-4">
                {useCase.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-text-muted flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="text-green-600 font-bold text-sm">
                {useCase.outcome}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
