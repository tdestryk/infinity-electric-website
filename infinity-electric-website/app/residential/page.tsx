import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CtaBandSection } from '@/components/cta-band'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Residential Electrical Services | Infinity Electric',
  description: 'Professional residential electrical services in Denver and Lakewood. Repairs, panel upgrades, lighting, EV chargers, and more.',
}

export default function ResidentialPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="wrap">
            <h1>Residential Electrical Services</h1>
            <p className="lead">
              From routine repairs to complete electrical system upgrades, we handle all your home's
              electrical needs with expertise and care.
            </p>
            <div className="cta">
              <a className="btn" href="/about#quote">
                Request an estimate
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
                <dt>Electrical Repairs</dt>
                <dd>Quick fixes for outlets, switches, lighting, and other electrical issues.</dd>
              </div>
              <div>
                <dt>Panel Upgrades</dt>
                <dd>Increase your home's electrical capacity with modern panel upgrades.</dd>
              </div>
              <div>
                <dt>Lighting Installation</dt>
                <dd>Indoor, outdoor, and specialty lighting solutions for any space.</dd>
              </div>
              <div>
                <dt>EV Charger Installation</dt>
                <dd>Safe and efficient electric vehicle charger installation and setup.</dd>
              </div>
              <div>
                <dt>Lighting and Ceiling Fans</dt>
                <dd>Lighting updates and professional ceiling fan installation.</dd>
              </div>
              <div>
                <dt>Outlets and Switches</dt>
                <dd>Replacement, repositioning, and troubleshooting for outlets and switches.</dd>
              </div>
              <div>
                <dt>Remodels and New Construction</dt>
                <dd>Complete electrical planning and installation for renovations and new homes.</dd>
              </div>
              <div>
                <dt>Electrical Inspections</dt>
                <dd>Electrical inspections and clear reports for existing systems and projects.</dd>
              </div>
              <div>
                <dt>Electrical Maintenance</dt>
                <dd>Practical service to keep home electrical systems in good working order.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Local, licensed, and insured</h2>
            <p>
              We're not a franchise or a big corporation. We're a family-owned electrical company
              with deep roots in the Denver metro area, backed by Colorado Contractor License
              #0100613.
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
