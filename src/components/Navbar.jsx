import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  ['Courses', '#courses'],
  ['Curriculum', '#curriculum'],
  ['Why Gleanword', '#why-gleanword'],
  ['Contact', '#contact'],
]

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="Gleanword Tech Academy home">
      <span className="brand-mark" aria-hidden="true">
        <span />
      </span>
      <span className="brand-copy">
        <strong>GLEANWORD LTD</strong>
        <small>TECH ACADEMY</small>
      </span>
    </a>
  )
}

function Navbar({ onEnroll }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="nav-inner">
        <BrandMark />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <button
            className="button button-small button-blue"
            type="button"
            onClick={() => {
              setMenuOpen(false)
              onEnroll()
            }}
          >
            Enroll Now <ArrowUpRight size={15} />
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
