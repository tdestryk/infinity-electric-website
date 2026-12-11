import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/hero'
import { TrustSection } from '@/components/trust-section'
import { ServicesSection } from '@/components/services-section'
import { WhyChooseUs } from '@/components/why-choose-us'
import { TestimonialsSection } from '@/components/testimonials'
import { CtaBandSection } from '@/components/cta-band'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <TrustSection />
        <ServicesSection />
        <WhyChooseUs />
        <TestimonialsSection />
        <CtaBandSection />
      </main>
      <Footer />
    </>
  )
}
