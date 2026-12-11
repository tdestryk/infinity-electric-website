export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <>
      <footer>
        <div className="wrap">
          <p>
            <strong>Infinity Electric, LLC</strong> · Licensed and insured · Colorado Contractor
            License #0100613
          </p>
          <p>
            Based in Lakewood, CO · Serving Denver and the greater metro area
            <br />
            <a href="tel:+10000000000">(000) 000-0000</a> ·{' '}
            <a href="mailto:info@YOURDOMAIN.com">info@YOURDOMAIN.com</a>
          </p>
          <p>&copy; {currentYear} Infinity Electric, LLC</p>
        </div>
      </footer>
      <div className="mbar">
        <a className="btn alt" href="tel:+10000000000">
          Call
        </a>
        <a className="btn" href="/about#quote">
          Get an estimate
        </a>
      </div>
    </>
  )
}
