import Link from 'next/link'

export function ServicesSection() {
  return (
    <section id="services">
      <div className="wrap">
        <h2>Big job or small, we've got it.</h2>
        <div className="grid2">
          <Link href="/residential" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="card svc">
              <h3>Residential</h3>
              <p>Repairs, panel upgrades, lighting, EV chargers, remodels and more for your home.</p>
              <span style={{ color: 'var(--g)', fontWeight: '700' }}>See residential services</span>
            </div>
          </Link>
          <Link href="/commercial" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="card svc">
              <h3>Commercial</h3>
              <p>New construction, build-outs, upgrades and maintenance for your business.</p>
              <span style={{ color: 'var(--g)', fontWeight: '700' }}>See commercial services</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
