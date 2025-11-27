import { NavBar } from "@/components/sections/navbar"
import { Hero } from "@/components/sections/hero"
import { ProductHub } from "@/components/sections/product-hub"
import { HowItWorks } from "@/components/sections/how-it-works"
import { Testimonials } from "@/components/sections/testimonials"
import { PricingTeaser } from "@/components/sections/pricing-teaser"
import { FinalCTA } from "@/components/sections/final-cta"
import { Footer } from "@/components/sections/footer"
import heroData from "@/data/sample/hero.json"
import productHubData from "@/data/sample/product-hub.json"
import type { HeroProps, ProductHubProps } from "@/lib/types"

const heroContent = heroData as HeroProps
const productCards = productHubData as ProductHubProps["cards"]

export default function Home() {
  const previewEnv = process.env.NEXT_PUBLIC_GR8_PREVIEW_SECTIONS
  const previewList = previewEnv ? previewEnv.split(',').map(section => section.trim()).filter(Boolean) : []
  const shouldRender = (section: string) => previewList.length === 0 || previewList.includes(section)

  return (
    <>
      {shouldRender('navbar') && (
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
          <div className="h-20"></div>
        </>
      )}

      {shouldRender('hero') && <Hero {...heroContent} />}

      {shouldRender('product-hub') && <ProductHub cards={productCards} />}

      {shouldRender('how-it-works') && <HowItWorks />}

      {shouldRender('testimonials') && <Testimonials />}

      {shouldRender('pricing') && <PricingTeaser />}

      {shouldRender('final-cta') && <FinalCTA />}

      {shouldRender('footer') && <Footer />}
    </>
  )
}
