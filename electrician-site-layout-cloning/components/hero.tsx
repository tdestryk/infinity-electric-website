import Link from 'next/link'

export function HeroSection() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Honest electrical work from a family that treats you like a neighbor.</h1>
          <p className="lead">
            Family-owned in Lakewood and serving the Denver metro area. From a single outlet to a
            full commercial build-out, with 22+ years of experience behind every job.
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
    </>
  )
}
