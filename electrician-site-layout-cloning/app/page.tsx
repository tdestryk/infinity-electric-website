import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/hero'
import { TrustSection } from '@/components/trust-section'
import { ServicesSection } from '@/components/services-section'
import { WhyChooseUs } from '@/components/why-choose-us'
import { TestimonialsSection } from '@/components/testimonials'
import { CtaBandSection } from '@/components/cta-band'
import { FAQSection } from '@/components/faq-section'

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
        <FAQSection />
        <CtaBandSection />
      </main>
      <Footer />
    </>
  )
}
