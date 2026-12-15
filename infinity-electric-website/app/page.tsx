import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/hero'
import { TrustSection } from '@/components/trust-section'
import { ServicesSection } from '@/components/services-section'
import { WhyChooseUs } from '@/components/why-choose-us'
import { TestimonialsSection } from '@/components/testimonials'
import { CtaBandSection } from '@/components/cta-band'
import { FAQSection } from '@/components/faq-section'
import { ContactForm } from '@/components/contact-form'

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
        <section id="quote" className="home-contact">
          <div className="wrap home-contact-layout">
            <div>
              <span className="contact-eyebrow">LET'S GET STARTED</span>
              <h2>Request an estimate</h2>
              <p>Tell us about your project and we'll get back to you with a free estimate.</p>
            </div>
            <div className="home-contact-form">
              <ContactForm idPrefix="home-quote" />
            </div>
          </div>
        </section>
        <CtaBandSection />
      </main>
      <Footer />
    </>
  )
}
