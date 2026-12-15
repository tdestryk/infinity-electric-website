import Link from 'next/link'

export function ServicesSection() {
  return (
    <section id="services">
      <div className="wrap">
        <h2>Electrical help for every kind of project.</h2>
        <div className="featured-services">
          <Link href="/residential" className="service-card">
            <span className="service-icon" aria-hidden="true">01</span>
            <h3>Residential service</h3>
            <p>Repairs, panel upgrades, lighting, EV chargers and remodels for your home.</p>
            <span className="card-link">Explore residential</span>
          </Link>
          <Link href="/commercial" className="service-card">
            <span className="service-icon" aria-hidden="true">02</span>
            <h3>Commercial work</h3>
            <p>Build-outs, upgrades, maintenance and new construction for businesses.</p>
            <span className="card-link">Explore commercial</span>
          </Link>
          <Link href="/about#quote" className="service-card">
            <span className="service-icon" aria-hidden="true">03</span>
            <h3>Repairs and troubleshooting</h3>
            <p>Clear diagnosis and practical solutions for electrical problems.</p>
            <span className="card-link">Request help</span>
          </Link>
          <Link href="/about#quote" className="service-card">
            <span className="service-icon" aria-hidden="true">04</span>
            <h3>Upgrades and installs</h3>
            <p>Modern panels, lighting and new equipment installed with care.</p>
            <span className="card-link">Start a project</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
