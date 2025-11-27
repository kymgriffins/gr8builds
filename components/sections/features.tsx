"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { FileText, ShieldCheck, Clock, CheckCircle, Users, Database } from "lucide-react"

const features = [
  {
    icon: FileText,
    title: "Smart Contracts",
    description: "Blockchain-backed agreements that automatically execute when conditions are met.",
    color: "accent"
  },
  {
    icon: ShieldCheck,
    title: "Escrow Security",
    description: "Funds are held securely and released only when milestones are verified.",
    color: "accent-purple"
  },
  {
    icon: Clock,
    title: "Automated Payments",
    description: "Milestone completion triggers instant settlements with zero delays.",
    color: "info"
  },
  {
    icon: CheckCircle,
    title: "Compliance Tracking",
    description: "Built-in regulatory compliance for construction, health, and finance sectors.",
    color: "accent"
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Real-time project boards, file sharing, and progress tracking for all team members.",
    color: "accent-purple"
  },
  {
    icon: Database,
    title: "Evidence Vault",
    description: "Secure storage for project photos, documents, and progress documentation.",
    color: "info"
  },
  {
    icon: ShieldCheck,
    title: "Risk Engine",
    description: "AI-powered fraud detection and anomaly monitoring for every transaction.",
    color: "warning"
  },
  {
    icon: FileText,
    title: "Audit Trail",
    description: "Complete immutable record of all project actions, from contract to completion.",
    color: "accent"
  },
  {
    icon: Users,
    title: "Client Portal",
    description: "Give clients real-time visibility into project progress and milestone approvals.",
    color: "accent-purple"
  },
  {
    icon: Database,
    title: "AI Assistant",
    description: "Automated project recommendations and smart contract generation.",
    color: "info"
  }
]

export function Features() {
  return (
    <section className="section-feature bg-surface-light">
      <div className="container content">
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
            Core Features
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-h2 font-display font-bold text-primary mb-6"
          >
            Every Tool You Need for Project Success
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-xl text-text-light max-w-2xl mx-auto"
          >
            Built specifically for the construction, development, and healthcare industries
            with features that reduce risk and accelerate delivery.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: i * 0.04 }
                }
              }}
              className="bg-surface rounded-[20px] p-6 border border-border hover:border-accent/20 transition-colors"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-${feature.color}/10 mb-6`}>
                <feature.icon className={`w-6 h-6 text-${feature.color}`} />
              </div>

              <h3 className="text-xl font-display font-bold text-primary mb-3">
                {feature.title}
              </h3>

              <p className="text-text-light leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
