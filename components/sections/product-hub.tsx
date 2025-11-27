"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { staggerContainer, prefersReducedMotion, getMotionVariant } from "@/lib/motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { ProductCard } from "./product-card"
import { ProductHubProps } from "@/lib/types"

// Default products data
const defaultProducts = [
  {
    id: "debuild",
    name: "DeBuild",
    tagline: "Construction & Real Estate Projects",
    description: "End-to-end project management for construction and real estate with BOQ tracking, site management, compliance reporting, and automated milestone payments.",
    icon: "🏗️",
    href: "/products/debuild",
    gradient: "from-accent to-accent/80",
    features: ["BOQ", "Site Management", "Compliance", "Materials"],
    badge: "Powered by Nilipe"
  },

  {
    id: "devbuild",
    name: "DevBuild",
    tagline: "Software & Digital Project Delivery",
    description: "Complete software development platform with agile boards, deployment automation, quality assurance, and client contract management for digital agencies.",
    icon: "💻",
    href: "/products/devbuild",
    gradient: "from-info to-info/80",
    features: ["Agile Boards", "Deployments", "QA", "Client Contracts"],
    badge: "Top Rated"
  },

  {
    id: "medbuild",
    name: "MedBuild",
    tagline: "Healthcare Infrastructure & Facility Projects",
    description: "Specialized platform for healthcare construction and facility management with regulatory compliance, equipment tracking, safety protocols, and medical standards.",
    icon: "🏥",
    href: "/products/medbuild",
    gradient: "from-warning to-warning/80",
    features: ["Compliance", "Equipment", "Safety", "Protocols"],
    badge: "Enterprise Grade"
  },

  {
    id: "bizbuild",
    name: "BizBuild",
    tagline: "Business Operations & Procurement",
    description: "Universal business operations platform serving hotels, schools, NGOs, manufacturing, agriculture, retail, and government departments with procurement, vendor management, and invoice processing.",
    icon: "🏢",
    href: "/products/bizbuild",
    gradient: "from-accent-purple to-accent-purple/80",
    features: ["Procurement", "Vendors", "Invoices", "Projects"],
    badge: "New Release"
  }
]

export function ProductHub({
  products = defaultProducts,
  columns = 2
}: ProductHubProps = {}) {
  const reduceMotion = prefersReducedMotion()
  const textStagger = getMotionVariant('fadeUp', reduceMotion ? 0 : undefined)
  const gridCols = `grid-cols-1 ${columns >= 2 ? 'md:grid-cols-2' : ''} ${columns >= 3 ? 'lg:grid-cols-3' : ''} ${columns >= 4 ? 'xl:grid-cols-4' : ''}`

  const handleProductClick = (product: any) => {
    console.log('Product clicked:', product)
  }

  return (
    <section className="py-32 bg-surface-light" style={{ gap: 'var(--grid-columnGapTwoCol)' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-24"
        >
          <motion.p
            variants={textStagger}
            className="text-text-muted text-sm font-mono uppercase tracking-wider mb-4"
          >
            Our Solutions
          </motion.p>

          <motion.h2
            variants={textStagger}
            className="text-h2 font-display font-bold text-primary mb-6"
          >
            Built for Every Industry, Backed by Nilipe
          </motion.h2>

          <motion.p
            variants={textStagger}
            className="text-xl text-text-light max-w-3xl mx-auto"
          >
            Industry-specific platforms designed to solve real problems,
            from construction sites to hospital wards, all powered by our
            secure contract and payment ecosystem.
          </motion.p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className={`grid ${gridCols} gap-8 mb-16`}
          style={{ gap: 'var(--grid-columnGapTwoCol)' }}
        >
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              data={product}
              onPrimaryClick={handleProductClick}
            />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-accent to-accent-purple text-white hover:scale-105 transition-transform px-12 py-4 text-lg rounded-2xl"
          >
            View All Products
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
