import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CtaBandSection } from '@/components/cta-band'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Commercial Electrical Services | Infinity Electric',
  description: 'Professional commercial electrical services in Denver and Lakewood. New construction, build-outs, upgrades, and maintenance.',
}

export default function CommercialPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="wrap">
            <h1>Commercial Electrical Services</h1>
            <p className="lead">
              Whether you're planning a new construction project, expanding your existing space, or
              upgrading your systems, we deliver reliable commercial electrical solutions on time and
              on budget.
            </p>
            <div className="cta">
              <a className="btn" href="/about#quote">
                Request an estimate
              </a>
              <a className="btn alt" href="tel:+10000000000">
                Call (000) 000-0000
              </a>
            </div>
          </div>
        </section>
        <div className="bolt" aria-hidden="true"></div>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2>Services we offer</h2>
            <dl className="list">
              <div>
                <dt>New Construction Wiring</dt>
                <dd>Complete electrical systems for new commercial buildings and facilities.</dd>
              </div>
              <div>
                <dt>Tenant Build-Outs</dt>
                <dd>Full electrical installation for retail, office, and commercial spaces.</dd>
              </div>
              <div>
                <dt>System Upgrades</dt>
                <dd>Modernize your electrical infrastructure to handle growing demands.</dd>
              </div>
              <div>
                <dt>Maintenance Programs</dt>
                <dd>Preventative maintenance to keep your systems running reliably.</dd>
              </div>
              <div>
                <dt>Emergency Repairs</dt>
                <dd>Fast response to electrical emergencies and equipment failures.</dd>
              </div>
              <div>
                <dt>Code Compliance</dt>
                <dd>All work meets current electrical codes and inspection requirements.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Experience you can trust</h2>
            <p>
              With 22+ years of experience and a master electrician on staff, we understand the
              demands of commercial electrical work. We're licensed, insured, and committed to
              delivering quality results that keep your business running smoothly.
            </p>
            <a className="btn" href="/about#quote">
              Get your estimate today
            </a>
          </div>
        </section>

        <CtaBandSection />
      </main>
      <Footer />
    </>
  )
}
