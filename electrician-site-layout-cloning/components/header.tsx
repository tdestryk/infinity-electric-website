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
          <Image src="/logo.png" alt="Infinity Electric, LLC" width={54} height={54} />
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
          <a className="btn" href="tel:+10000000000">
            Call (000) 000-0000
          </a>
        </nav>
      </div>
    </header>
  )
}
