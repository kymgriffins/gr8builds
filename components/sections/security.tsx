"use client"

import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "@/lib/motion"
import { Shield, Lock, Eye, FileCheck, Database, Zap } from "lucide-react"

const securityFeatures = [
  {
    icon: Lock,
    title: "256-bit Encryption",
    description: "Bank-level encryption protects all data in transit and at rest."
  },
  {
    icon: Database,
    title: "Blockchain Verification",
    description: "Immutable contract storage with cryptographic proof of authenticity."
  },
  {
    icon: FileCheck,
    title: "Full Audit Trail",
    description: "Every action, from contract creation to final payment, is logged and verifiable."
  },
  {
    icon: Eye,
    title: "Escrow Transparency",
    description: "Real-time visibility into fund status with multi-signature release controls."
  },
  {
    icon: Shield,
    title: "Fraud Prevention",
    description: "AI-powered monitoring detects suspicious activities and prevents unauthorized access."
  },
  {
    icon: Zap,
    title: "Compliance Framework",
    description: "Built-in support for GDPR, HIPAA, and local financial regulations."
  }
]

export function Security() {
  return (
    <section className="py-32 bg-[#050505]">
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
            className="text-white/60 text-sm font-mono uppercase tracking-wider mb-4"
          >
            Enterprise Security
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="text-h2 font-display font-bold text-white mb-6"
          >
            Your Money and Data are Protected
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-xl text-white/70 max-w-3xl mx-auto"
          >
            When you handle multi-million dollar projects, security isn't optional.
            Our enterprise-grade protection ensures your contracts and payments
            are secure from contract to completion.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {securityFeatures.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, delay: i * 0.1 }
                }
              }}
              className="bg-white/5 rounded-2xl p-8 border border-white/12 hover:border-white/25 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 mb-6">
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-display font-bold text-white mb-4">
                {feature.title}
              </h3>

              <p className="text-white/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white text-black rounded-2xl p-8 border border-white/12 max-w-2xl mx-auto">
            <h3 className="text-xl font-display font-bold text-black mb-4">
              SOC 2 Type II Certified
            </h3>
            <p className="text-gray-700 mb-6">
              Our security practices are independently audited and certified,
              meeting the highest standards for financial data protection.
            </p>
            <div className="flex justify-center gap-6 text-sm text-gray-600">
              <span>🔒 SSL Encrypted</span>
              <span>🛡️ Multi-Factor Auth</span>
              <span>📊 Daily Backups</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
