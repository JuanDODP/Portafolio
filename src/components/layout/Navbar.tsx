import React from 'react'
import { NavLink } from 'react-router'
import useScrolled from '../../hooks/useScrolled'
import './Navbar.css'

interface NavItem {
  label: string
  to: string
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Work',     to: '/projects' },
  { label: 'Labs',     to: '/labs'     },
  { label: 'Contact',  to: '/contact'  },
]

const getLinkClass = ({ isActive }: { isActive: boolean }): string =>
  isActive ? 'navbar__link navbar__link--active' : 'navbar__link'

const Navbar: React.FC = () => {
  const scrolled = useScrolled()

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
      <nav className="navbar__inner" aria-label="Navegación principal">
        {/* Logo */}
        <NavLink to="/" className="navbar__logo" aria-label="Aethera Studio — inicio">
          <span className="navbar__logo-mark" aria-hidden="true">◆</span>
          <span className="navbar__logo-text">Aethera</span>
        </NavLink>

        {/* Links */}
        <ul className="navbar__links" role="list">
          {NAV_ITEMS.map(({ label, to }) => (
            <li key={to}>
              <NavLink to={to} className={getLinkClass}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
