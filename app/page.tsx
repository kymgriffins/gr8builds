import { ArrowRight } from "lucide-react"
import { NavBar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { TrustStrip } from "@/components/sections/trust-strip"
import { ProductHub } from "@/components/sections/product-hub"
import { HowItWorks } from "@/components/sections/how-it-works"
import { Features } from "@/components/sections/features"
import { UseCases } from "@/components/sections/use-cases"
import { Testimonials } from "@/components/sections/testimonials"
import { Security } from "@/components/sections/security"
import { WhyGr8 } from "@/components/sections/why-gr8"
import { Onboarding } from "@/components/sections/onboarding"
import { PricingTeaser } from "@/components/sections/pricing-teaser"
import { FinalCTA } from "@/components/sections/final-cta"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <NavBar
        links={[
          { label: 'Features', href: '#features' },
          { label: 'Products', href: '#products' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'About', href: '#about' }
        ]}
        primaryCTA={{ label: 'Get Started', href: '/signup' }}
      />
      {/* Spacer for fixed header */}
      <div className="h-20"></div>

      <Hero
        eyebrow="Smart Construction Platform"
        headline="No more unpaid work. No more disputes. Every project protected end-to-end."
        subheadline="Run Construction, Software, and Facility Projects with Smart Contracts & Automated Payments."
        primaryCTA={{ label: 'Start Free Trial', href: '/signup' }}
        secondaryCTA={{ label: 'Watch Demo', href: '/demo' }}
        stats={[
          { label: 'growing businesses protected', value: '500+' },
          { label: 'SMES already onboarded', value: '2,000+' }
        ]}
        visual={{
          type: 'component',
          alt: 'Smart contract platform interface'
        }}
      />

      <TrustStrip />

      {/* CTA after hero */}
      <section className="py-16 bg-surface">
        <div className="container text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-accent text-white rounded-2xl font-semibold hover:bg-accent/90 transition-colors cursor-pointer">
            Start Your First Protected Project
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </section>

      <ProductHub />

      <HowItWorks />

      {/* CTA after How It Works */}
      <section className="py-16 bg-accent-purple">
        <div className="container text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Ready to Eliminate Payment Risk?</h3>
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-white text-accent-purple rounded-2xl font-semibold hover:bg-white/90 transition-colors cursor-pointer">
            Create Free Account
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </section>

      <Features />

      <UseCases />

      <Testimonials />

      <Security />

      <WhyGr8 />

      <Onboarding />

      <PricingTeaser />

      <FinalCTA />

      <Footer />
    </>
  )
}
