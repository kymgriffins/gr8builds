"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-r from-accent to-accent-purple">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-6">
            Start Your Next Project with Guaranteed Protection
          </h2>

          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Create your first project for free — no credit card required.
            Experience the peace of mind that comes with legally protected,
            automated payments.
          </p>

          <Button
            size="lg"
            className="bg-white text-accent hover:bg-white/90 hover:scale-105 transition-transform px-12 py-4 text-lg rounded-2xl font-semibold"
          >
            Get Started Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          <p className="text-white/80 text-sm mt-4">
            ⚡ Setup takes 4 minutes • 🔒 Full protection included
          </p>
        </motion.div>
      </div>
    </section>
  )
}
