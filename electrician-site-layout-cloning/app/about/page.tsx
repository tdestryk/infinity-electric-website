import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About & Contact | Infinity Electric',
  description: 'Get to know Infinity Electric and request an estimate. We\'re a family-owned electrical company serving Denver and Lakewood.',
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="wrap">
            <h1>About us</h1>
            <p className="lead">
              We're a family-owned electrical company in Lakewood, Colorado, serving the Denver
              metro area with honest work and straightforward communication.
            </p>
          </div>
        </section>
        <div className="bolt" aria-hidden="true"></div>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="about">
              <div>
                <h2>Who we are</h2>
                <p>
                  Infinity Electric has been serving residential and commercial clients throughout
                  the Denver metro area for over 22 years. We're not a franchise or a corporate
                  chain—we're neighbors helping neighbors with their electrical needs.
                </p>
                <p>
                  Our team is led by a master electrician with decades of hands-on experience. We
                  take pride in clear communication, reliable service, and quality workmanship. When
                  you call us, you get honest advice and professional results.
                </p>
                <h3>Why work with us?</h3>
                <ul>
                  <li>Licensed and insured (Colorado Contractor License #0100613)</li>
                  <li>22+ years of local experience</li>
                  <li>Family-owned and operated</li>
                  <li>Master electrician on staff</li>
                  <li>Clear, upfront communication</li>
                  <li>Reliable, quality workmanship</li>
                </ul>
              </div>
              <div className="ph">
                <div>
                  <p style={{ fontWeight: 700 }}>Photo of team or project</p>
                  <p style={{ fontSize: '0.9rem' }}>Coming soon</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Get in touch</h2>
            <p>
              Have questions? Want to schedule a service? Need an estimate? We're here to help.
            </p>
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', marginTop: '28px' }}>
              <div>
                <h3 style={{ marginBottom: '8px' }}>Call us</h3>
                <a href="tel:+10000000000" style={{ color: '#000', fontWeight: 700 }}>
                  (000) 000-0000
                </a>
              </div>
              <div>
                <h3 style={{ marginBottom: '8px' }}>Email us</h3>
                <a href="mailto:info@YOURDOMAIN.com" style={{ color: '#000', fontWeight: 700 }}>
                  info@YOURDOMAIN.com
                </a>
              </div>
              <div>
                <h3 style={{ marginBottom: '8px' }}>Serving</h3>
                <p style={{ margin: 0, color: '#000' }}>Denver metro area, Colorado</p>
              </div>
            </div>
          </div>
        </section>

        <section id="quote">
          <div className="wrap">
            <div style={{ maxWidth: '600px', marginBottom: '48px' }}>
              <h2>Request an estimate</h2>
              <p>
                Tell us about your project and we'll get back to you with a free estimate. No
                obligation, no pressure.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
