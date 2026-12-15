import Link from 'next/link'

export function HeroSection() {
  return (
    <>
      <section className="hero hero-photo">
        <div className="wrap">
          <h1>Honest electrical work from a family that treats you like a neighbor.</h1>
          <p className="lead">
            Family-owned by Brandon Dimmick in Lakewood and serving the greater Denver metro area.
            From a small repair to a complete commercial project, we make the work straightforward.
          </p>
          <div className="cta">
            <a className="btn" href="/about#quote">
              Request an estimate
            </a>

          </div>
        </div>
      </section>
      <div className="bolt" aria-hidden="true"></div>
    </>
  )
}
