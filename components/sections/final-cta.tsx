'use client'

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function FinalCTA() {
  return (
    <section className="bg-[#050505] py-28">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-xs uppercase tracking-[0.4em] text-white/60">Takeoff</p>
          <h2 className="mt-6 text-4xl font-semibold text-white">Bring all your work into one quiet place.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            Start free, invite your crew, and feel what protected delivery actually feels like.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="rounded-full bg-white text-black hover:bg-white/90">
              Launch workspace
            </Button>
            <button className="text-sm font-semibold text-white/70 underline underline-offset-4 hover:text-white">
              Book a walkthrough
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
