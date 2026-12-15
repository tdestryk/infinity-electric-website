import Image from 'next/image'

export function WhyChooseUs() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap why-layout">
        <div className="why-photo">
          <Image src="/photos/electrician-working.jpg" alt="Electrician working on an electrical installation" fill sizes="(max-width: 800px) 100vw, 45vw" />
        </div>
        <div>
          <h2>Why people call us</h2>
          <div className="why">
            <div>
              <h3>Clear communication</h3>
              <p>You'll know what's happening, what it costs, and what comes next.</p>
            </div>
            <div>
              <h3>We show up</h3>
              <p>When we say we'll be there, we're there.</p>
            </div>
            <div>
              <h3>Quality work</h3>
              <p>Work led by Brandon Dimmick, Master Electrician and the owner.</p>
            </div>
            <div>
              <h3>No runaround</h3>
              <p>Straight answers and honest advice. No corporate script.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
