import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import Image from 'next/image'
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
                  Infinity Electric, LLC is a family-owned electrical company built around good
                  work and good people. With over 22 years of experience, Brandon Dimmick started
                  the company with a simple goal: provide honest, reliable electrical work without
                  making it complicated.
                </p>
                <p>
                  Brandon leads the work as the Business Owner and Master Electrician. We enjoy what
                  we do, take pride in our work, and treat every customer like a neighbor. Whether
                  it is a repair or a larger project, you can expect clear communication and
                  dependable workmanship.
                </p>
                <h3>Why work with us?</h3>
                <ul>
                  <li>Licensed and insured</li>
                  <li>Colorado Contractor License #0100613</li>
                  <li>Over 22 years of experience</li>
                  <li>Family-owned and operated</li>
                  <li>Business Owner &amp; Master Electrician: Brandon Dimmick</li>
                  <li>Clear, upfront communication</li>
                  <li>Reliable, quality workmanship</li>
                </ul>
              </div>
              <div className="about-photo">
                <Image
                  src="/photos/commercial-electric.jpg"
                  alt="Commercial electrical project planning"
                  fill
                  sizes="(max-width: 800px) 100vw, 35vw"
                />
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
        <section id="privacy-notice" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2>Contact form privacy notice</h2>
            <p>
              The contact form stores your name, phone number, email address, message, and optional
              text-message consent with your inquiry. Submitting the form does not send an automatic
              email or text notification.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
