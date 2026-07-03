import { useState } from 'react'
import { NavLink } from 'react-router-dom'

// List of links, kept in one place so adding a page = adding one line here.
const links = [
  { to: '/', label: 'Home' },
  { to: '/events', label: 'Events' },
  { to: '/projects', label: 'Projects' },
  { to: '/team', label: 'Team' },
  { to: '/resources', label: 'Resources' },
]

function Navbar() {
  // tracks whether the mobile menu is open (only matters on small screens)
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container">
        <NavLink to="/" className="navbar-logo" onClick={() => setOpen(false)}>
          <span className="mark"></span>
          upGrad OSS
        </NavLink>

        {/* hamburger button, only visible on mobile (see CSS) */}
        <button
          className="navbar-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <ul className={`navbar-links ${open ? 'open' : ''}`}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/join" onClick={() => setOpen(false)} className="btn btn-primary">
              Join Us
            </NavLink>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar
