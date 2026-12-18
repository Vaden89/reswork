import { AccountSection } from '#/components/landing/sections/account-section'
import { CTASection } from '#/components/landing/sections/cta-section'
import { FAQSection } from '#/components/landing/sections/faq-section'
import { HeroSection } from '#/components/landing/sections/hero-section'
import { ProductFeaturesSection } from '#/components/landing/sections/product-features-section'
import { TestimonialSection } from '#/components/landing/sections/testimonial-section'
import { ValuePropositionSection } from '#/components/landing/sections/value-proposition-section.tsx'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main className="w-full flex flex-col justify-center items-center">
      <HeroSection />
      <ValuePropositionSection />
      <ProductFeaturesSection />
      <TestimonialSection />
      <AccountSection />
      <FAQSection />
      <CTASection />
    </main>
  )
}
