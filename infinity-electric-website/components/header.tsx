'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  return (
    <header className="top">
      <div className="wrap">
        <Link href="/" className="brand">
          <Image src="/logo.png" alt="Infinity Electric, LLC" width={700} height={418} />
        </Link>
        <button
          className="menu"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="nav"
        >
          Menu
        </button>
        <nav id="nav" className={menuOpen ? 'open' : ''}>
          <Link href="/">Home</Link>
          <div className="dd">
            <a href="/#services">Services</a>
            <div className="sub">
              <Link href="/residential">Residential</Link>
              <Link href="/commercial">Commercial</Link>
            </div>
          </div>
          <Link href="/about">About & Contact</Link>
          <a className="btn" href="/about#quote">
            Request an estimate
          </a>
        </nav>
      </div>
    </header>
  )
}
