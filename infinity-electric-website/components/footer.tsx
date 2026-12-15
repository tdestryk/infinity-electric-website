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
            <a href="/about#quote">Request an estimate</a>
          </p>
          <p>&copy; {currentYear} Infinity Electric, LLC</p>
        </div>
      </footer>
      <div className="mbar">
        <a className="btn" href="/about#quote">
          Request an estimate
        </a>
      </div>
    </>
  )
}
