import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '../data'

const links = [
  ['About', '#about'],
  ['Work', '/work'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/#home" className="brand" aria-label="Back to home">
          {profile.initial}<span>.</span>
        </Link>
        <nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link key={href} to={href.startsWith('/') ? href : pathname === '/' ? href : `/${href}`} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link className="nav-cta" to={pathname === '/' ? '#contact' : '/#contact'} onClick={() => setOpen(false)}>
            Let's talk <ArrowUpRight size={14} />
          </Link>
        </nav>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  )
}
